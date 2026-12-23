# 小词大用 · 手机桌面应用（PWA）

无需审核、无需安装 App Store / 微信小程序后台，通过 **PWA（渐进式网页应用）** 即可直接把「小词大用」放在 iPhone 或安卓手机桌面上，**离线秒开**，还能随时**新增词条 / 短文 / 导入 JSON 扩展包**。

## 一、如何上线并放到手机桌面

这是一个零后端、纯静态项目（`index.html`、`styles.css`、`data.js`、`app.js`、`manifest.json`、`sw.js`、`icons/`）。托管到任意 HTTPS 静态空间（推荐 **GitHub Pages**，免费且永久有效）：

1. 在 GitHub 新建一个仓库（例如 `small-words-app`），上传本文件夹里的全部文件。
2. 打开仓库 `Settings → Pages`，选择 `Deploy from a branch` → `main` → `/ (root)` → 保存。
3. 等待 1 分钟拿到你的专属 HTTPS 链接：`https://<你的用户名>.github.io/<仓库名>/`。
4. 用手机打开链接：
   - **iPhone（Safari）**：点底部分享按钮 `↑` → **添加到主屏幕** → 添加。
   - **安卓（Chrome / Edge）**：点顶部「安装到桌面」按钮，或右上角菜单 → **安装应用 / 添加到主屏幕**。

## 二、以后如何持续添加新内容

两种方式任选：
1. **直接在手机 App 里加**：点击底部 **「＋ 添加」**，可新增词条（归入已有分类或新建分类）、编辑/删除自建词条、新增串烧短文（用 `{{word:词形}}` 标记高亮和挖空）。
2. **批量导入 JSON**：以后拿到新的学习文档（如第三辑、个人外刊摘抄）时，直接生成包含 `customUnits / customWords / customEssays` 的 `.json` 文件，在 App 内点 **「导入数据包 (.json)」** 即可一键合并，原有学习进度和造句不会丢失。

## 三、本地预览

```bash
cd small-words-pwa
python3 -m http.server 8080
```
然后浏览器访问 `http://localhost:8080`。
