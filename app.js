(() => {
  const STORAGE_KEY = "small_words_pwa_state_v1";
  let memFallback = null;

  const defaultState = () => ({
    mastered: {},
    exercises: {},
    notes: {},
    rewrites: {},
    customUnits: [],   // [{ id, category, priority, plainPair, compare }]
    customWords: [],   // [{ unitId, wordObj }]
    customEssays: {},  // { key: { title, note, paragraphs: [{label, text}], isCustom: true } }
    theme: "auto",
    installDismissed: false
  });

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      return { ...defaultState(), ...JSON.parse(raw) };
    } catch (e) {
      return memFallback || defaultState();
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      memFallback = state;
    }
    updateGlobalStats();
  }

  let state = loadState();
  let currentTab = "home";
  let homeFilter = "all";
  let homeSearch = "";
  let currentUnitId = 1;
  let currentWordIdx = 0;
  let currentEssayKey = "vol1";
  let currentEssayMode = "read";
  let clozeChecked = false;
  let clozeValues = {};
  let fcDeck = [];
  let fcIndex = 0;
  let fcFlipped = false;
  let timerSeconds = 90;
  let timerHandle = null;
  let deferredInstallPrompt = null;

  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => Array.from(document.querySelectorAll(sel));

  function esc(s) {
    return String(s ?? "").replace(/[&<>"']/g, (c) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    }[c]));
  }

  function showToast(msg) {
    const t = $("#toast");
    t.textContent = msg;
    t.classList.remove("hidden");
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => t.classList.add("hidden"), 2400);
  }

  function speak(text) {
    if (!("speechSynthesis" in window)) {
      showToast("当前浏览器暂不支持语音朗读");
      return;
    }
    window.speechSynthesis.cancel();
    const clean = String(text || "").replace(/<[^>]+>/g, "").replace(/（.*?）/g, "");
    const u = new SpeechSynthesisUtterance(clean);
    u.lang = "en-US";
    u.rate = 0.94;
    window.speechSynthesis.speak(u);
  }

  // Merge built-in + custom data dynamically
  function getMergedUnits() {
    const base = DEFAULT_UNITS.map((u) => ({
      ...u,
      words: u.words.map((w) => ({ ...w, unitId: u.id, category: u.category, isCustom: false }))
    }));
    const extras = (state.customUnits || []).map((cu) => ({
      ...cu,
      words: [],
      isCustomUnit: true
    }));
    const all = [...base, ...extras];
    (state.customWords || []).forEach((entry) => {
      const target = all.find((u) => u.id === entry.unitId);
      if (target) {
        target.words.push({
          ...entry.wordObj,
          unitId: target.id,
          category: target.category,
          isCustom: true
        });
      }
    });
    return all;
  }

  function getAllWords() {
    return getMergedUnits().flatMap((u) => u.words);
  }

  function getWordMap() {
    const m = {};
    getAllWords().forEach((w) => { m[w.id] = w; });
    return m;
  }

  function getMergedEssays() {
    return { ...DEFAULT_ESSAYS, ...(state.customEssays || {}) };
  }

  // Theme
  function applyTheme() {
    if (state.theme === "dark" || state.theme === "light") {
      document.documentElement.setAttribute("data-theme", state.theme);
    } else {
      document.documentElement.removeAttribute("data-theme");
    }
  }
  applyTheme();
  $("#btn-theme").addEventListener("click", () => {
    const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
    const currentIsDark = state.theme === "dark" || (state.theme === "auto" && prefersDark);
    state.theme = currentIsDark ? "light" : "dark";
    applyTheme();
    saveState();
    showToast(state.theme === "dark" ? "已切换为深色模式" : "已切换为浅色模式");
  });

  // PWA Install Prompt & Service Worker
  const isStandalone = window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true;
  if (!isStandalone && !state.installDismissed) {
    $("#install-banner").classList.remove("hidden");
  }
  $("#btn-dismiss-install").addEventListener("click", () => {
    state.installDismissed = true;
    saveState();
    $("#install-banner").classList.add("hidden");
  });

  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    deferredInstallPrompt = e;
    $("#btn-install-top").classList.remove("hidden");
    $("#install-hint").textContent = "点击右上角「安装到桌面」，像原生 App 一样离线秒开。";
  });
  $("#btn-install-top").addEventListener("click", async () => {
    if (!deferredInstallPrompt) return;
    deferredInstallPrompt.prompt();
    await deferredInstallPrompt.userChoice;
    deferredInstallPrompt = null;
    $("#btn-install-top").classList.add("hidden");
  });

  if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("./sw.js").catch(() => {});
    });
  }

  // Global stats
  function updateGlobalStats() {
    const words = getAllWords();
    const totalW = words.length || 1;
    const totalEx = words.reduce((s, w) => s + (w.exercises ? w.exercises.length : 0), 0);
    const mCount = words.filter((w) => state.mastered[w.id]).length;
    const eCount = words.reduce(
      (s, w) => s + (w.exercises || []).filter((ex) => state.exercises[ex.id]?.done).length,
      0
    );
    const nCount = words.filter((w) => (state.notes[w.id] || "").trim().length > 0).length;
    const denom = totalW + totalW + totalEx / 2;
    const pct = Math.min(100, Math.round(((mCount + nCount + eCount / 2) / Math.max(1, denom)) * 100));

    $("#stat-mastered").textContent = `${mCount}/${totalW}`;
    $("#stat-ex").textContent = `${eCount}/${totalEx}`;
    $("#stat-notes").textContent = `${nCount}/${totalW}`;
    $("#stat-pct").textContent = `${pct}%`;
    $("#progress-fill").style.width = `${pct}%`;
    $("#header-sub").textContent = `${totalW} 词 · 离线可用`;
  }

  // Navigation
  function switchTab(tab) {
    currentTab = tab;
    $$(".view").forEach((v) => v.classList.toggle("active", v.id === `view-${tab}`));
    $$(".tabbar button").forEach((b) => b.classList.toggle("active", b.dataset.tab === tab));
    if (tab === "home") renderHome();
    if (tab === "units") renderUnits();
    if (tab === "lab") { renderEssayLab(); renderRewriteLab(); }
    if (tab === "cards") { rebuildDeck(false); }
    if (tab === "manage") renderManage();
    window.scrollTo({ top: 0, behavior: "instant" });
  }
  $$(".tabbar button").forEach((b) => b.addEventListener("click", () => switchTab(b.dataset.tab)));

  // HOME
  function renderHome() {
    const units = getMergedUnits();
    const q = homeSearch.trim().toLowerCase();
    const filtered = units.filter((u) => {
      if (homeFilter === "speaking" && u.priority !== "speaking") return false;
      if (homeFilter === "writing" && u.priority !== "writing") return false;
      if (homeFilter === "unmastered" && u.words.every((w) => state.mastered[w.id])) return false;
      if (homeFilter === "custom" && !u.isCustomUnit && !u.words.some((w) => w.isCustom)) return false;
      if (q) {
        const hay = [
          u.category,
          u.plainPair || "",
          ...u.words.flatMap((w) => [w.word, w.intent || "", w.chunk || ""])
        ].join(" ").toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const grid = $("#matrix-grid");
    if (!filtered.length) {
      grid.innerHTML = `<div class="muted small" style="grid-column:1/-1;text-align:center;padding:24px 0">没有匹配的单元。你可以去底部「＋ 添加」新建词条。</div>`;
      return;
    }

    grid.innerHTML = filtered.map((u) => {
      const done = u.words.filter((w) => state.mastered[w.id]).length;
      const allDone = u.words.length > 0 && done === u.words.length;
      return `
        <button class="unit-card ${allDone ? "done" : ""}" data-open-unit="${u.id}">
          <div class="row-between" style="margin-bottom:8px">
            <span class="xs muted" style="font-weight:700">UNIT ${String(u.id).padStart(2, "0")} · ${esc(u.category)}</span>
            <span class="badge ${allDone ? "badge-accent" : ""}">${done}/${u.words.length}</span>
          </div>
          <div class="row" style="gap:5px;margin-bottom:6px">
            ${u.words.map((w) => `
              <span class="badge ${state.mastered[w.id] ? "badge-accent" : ""}" style="font-size:12px">
                ${state.mastered[w.id] ? "✓ " : ""}${esc(w.word)}${w.isCustom ? " ★" : ""}
              </span>
            `).join("")}
          </div>
          ${u.plainPair ? `<div class="xs muted">替代：<span class="strike">${esc(u.plainPair)}</span></div>` : ""}
        </button>
      `;
    }).join("");

    grid.querySelectorAll("[data-open-unit]").forEach((btn) => {
      btn.addEventListener("click", () => {
        currentUnitId = Number(btn.dataset.openUnit);
        currentWordIdx = 0;
        switchTab("units");
      });
    });
  }

  $$("#home-filters .chip").forEach((ch) => {
    ch.addEventListener("click", () => {
      homeFilter = ch.dataset.filter;
      $$("#home-filters .chip").forEach((c) => c.classList.toggle("active", c === ch));
      renderHome();
    });
  });
  $("#home-search").addEventListener("input", (e) => {
    homeSearch = e.target.value;
    renderHome();
  });

  // UNITS
  function renderUnits() {
    const units = getMergedUnits();
    if (!units.some((u) => u.id === currentUnitId)) currentUnitId = units[0]?.id || 1;
    const unitIdx = units.findIndex((u) => u.id === currentUnitId);
    const unit = units[unitIdx];
    if (!unit || !unit.words.length) {
      $("#unit-detail").innerHTML = `<div class="card small muted">这个单元还没有词条，去「＋ 添加」页添加吧。</div>`;
      return;
    }
    if (currentWordIdx >= unit.words.length) currentWordIdx = 0;
    const word = unit.words[currentWordIdx];
    const mastered = !!state.mastered[word.id];

    $("#unit-strip").innerHTML = units.map((u) => {
      const done = u.words.length > 0 && u.words.every((w) => state.mastered[w.id]);
      return `<button class="chip ${u.id === currentUnitId ? "active" : ""}" data-u="${u.id}">${String(u.id).padStart(2, "0")} ${esc(u.category)}${done ? " ✓" : ""}</button>`;
    }).join("");
    $$("#unit-strip [data-u]").forEach((btn) => {
      btn.addEventListener("click", () => {
        currentUnitId = Number(btn.dataset.u);
        currentWordIdx = 0;
        renderUnits();
      });
    });

    const exHtml = (word.exercises || []).length ? `
      <div class="section-label">写作自测 · 中译英练习（先写再看答案）</div>
      ${word.exercises.map((ex, i) => {
        const saved = state.exercises[ex.id] || { draft: "", done: false };
        return `
          <div class="card-alt" style="margin-bottom:8px">
            <div class="row-between" style="margin-bottom:6px;align-items:flex-start">
              <div class="small" style="font-weight:600">${i + 1}. ${esc(ex.zh)}</div>
              <label class="xs muted row" style="gap:4px;flex-shrink:0;cursor:pointer">
                <input type="checkbox" data-ex-done="${esc(ex.id)}" ${saved.done ? "checked" : ""} /> 已练
              </label>
            </div>
            <textarea data-ex-draft="${esc(ex.id)}" rows="2" placeholder="先试着用 ${esc(word.word)} 写出句子……">${esc(saved.draft || "")}</textarea>
            <div class="row" style="margin-top:6px">
              <button class="btn btn-sm" data-toggle-ref="${esc(ex.id)}">查看/隐藏答案</button>
              <button class="btn btn-sm" data-speak="${esc(ex.ref)}">🔊 朗读答案</button>
            </div>
            <div id="ref-${esc(ex.id)}" class="ref-box hidden">${esc(ex.ref)}</div>
          </div>
        `;
      }).join("")}
    ` : "";

    const examplesHtml = (word.examples || []).length ? `
      <div class="section-label">精选例句与《经济学人》拆解</div>
      ${word.examples.map((ex) => `
        <div class="card-alt" style="margin-bottom:8px">
          <div class="row-between" style="margin-bottom:4px">
            <span class="badge">${esc(ex.tag || "例句")}</span>
            <button class="btn btn-sm" data-speak="${esc(ex.en)}">🔊</button>
          </div>
          <div style="font-weight:600;font-size:14px">${esc(ex.en)}</div>
          <div class="small muted" style="margin-top:3px">${esc(ex.zh || "")}</div>
        </div>
      `).join("")}
    ` : "";

    $("#unit-detail").innerHTML = `
      <div class="card">
        <div class="row-between">
          <div>
            <div class="xs muted" style="font-weight:700">UNIT ${String(unit.id).padStart(2, "0")} / ${units.length}</div>
            <h2 class="h2" style="margin:2px 0">${esc(unit.category)}：${unit.words.map((w) => esc(w.word)).join(" × ")}</h2>
          </div>
          <div class="row">
            <button class="btn btn-sm" id="u-prev" ${unitIdx === 0 ? "disabled" : ""}>←</button>
            <button class="btn btn-sm" id="u-next" ${unitIdx === units.length - 1 ? "disabled" : ""}>→</button>
          </div>
        </div>
        ${unit.compare ? `<p class="small muted" style="margin:6px 0 0">${unit.compare}</p>` : ""}
        <div class="word-pair-tabs">
          ${unit.words.map((w, idx) => `
            <button class="word-tab ${idx === currentWordIdx ? "active" : ""}" data-widx="${idx}">
              <div class="row-between">
                <strong>${esc(w.word)}${w.isCustom ? " ★" : ""}</strong>
                <span class="xs ${state.mastered[w.id] ? "badge badge-accent" : "muted"}">${state.mastered[w.id] ? "✓" : esc(w.isCustom ? "自建" : w.vol.split(" ")[0])}</span>
              </div>
              <div class="xs muted">${esc(w.register || "")}</div>
            </button>
          `).join("")}
        </div>
      </div>

      <article class="card">
        <div class="row-between" style="align-items:flex-start">
          <div>
            <div class="row" style="align-items:baseline;gap:8px">
              <h3 style="margin:0;font-size:24px">${esc(word.word)}</h3>
              <span class="xs mono muted">${esc(word.ipa || "")}</span>
              <span class="xs muted">${esc(word.pos || "")}</span>
            </div>
            <div class="small" style="font-weight:600;margin-top:4px">${esc(word.intent || "")}</div>
            <div class="chunk-box">${esc(word.chunk || "")}</div>
          </div>
          <div class="row" style="margin-top:4px">
            <button class="btn btn-sm" data-speak="${esc(word.word)}">🔊</button>
            <button class="btn btn-sm ${mastered ? "btn-accent" : "btn-primary"}" id="btn-master">
              ${mastered ? "✓ 已掌握" : "标记掌握"}
            </button>
          </div>
        </div>

        <div class="row" style="margin-top:10px">
          <span class="badge">${esc(word.vol || "自建词条")}</span>
          <span class="badge badge-primary">${esc(word.register || "通用")}</span>
          ${word.isCustom ? `<button class="btn btn-sm" id="btn-edit-this">编辑词条</button>` : ""}
        </div>

        ${(word.dict || word.pitfall) ? `
          <div class="grid-2" style="margin-top:12px">
            ${word.dict ? `<div class="card-alt small"><strong>英英释义</strong><div class="muted" style="margin-top:3px">${esc(word.dict)}</div></div>` : ""}
            ${word.pitfall ? `<div class="card-alt small"><strong style="color:var(--warn)">避坑提示</strong><div class="muted" style="margin-top:3px">${esc(word.pitfall)}</div></div>` : ""}
          </div>
        ` : ""}

        ${(word.before && word.after) ? `
          <div class="section-label">平庸表达 → 地道升级</div>
          <div class="card-alt grid-2 small">
            <div><div class="xs muted">平时写法</div><div class="strike">${esc(word.before)}</div></div>
            <div>
              <div class="row-between"><span class="xs" style="color:var(--accent);font-weight:700">升级表达</span><button class="btn btn-sm" data-speak="${esc(word.after)}">🔊</button></div>
              <div style="font-weight:600">${esc(word.after)}</div>
            </div>
          </div>
        ` : ""}

        ${examplesHtml}
        ${exHtml}

        ${(word.speakingQ || word.speakingSample) ? `
          <div class="section-label">口语脱稿微练</div>
          <div class="card-alt" style="border-color:var(--primary)">
            ${word.speakingQ ? `<div style="font-weight:700;font-size:14px">${esc(word.speakingQ)}</div>` : ""}
            <div class="row" style="margin-top:8px">
              ${word.speakingSample ? `<button class="btn btn-sm" id="btn-toggle-sp">展开/收起口语示范</button><button class="btn btn-sm" data-speak="${esc(word.speakingSample)}">🔊 朗读示范</button>` : ""}
            </div>
            ${word.speakingSample ? `<div id="sp-box" class="ref-box hidden">${esc(word.speakingSample)}</div>` : ""}
          </div>
        ` : ""}

        <div class="section-label">我的真实场景造句（自动保存）</div>
        <textarea id="word-note" rows="3" placeholder="用 ${esc(word.word)} 写 1 句你生活/工作里真能说出的句子……">${esc(state.notes[word.id] || "")}</textarea>

        ${word.synonyms ? `<div class="xs muted" style="margin-top:10px"><strong>同义替换：</strong>${esc(word.synonyms)}</div>` : ""}
      </article>
    `;

    $("#u-prev")?.addEventListener("click", () => {
      if (unitIdx > 0) { currentUnitId = units[unitIdx - 1].id; currentWordIdx = 0; renderUnits(); }
    });
    $("#u-next")?.addEventListener("click", () => {
      if (unitIdx < units.length - 1) { currentUnitId = units[unitIdx + 1].id; currentWordIdx = 0; renderUnits(); }
    });
    $$("#unit-detail [data-widx]").forEach((btn) => {
      btn.addEventListener("click", () => { currentWordIdx = Number(btn.dataset.widx); renderUnits(); });
    });
    $("#btn-master").addEventListener("click", () => {
      state.mastered[word.id] = !state.mastered[word.id];
      saveState();
      showToast(state.mastered[word.id] ? `已掌握「${word.word}」✓` : `已移回待掌握`);
      renderUnits();
    });
    $("#btn-edit-this")?.addEventListener("click", () => {
      switchTab("manage");
      loadWordIntoForm(word.id);
    });
    $$("#unit-detail [data-speak]").forEach((b) => b.addEventListener("click", () => speak(b.dataset.speak)));
    $$("#unit-detail [data-toggle-ref]").forEach((b) => {
      b.addEventListener("click", () => $(`#ref-${CSS.escape(b.dataset.toggleRef)}`)?.classList.toggle("hidden"));
    });
    $$("#unit-detail [data-ex-done]").forEach((cb) => {
      cb.addEventListener("change", () => {
        const id = cb.dataset.exDone;
        state.exercises[id] = { ...(state.exercises[id] || {}), done: cb.checked };
        saveState();
      });
    });
    $$("#unit-detail [data-ex-draft]").forEach((ta) => {
      ta.addEventListener("input", () => {
        const id = ta.dataset.exDraft;
        state.exercises[id] = { ...(state.exercises[id] || {}), draft: ta.value };
        saveState();
      });
    });
    $("#btn-toggle-sp")?.addEventListener("click", () => $("#sp-box").classList.toggle("hidden"));
    $("#word-note").addEventListener("input", (e) => {
      state.notes[word.id] = e.target.value;
      saveState();
    });
  }

  // ESSAYS LAB
  function renderEssayLab() {
    const essays = getMergedEssays();
    const keys = Object.keys(essays);
    if (!essays[currentEssayKey]) currentEssayKey = keys[0];
    const essay = essays[currentEssayKey];
    const wordMap = getWordMap();
    const showStruct = $("#toggle-struct").checked;

    $("#essay-strip").innerHTML = keys.map((k) => `
      <button class="chip ${k === currentEssayKey ? "active" : ""}" data-ek="${esc(k)}">${esc(essays[k].title.split("（")[0])}</button>
    `).join("");
    $$("#essay-strip [data-ek]").forEach((b) => {
      b.addEventListener("click", () => {
        currentEssayKey = b.dataset.ek;
        clozeChecked = false;
        renderEssayLab();
      });
    });

    $$("[data-emode]").forEach((b) => {
      b.classList.toggle("btn-primary", b.dataset.emode === currentEssayMode);
    });

    const tokenRe = /\{\{([^:]+):([^}]+)\}\}/g;
    const bank = [];
    essay.paragraphs.forEach((p) => {
      let m;
      while ((m = tokenRe.exec(p.text)) !== null) {
        if (!bank.includes(m[1])) bank.push(m[1]);
      }
    });
    bank.sort();

    let html = `<div class="small muted" style="margin-bottom:10px">${esc(essay.note || "")}</div>`;
    if (currentEssayMode === "cloze" && bank.length) {
      html += `
        <div class="card-alt" style="margin-bottom:10px">
          <div class="xs muted" style="font-weight:700;margin-bottom:6px">目标词库（点击填入空格，再按时态/词形修改）：</div>
          <div class="row" style="gap:5px">
            ${bank.map((w) => `<button type="button" class="btn btn-sm" data-bank="${esc(w)}">${esc(w)}</button>`).join("")}
          </div>
        </div>
      `;
    }

    let bIdx = 0;
    essay.paragraphs.forEach((p) => {
      const rendered = p.text.replace(tokenRe, (_, wid, surf) => {
        if (currentEssayMode === "read") {
          return `<span class="highlight-word" data-ew="${esc(wid)}">${esc(surf)}</span>`;
        }
        const key = `${currentEssayKey}-${bIdx++}`;
        const val = clozeValues[key] || "";
        let cls = "cloze-input";
        let hint = "";
        if (clozeChecked) {
          const ok = val.trim().toLowerCase() === surf.trim().toLowerCase();
          cls += ok ? " ok" : " err";
          if (!ok) hint = `<span class="xs" style="color:var(--accent);margin-left:2px">(${esc(surf)})</span>`;
        }
        return `<input class="${cls}" type="text" data-blank="${key}" data-ans="${esc(surf)}" value="${esc(val)}" placeholder="词形" />${hint}`;
      });
      html += `
        <div class="card-alt" style="margin-bottom:8px">
          ${showStruct && p.label ? `<div class="xs" style="color:var(--primary);font-weight:700;margin-bottom:3px">${esc(p.label)}</div>` : ""}
          <div style="font-size:14.5px;line-height:1.7">${rendered}</div>
        </div>
      `;
    });

    if (currentEssayMode === "cloze" && bIdx > 0) {
      html += `
        <div class="row" style="margin-top:8px">
          <button id="btn-check-cloze" class="btn btn-primary btn-sm">核对答案</button>
          <button id="btn-reset-cloze" class="btn btn-sm">清空重做</button>
          <span id="cloze-score" class="small muted"></span>
        </div>
      `;
    }

    $("#essay-body").innerHTML = html;
    $("#essay-popover").classList.add("hidden");

    $$("#essay-body [data-ew]").forEach((sp) => {
      sp.addEventListener("click", () => {
        const w = wordMap[sp.dataset.ew] || getAllWords().find((x) => x.word.toLowerCase() === sp.dataset.ew.toLowerCase());
        const pop = $("#essay-popover");
        if (!w) {
          pop.innerHTML = `<div class="small"><strong>${esc(sp.dataset.ew)}</strong>（可在「＋ 添加」中补充它的卡片）</div>`;
          pop.classList.remove("hidden");
          return;
        }
        pop.innerHTML = `
          <div class="row-between">
            <div><strong>${esc(w.word)}</strong> <span class="xs muted">${esc(w.ipa || "")} · ${esc(w.category)}</span></div>
            <button class="btn btn-sm btn-primary" id="pop-jump">去精学 →</button>
          </div>
          <div class="small" style="margin-top:4px"><code>${esc(w.chunk || "")}</code></div>
          <div class="xs muted" style="margin-top:2px">${esc(w.intent || "")}</div>
        `;
        pop.classList.remove("hidden");
        $("#pop-jump").addEventListener("click", () => {
          currentUnitId = w.unitId;
          const u = getMergedUnits().find((x) => x.id === w.unitId);
          currentWordIdx = u.words.findIndex((x) => x.id === w.id);
          switchTab("units");
        });
      });
    });

    if (currentEssayMode === "cloze") {
      let lastBlank = null;
      $$("#essay-body [data-blank]").forEach((inp) => {
        inp.addEventListener("focus", () => { lastBlank = inp; });
        inp.addEventListener("input", () => { clozeValues[inp.dataset.blank] = inp.value; });
      });
      $$("#essay-body [data-bank]").forEach((chip) => {
        chip.addEventListener("click", () => {
          const all = $$("#essay-body [data-blank]");
          const target = lastBlank || all.find((i) => !i.value.trim()) || all[0];
          if (!target) return;
          target.value = chip.dataset.bank;
          clozeValues[target.dataset.blank] = target.value;
          target.focus();
        });
      });
      $("#btn-check-cloze")?.addEventListener("click", () => {
        clozeChecked = true;
        let ok = 0, total = 0;
        $$("#essay-body [data-blank]").forEach((inp) => {
          total++;
          if ((clozeValues[inp.dataset.blank] || "").trim().toLowerCase() === inp.dataset.ans.trim().toLowerCase()) ok++;
        });
        renderEssayLab();
        $("#cloze-score").textContent = `得分：${ok}/${total}`;
      });
      $("#btn-reset-cloze")?.addEventListener("click", () => {
        clozeChecked = false;
        Object.keys(clozeValues).forEach((k) => { if (k.startsWith(currentEssayKey + "-")) delete clozeValues[k]; });
        renderEssayLab();
      });
    }
  }

  $$("[data-emode]").forEach((b) => {
    b.addEventListener("click", () => {
      currentEssayMode = b.dataset.emode;
      clozeChecked = false;
      renderEssayLab();
    });
  });
  $("#toggle-struct").addEventListener("change", renderEssayLab);
  $("#btn-read-essay").addEventListener("click", () => {
    const e = getMergedEssays()[currentEssayKey];
    if (!e) return;
    speak(e.paragraphs.map((p) => p.text.replace(/\{\{[^:]+:([^}]+)\}\}/g, "$1")).join(" "));
  });

  // Rewrite Radar
  function renderRewriteLab() {
    const k = $("#rewrite-topic").value;
    const cfg = DEFAULT_REWRITE_PROMPTS[k];
    $("#rewrite-guide").textContent = cfg.guide;
    $("#rewrite-editor").value = state.rewrites[k] || "";
    updateRewriteRadar();
  }
  function updateRewriteRadar() {
    const k = $("#rewrite-topic").value;
    const cfg = DEFAULT_REWRITE_PROMPTS[k];
    const text = $("#rewrite-editor").value;
    const wc = text.trim() ? text.trim().split(/\s+/).length : 0;
    let hit = 0;
    $("#target-chips").innerHTML = cfg.targets.map((t) => {
      const ok = t.match.test(text);
      if (ok) hit++;
      return `<span class="badge ${ok ? "badge-accent" : ""}">${ok ? "✓ " : ""}${esc(t.label)}</span>`;
    }).join("");
    $("#rewrite-stats").textContent = `${wc} words · 命中 ${hit}/${cfg.targets.length}`;
  }
  $("#rewrite-topic").addEventListener("change", renderRewriteLab);
  $("#rewrite-editor").addEventListener("input", (e) => {
    state.rewrites[$("#rewrite-topic").value] = e.target.value;
    saveState();
    updateRewriteRadar();
  });
  $("#btn-read-rewrite").addEventListener("click", () => {
    const v = $("#rewrite-editor").value.trim();
    if (!v) return showToast("先写几句英文再朗读");
    speak(v);
  });

  // Timer
  function drawTimer() {
    const m = String(Math.floor(timerSeconds / 60)).padStart(2, "0");
    const s = String(timerSeconds % 60).padStart(2, "0");
    $("#timer-display").textContent = `${m}:${s}`;
  }
  $("#timer-start").addEventListener("click", () => {
    if (timerHandle) {
      clearInterval(timerHandle); timerHandle = null;
      $("#timer-start").textContent = "继续";
      return;
    }
    if (timerSeconds <= 0) timerSeconds = 90;
    $("#timer-start").textContent = "暂停";
    timerHandle = setInterval(() => {
      timerSeconds--;
      drawTimer();
      if (timerSeconds <= 0) {
        clearInterval(timerHandle); timerHandle = null;
        $("#timer-start").textContent = "重来";
        showToast("90 秒完成 👏");
      }
    }, 1000);
  });
  $("#timer-reset").addEventListener("click", () => {
    clearInterval(timerHandle); timerHandle = null;
    timerSeconds = 90;
    $("#timer-start").textContent = "开始";
    drawTimer();
  });

  // Flashcards
  function rebuildDeck(shuffle = false) {
    const f = $("#fc-filter").value;
    fcDeck = getAllWords().filter((w) => {
      if (f === "unmastered") return !state.mastered[w.id];
      if (f === "both") return w.registerType === "both";
      if (f === "formal") return w.registerType === "formal";
      if (f === "custom") return !!w.isCustom;
      return true;
    }).map((w) => w.id);
    if (shuffle) {
      for (let i = fcDeck.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [fcDeck[i], fcDeck[j]] = [fcDeck[j], fcDeck[i]];
      }
    }
    fcIndex = 0;
    fcFlipped = false;
    renderFlashcard();
  }

  function renderFlashcard() {
    $("#fc-card").classList.toggle("flipped", fcFlipped);
    if (!fcDeck.length) {
      $("#fc-counter").textContent = "0 / 0";
      $("#fc-cat").textContent = "完成";
      $("#fc-reg").textContent = "";
      $("#fc-intent").textContent = "该筛选下暂无闪卡 🎉";
      $("#fc-plain").textContent = "无";
      return;
    }
    if (fcIndex >= fcDeck.length) fcIndex = 0;
    const w = getWordMap()[fcDeck[fcIndex]];
    if (!w) return;
    $("#fc-counter").textContent = `${fcIndex + 1} / ${fcDeck.length}`;
    $("#fc-cat").textContent = `${w.category} · ${w.isCustom ? "自建" : w.vol}`;
    $("#fc-reg").textContent = `${state.mastered[w.id] ? "✓ " : ""}${w.register || ""}`;
    $("#fc-intent").textContent = w.intent || w.word;
    $("#fc-plain").textContent = w.plain || "常见简单表达";
    $("#fc-word").textContent = w.word;
    $("#fc-ipa").textContent = w.ipa || "";
    $("#fc-chunk").textContent = w.chunk || "";
    $("#fc-spoken").textContent = w.speakingSample || (w.examples?.[0]?.en || "试着用自己的话造一个短句");
    $("#fc-written").textContent = w.examples?.length ? w.examples[w.examples.length - 1].en : (w.after || "");
    $("#fc-tip").textContent = w.pitfall ? `避坑：${w.pitfall}` : "";
  }

  $("#fc-card").addEventListener("click", (e) => {
    if (e.target.closest("#fc-speak") || !fcDeck.length) return;
    fcFlipped = !fcFlipped;
    $("#fc-card").classList.toggle("flipped", fcFlipped);
  });
  $("#fc-speak").addEventListener("click", (e) => {
    e.stopPropagation();
    const w = getWordMap()[fcDeck[fcIndex]];
    if (w) speak(`${w.word}. ${w.speakingSample || w.examples?.[0]?.en || ""}`);
  });
  $("#fc-prev").addEventListener("click", () => {
    if (!fcDeck.length) return;
    fcIndex = (fcIndex - 1 + fcDeck.length) % fcDeck.length;
    fcFlipped = false; renderFlashcard();
  });
  $("#fc-next").addEventListener("click", () => {
    if (!fcDeck.length) return;
    fcIndex = (fcIndex + 1) % fcDeck.length;
    fcFlipped = false; renderFlashcard();
  });
  $("#fc-done").addEventListener("click", () => {
    if (!fcDeck.length) return;
    const id = fcDeck[fcIndex];
    state.mastered[id] = true;
    saveState();
    showToast(`「${getWordMap()[id]?.word}」已掌握 ✓`);
    if ($("#fc-filter").value === "unmastered") {
      fcDeck = fcDeck.filter((x) => x !== id);
      if (fcIndex >= fcDeck.length) fcIndex = 0;
    } else {
      fcIndex = (fcIndex + 1) % fcDeck.length;
    }
    fcFlipped = false; renderFlashcard();
  });
  $("#fc-again").addEventListener("click", () => {
    if (!fcDeck.length) return;
    state.mastered[fcDeck[fcIndex]] = false;
    saveState();
    fcIndex = (fcIndex + 1) % fcDeck.length;
    fcFlipped = false; renderFlashcard();
  });
  $("#fc-filter").addEventListener("change", () => rebuildDeck(false));
  $("#fc-shuffle").addEventListener("click", () => { rebuildDeck(true); showToast("已打乱闪卡顺序"); });

  // MANAGE / EXTEND CONTENT
  function populateUnitSelect() {
    const sel = $("#w-unit-select");
    const units = getMergedUnits();
    sel.innerHTML =
      units.map((u) => `<option value="${u.id}">UNIT ${String(u.id).padStart(2, "0")} · ${esc(u.category)}</option>`).join("") +
      `<option value="__new__">＋ 新建功能分类...</option>`;
    $("#new-cat-wrap").classList.toggle("hidden", sel.value !== "__new__");
  }
  $("#w-unit-select").addEventListener("change", (e) => {
    $("#new-cat-wrap").classList.toggle("hidden", e.target.value !== "__new__");
  });

  function loadWordIntoForm(wordId) {
    const found = (state.customWords || []).find((x) => x.wordObj.id === wordId);
    if (!found) return;
    populateUnitSelect();
    const w = found.wordObj;
    $("#edit-word-id").value = w.id;
    $("#w-unit-select").value = String(found.unitId);
    $("#new-cat-wrap").classList.add("hidden");
    $("#w-word").value = w.word || "";
    $("#w-ipa").value = w.ipa || "";
    $("#w-reg").value = w.registerType || "both";
    $("#w-chunk").value = w.chunk || "";
    $("#w-intent").value = w.intent || "";
    $("#w-plain").value = w.plain || "";
    $("#w-ex-en").value = w.examples?.[0]?.en || "";
    $("#w-ex-zh").value = w.examples?.[0]?.zh || "";
    $("#w-sq").value = w.speakingQ || "";
    $("#w-ss").value = w.speakingSample || "";
    $("#w-tip").value = w.pitfall || "";
    $("#btn-save-word").textContent = "更新词条";
    $("#btn-cancel-edit").classList.remove("hidden");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function resetWordForm() {
    $("#form-add-word").reset();
    $("#edit-word-id").value = "";
    $("#btn-save-word").textContent = "保存到教材";
    $("#btn-cancel-edit").classList.add("hidden");
    populateUnitSelect();
  }
  $("#btn-cancel-edit").addEventListener("click", resetWordForm);

  $("#form-add-word").addEventListener("submit", (e) => {
    e.preventDefault();
    const selVal = $("#w-unit-select").value;
    let unitId;
    if (selVal === "__new__") {
      const cat = $("#w-new-cat").value.trim();
      if (!cat) return showToast("请输入新分类名称");
      const maxId = Math.max(12, ...getMergedUnits().map((u) => u.id));
      unitId = maxId + 1;
      state.customUnits.push({
        id: unitId,
        category: cat,
        priority: $("#w-reg").value === "both" ? "speaking" : "writing",
        plainPair: $("#w-plain").value.trim(),
        compare: ""
      });
    } else {
      unitId = Number(selVal);
    }

    const editId = $("#edit-word-id").value;
    const wText = $("#w-word").value.trim();
    const regType = $("#w-reg").value;
    const exEn = $("#w-ex-en").value.trim();
    const exZh = $("#w-ex-zh").value.trim();

    const wordObj = {
      id: editId || `cw_${Date.now()}`,
      vol: "自建",
      word: wText,
      ipa: $("#w-ipa").value.trim(),
      pos: "",
      register: regType === "both" ? "口语+写作通吃" : "偏正式/写作/演讲",
      registerType: regType,
      intent: $("#w-intent").value.trim(),
      plain: $("#w-plain").value.trim(),
      chunk: $("#w-chunk").value.trim(),
      dict: "",
      pitfall: $("#w-tip").value.trim(),
      before: "",
      after: "",
      examples: exEn ? [{ tag: "自建例句", en: exEn, zh: exZh }] : [],
      speakingQ: $("#w-sq").value.trim(),
      speakingSample: $("#w-ss").value.trim(),
      exercises: [],
      synonyms: ""
    };

    if (editId) {
      const idx = state.customWords.findIndex((x) => x.wordObj.id === editId);
      if (idx !== -1) state.customWords[idx] = { unitId, wordObj };
      showToast(`已更新「${wText}」`);
    } else {
      state.customWords.push({ unitId, wordObj });
      showToast(`已添加「${wText}」到教材！`);
    }

    saveState();
    resetWordForm();
    renderManage();
  });

  $("#form-add-essay").addEventListener("submit", (e) => {
    e.preventDefault();
    const title = $("#e-title").value.trim();
    const note = $("#e-note").value.trim();
    const body = $("#e-body").value.trim();
    if (!title || !body) return;
    const paras = body.split(/\n\s*\n/).map((p, i) => ({
      label: `段落 ${i + 1}`,
      text: p.trim().replace(/\n/g, " ")
    }));
    const key = `ce_${Date.now()}`;
    state.customEssays[key] = { title, note, paragraphs: paras, isCustom: true };
    saveState();
    $("#form-add-essay").reset();
    showToast("短文已加入「串烧实验室」！");
    renderManage();
  });

  function renderManage() {
    populateUnitSelect();
    const cw = state.customWords || [];
    const ceKeys = Object.keys(state.customEssays || {});
    $("#custom-count").textContent = cw.length + ceKeys.length;

    const list = $("#custom-list");
    if (!cw.length && !ceKeys.length) {
      list.innerHTML = `<div class="small muted">还没有自定义内容。上面填入任意新词或短文后，会显示在这里供随时编辑/删除。</div>`;
      return;
    }

    const parts = [];
    cw.forEach(({ unitId, wordObj }) => {
      const u = getMergedUnits().find((x) => x.id === unitId);
      parts.push(`
        <div class="custom-item">
          <div style="min-width:0">
            <div style="font-weight:700">${esc(wordObj.word)} <span class="badge">${esc(u?.category || "未分类")}</span></div>
            <div class="xs muted" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(wordObj.intent)}</div>
          </div>
          <div class="row" style="flex-shrink:0">
            <button class="btn btn-sm" data-cw-edit="${esc(wordObj.id)}">编辑</button>
            <button class="btn btn-sm btn-danger" data-cw-del="${esc(wordObj.id)}">删除</button>
          </div>
        </div>
      `);
    });
    ceKeys.forEach((k) => {
      const es = state.customEssays[k];
      parts.push(`
        <div class="custom-item">
          <div style="min-width:0">
            <div style="font-weight:700">${esc(es.title)} <span class="badge badge-primary">短文</span></div>
            <div class="xs muted">${es.paragraphs.length} 段</div>
          </div>
          <button class="btn btn-sm btn-danger" data-ce-del="${esc(k)}">删除</button>
        </div>
      `);
    });
    list.innerHTML = parts.join("");

    $$("[data-cw-edit]").forEach((b) => b.addEventListener("click", () => loadWordIntoForm(b.dataset.cwEdit)));
    $$("[data-cw-del]").forEach((b) => b.addEventListener("click", () => {
      if (!confirm("确定删除这条自建词条吗？")) return;
      state.customWords = state.customWords.filter((x) => x.wordObj.id !== b.dataset.cwDel);
      saveState(); renderManage(); showToast("已删除词条");
    }));
    $$("[data-ce-del]").forEach((b) => b.addEventListener("click", () => {
      if (!confirm("确定删除这篇自建短文吗？")) return;
      delete state.customEssays[b.dataset.ceDel];
      saveState(); renderManage(); showToast("已删除短文");
    }));
  }

  // Export / Import JSON
  $("#btn-export-json").addEventListener("click", () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `small-words-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast("已导出 JSON 备份文件");
  });

  $("#input-import-json").addEventListener("change", (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const inc = JSON.parse(String(reader.result));
        // Merge safely without wiping existing data
        state.mastered = { ...state.mastered, ...(inc.mastered || {}) };
        state.exercises = { ...state.exercises, ...(inc.exercises || {}) };
        state.notes = { ...state.notes, ...(inc.notes || {}) };
        state.rewrites = { ...state.rewrites, ...(inc.rewrites || {}) };

        const existingUnitIds = new Set(getMergedUnits().map((u) => u.id));
        (inc.customUnits || []).forEach((u) => {
          if (!existingUnitIds.has(u.id)) {
            state.customUnits.push(u);
            existingUnitIds.add(u.id);
          }
        });
        const existingWordIds = new Set(getAllWords().map((w) => w.id));
        (inc.customWords || []).forEach((cw) => {
          if (cw.wordObj && !existingWordIds.has(cw.wordObj.id)) {
            state.customWords.push(cw);
            existingWordIds.add(cw.wordObj.id);
          }
        });
        state.customEssays = { ...state.customEssays, ...(inc.customEssays || {}) };

        saveState();
        renderManage();
        showToast("JSON 数据包已成功合并！");
      } catch (err) {
        showToast("导入失败：JSON 格式无效");
      }
      e.target.value = "";
    };
    reader.readAsText(file);
  });

  $("#btn-export-md").addEventListener("click", () => {
    const lines = ["# 我的《小词大用》学习笔记", ""];
    getMergedUnits().forEach((u) => {
      lines.push(`## Unit ${String(u.id).padStart(2, "0")} · ${u.category}`);
      u.words.forEach((w) => {
        lines.push(`### ${w.word}（${state.mastered[w.id] ? "✅ 已掌握" : "⏳ 练习中"}）`);
        if (w.chunk) lines.push(`- 槽位：\`${w.chunk}\``);
        if (w.intent) lines.push(`- 意图：${w.intent}`);
        const note = (state.notes[w.id] || "").trim();
        if (note) lines.push(`- 我的造句：${note}`);
        lines.push("");
      });
    });
    const md = lines.join("\n");
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(md).then(() => showToast("已复制 Markdown 笔记！")).catch(() => showToast("请长按导出 JSON 备份"));
    } else {
      showToast("当前浏览器不支持自动复制");
    }
  });

  $("#btn-reset-all").addEventListener("click", () => {
    if (!confirm("确定清空掌握状态、练习记录和造句吗？（内置与自建词条会保留）")) return;
    state.mastered = {};
    state.exercises = {};
    state.notes = {};
    state.rewrites = {};
    saveState();
    renderManage();
    showToast("学习进度已清空");
  });

  // Boot
  updateGlobalStats();
  renderHome();
})();
