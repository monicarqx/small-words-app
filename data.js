// Seed data for 小词大用 PWA — 可通过 App 内「我的/内容管理」新增或导入 JSON 扩展
const DEFAULT_UNITS = [
  {
    id: 1, category: "表因果", priority: "speaking",
    plainPair: "make / let / lead to / cause",
    compare: "两者都是口语和写作通吃的金牌词。<strong>enable</strong> 强调「赋予能力、使某人能做某事」（后面必跟 <code>sb. to do</code>）；<strong>translate into</strong> 强调「A 的结果转化为/意味着 B」（常用于投入→回报、政策→结果）。",
    words: [
      {
        id: "enable", vol: "第一辑 E07", word: "enable", ipa: "/ɪˈneɪbl/", pos: "v.",
        register: "口语+写作通吃", registerType: "both",
        intent: "让某人能够做某事；使……成为可能",
        plain: "make / let sb. do sth.",
        chunk: "enable sb./sth. to do sth.",
        dict: "Longman: to make it possible for someone to do something, or for something to happen.",
        pitfall: "易错点：make / let 后接动词原形，但 enable 后面必须加 to（enable sb. to do）。特别适合介绍产品功能、工具、教育或政策的好处。",
        before: "This course lets English learners to take a fresh look at overlooked words.（误用 to）",
        after: "This course enables English learners to take a fresh look at overlooked words.",
        examples: [
          { tag: "生活/产品", en: "The Pomodoro Technique is a time management method that enables people to work more effectively.", zh: "番茄工作法是一种能让人更高效工作的时间管理方法。" },
          { tag: "产品功能", en: "WeChat Moments enables users to share with their friends what they are up to.", zh: "微信朋友圈让用户能和朋友分享近况。" },
          { tag: "《经济学人》", en: "Together with WeChat Pay, Alipay has enabled China to leapfrog straight to mobile payments using QR codes, bypassing credit and debit cards.", zh: "支付宝与微信支付一起，使中国跳过银行卡直接跨入二维码移动支付时代。（可顺带积累 leapfrog「蛙跳式跨越」）" }
        ],
        speakingQ: "What app or tool do you use every day that makes your life easier?",
        speakingSample: "Honestly, Notion is a game-changer for me. It enables me to keep my reading notes, work tasks, and English expressions all in one place without losing track of anything.",
        exercises: [
          { id: "enable-1", zh: "父母关系和谐可以使孩子更健康地成长。", ref: "A harmonious relationship between parents enables the child to thrive." },
          { id: "enable-2", zh: "雅思考试可以让考生知道他们的英语水平如何。", ref: "IELTS enables examinees to get a sense of how proficient their English is." }
        ],
        synonyms: "allow sb. to do / empower sb. to do / make it possible for sb. to do"
      },
      {
        id: "translate", vol: "第二辑 E01", word: "translate", ipa: "/trænsˈleɪt/", pos: "v.",
        register: "口语+写作通吃", registerType: "both",
        intent: "转化为……结果；意味着……（不只是「翻译」）",
        plain: "lead to / guarantee / mean",
        chunk: "A translates into B · did not translate well to ...",
        dict: "Oxford: to cause a particular situation or result. / Longman: if one thing translates into another, the second thing happens as a result of the first.",
        pitfall: "除了表示「导致/转化为」，否定式 did not translate well to ... 还可以灵活表示「在……领域不适用/水土不服」。",
        before: "The better its customer service is, the more loyal its customers are.",
        after: "Quality customer service translates into customer loyalty.",
        examples: [
          { tag: "个人成长", en: "Years of pains and efforts have translated into this great work.", zh: "多年心血最终化作这部佳作。" },
          { tag: "职场/商业", en: "Scientific success doesn't automatically translate into financial success.", zh: "科研成功并不自动意味着经济上的成功。" },
          { tag: "灵活迁移", en: "The ways of working he learned at college did not translate well to the world of business.", zh: "他在大学学到的工作方式并不适用于职场。" },
          { tag: "《经济学人》", en: "Even on conservative estimates, speaking another language translates into a big earnings boost.", zh: "即使按保守估计，会一门外语也会带来收入大幅提升。（可套用：Mastering X translates into ...）" }
        ],
        speakingQ: "Do you think hard work always leads to high income?",
        speakingSample: "Not always. Effort matters, obviously, but hard work alone doesn't automatically translate into higher pay—you also need to pick the right direction.",
        exercises: [
          { id: "translate-1", zh: "能够流利地说一门外语，就意味着在工作中有优势。", ref: "Fluency in a foreign language can translate into an edge in the workplace." },
          { id: "translate-2", zh: "更高的研发支出并不意味着有更大的竞争优势。", ref: "Higher R&D spending does not always translate into competitive advantage." }
        ],
        synonyms: "result in / turn into / pay off in / bring about"
      }
    ]
  },
  {
    id: 2, category: "表关联", priority: "speaking",
    plainPair: "make sb. proud / get ... from / help",
    compare: "<strong>source</strong> 是抽象情绪与结果的百搭连接器（<code>a source of + pride/joy/tension/inspiration</code>）；<strong>springboard</strong> 是自带画面感的隐喻，专指「通往更高阶段的跳板」（<code>for / to</code>）。",
    words: [
      {
        id: "source", vol: "第一辑 E02", word: "source", ipa: "/sɔːrs/", pos: "n.",
        register: "口语+写作通吃", registerType: "both",
        intent: "让……感到自豪/快乐/紧张；灵感/进步得益于",
        plain: "make sb. proud / bring sb. happiness / get ... from",
        chunk: "a source of + pride / joy / inspiration / tension / progress",
        dict: "Longman: the place something comes from or starts at, or the cause of something.",
        pitfall: "中英错位核心：中文用动词「让/带来/得益于」，英文常把事情变成主语 + is a source of + 抽象名词。非常简洁高级。",
        before: "Tu Youyou makes Chinese people proud. / Many writers get inspiration from homesickness.",
        after: "Tu Youyou is a source of pride for Chinese people. / Homesickness is a source of inspiration for many writers.",
        examples: [
          { tag: "日常口语", en: "Reading novels is her greatest source of delight.", zh: "她最开心的事情就是读小说。" },
          { tag: "演讲借鉴", en: "The reform and opening up policy has been the source of economic and social progress for China.", zh: "中国经济社会进步得益于改革开放政策。" },
          { tag: "《经济学人》", en: "Liberty and autonomy are sources of human dignity. / Why is Japan the source of so many bright ideas?", zh: "自由与自治赋予人尊严。/ 为什么日本有这么多好点子？" }
        ],
        speakingQ: "What gives you the most energy or joy after a long day?",
        speakingSample: "Definitely cooking or going for a slow walk. Honestly, running by the river has been my biggest source of stress relief lately.",
        exercises: [
          { id: "source-1", zh: "姚明和刘翔让上海人感到骄傲。", ref: "Yao Ming and Liu Xiang are a source of pride for Shanghainese people." },
          { id: "source-2", zh: "钱的问题经常使年轻的夫妇关系紧张。", ref: "Money is often a source of tension in young married couples." }
        ],
        synonyms: "the root of / what sparks / bring about"
      },
      {
        id: "springboard", vol: "第二辑 E02", word: "springboard", ipa: "/ˈsprɪŋbɔːrd/", pos: "n.",
        register: "演讲/职场/写作加分", registerType: "both",
        intent: "作为……的跳板；帮助/促成下一步跨越",
        plain: "help / facilitate",
        chunk: "be a springboard for/to sth. · use A as a springboard for B",
        dict: "Longman: something that helps you to start doing something.",
        pitfall: "后面常接介词 for 或 to（《经济学人》也用 towards）。日常聊职场规划、升学、转行时用它非常形象。",
        before: "A fluent command of English facilitates professional success.",
        after: "A fluent command of English is a springboard to professional success.",
        examples: [
          { tag: "职场/留学", en: "For many students, a master's degree is a springboard for greater career success.", zh: "对许多学生来说，硕士学位是事业成功的跳板。" },
          { tag: "实习经历", en: "An internship at tech giants is a springboard for decent jobs after graduation.", zh: "大厂实习是毕业后找到好工作的跳板。" },
          { tag: "《经济学人》", en: "He used his years in the Senate as a springboard for his presidential campaign.", zh: "他以参议员经历作为竞选总统的跳板。" }
        ],
        speakingQ: "How do you see your current job or study fitting into your future plans?",
        speakingSample: "I treat this role as a springboard for something bigger. It's helping me build real project skills before I move into product management.",
        exercises: [
          { id: "springboard-1", zh: "许多人认为海外留学是移民的跳板。", ref: "Studying abroad is widely regarded as a springboard for immigration." },
          { id: "springboard-2", zh: "一些年轻人希望通过模特可以有朝一日成为明星。", ref: "Some young people hope modeling will be a springboard to stardom." }
        ],
        synonyms: "stepping stone / launchpad / catalyst for"
      }
    ]
  },
  {
    id: 3, category: "表可能", priority: "writing",
    plainPair: "maybe / probably / likely / easily get",
    compare: "<strong>presumably</strong> 是「基于合理线索的谨慎推断」（大概、多半，显得说话客观有分寸）；<strong>susceptible (to)</strong> 是「容易受负面事物影响或易患某病」（常接疾病、压力、漏洞）。",
    words: [
      {
        id: "presumably", vol: "第一辑 E08", word: "presumably", ipa: "/prɪˈzuːməbli/", pos: "adv.",
        register: "口语+写作通吃（偏严谨）", registerType: "both",
        intent: "大概、想来、多半（基于常识或线索谨慎推测）",
        plain: "maybe / probably / I guess",
        chunk: "..., presumably because ... · presumably + v./adj.",
        dict: "Longman: used to say that you think something is probably true.",
        pitfall: "比 maybe 更有推理感，比 I guess 更得体。写议论文或职场邮件做假设时，加上 presumably 立刻显得逻辑严谨、不武断。",
        before: "The restaurant went out of business, maybe because the rent went up too much.",
        after: "The restaurant went out of business, presumably because the rent went up too much.",
        examples: [
          { tag: "推理场景", en: "In the center of the photo is a tall, well-dressed woman—presumably the firm's boss.", zh: "站在照片 C 位的女士，大概是公司老板。" },
          { tag: "《经济学人》", en: "Sixteen percent of waiters now have degrees—presumably, in most cases, because they could not find a graduate job.", zh: "16% 的服务员有学位——多数情况下大概是因为找不到对应岗位。" }
        ],
        speakingQ: "Why didn't your colleague join the meeting today?",
        speakingSample: "I'm not sure, actually—presumably she's still stuck in the client call she mentioned this morning, or maybe she took the afternoon off.",
        exercises: [
          { id: "presumably-1", zh: "教授的航班又晚点了，大概是恶劣的天气所致吧。", ref: "The professor's flight was delayed again, presumably because of the bad weather." },
          { id: "presumably-2", zh: "他们还是学生，所以应该没什么钱。", ref: "They are students, so presumably they won't have a lot of money." }
        ],
        synonyms: "most likely / I assume / in all likelihood"
      },
      {
        id: "susceptible", vol: "第二辑 E03", word: "susceptible", ipa: "/səˈseptəbl/", pos: "adj.",
        register: "偏分析/写作/雅思高频", registerType: "formal",
        intent: "容易受……影响；易患/易遭受（多接负向名词）",
        plain: "likely to be affected by / easily get",
        chunk: "be easily/highly/particularly susceptible to + 负向名词",
        dict: "Longman: likely to suffer from a particular illness or be affected by a particular problem.",
        pitfall: "后接介词 to，且后面几乎总是负面事物：illness, peer pressure, corruption, attack, damage, earthquakes。",
        before: "Its very size and fame make it more likely to be affected by consumer pressure.",
        after: "Its very size and fame make it more susceptible to consumer pressure.",
        examples: [
          { tag: "自然/风险", en: "Japan is particularly susceptible to earthquakes.", zh: "日本特别容易发生地震。" },
          { tag: "性格/心理", en: "Some people are highly susceptible to others' opinions.", zh: "有些人耳根子软，很容易受别人影响。" },
          { tag: "《经济学人》", en: "Older people are more likely to struggle with day-to-day banking and are more susceptible to poor investment decisions.", zh: "老年人更易在日常银行业务中遇困，也更容易受糟糕投资决策的影响。" }
        ],
        speakingQ: "Why do you think social media affects teenagers so strongly?",
        speakingSample: "Because they're still figuring out who they are, they're really susceptible to peer pressure and whatever goes viral online.",
        exercises: [
          { id: "susceptible-1", zh: "抽烟的人更容易得肺病。", ref: "Smokers are more susceptible to lung diseases." },
          { id: "susceptible-2", zh: "青少年很容易受到同辈压力的影响。", ref: "Teenagers are highly susceptible to peer pressure." }
        ],
        synonyms: "be prone to / be subject to / be vulnerable to"
      }
    ]
  },
  {
    id: 4, category: "表拥有", priority: "speaking",
    plainPair: "have / have got / there be",
    compare: "两者都能升级枯燥的 <code>there be / have</code>！<strong>boast</strong> 带有一层「引以为豪、他人难及」的亮眼成绩感；<strong>be home to</strong> 更客观地介绍「某地拥有/坐落着某类人、产业或机构」。",
    words: [
      {
        id: "boast", vol: "第一辑 E01", word: "boast", ipa: "/boʊst/", pos: "v.",
        register: "口语+介绍/报道加分", registerType: "both",
        intent: "骄傲地拥有（成绩、特色、领先优势）",
        plain: "have / there be",
        chunk: "地点/机构/人 + boasts + 令人自豪的特点/数据",
        dict: "Oxford: (of a person, place, or thing) possess (a feature that is a source of pride).",
        pitfall: "平时知道 boast 是「自夸」，但这里作及物动词毫无贬义，只表达「拥有令人骄傲的实力或数据」。注意不要用来描述负面事物。",
        before: "There are many museums in Beijing.",
        after: "Beijing boasts many museums.",
        examples: [
          { tag: "高校/机构", en: "Peking and Tsinghua Universities boast the most talented students and best faculty members in China.", zh: "北大清华拥有全国最顶尖的师生。" },
          { tag: "数据对比", en: "America boasts more Nobel laureates than any other country.", zh: "美国拥有的诺贝尔奖得主比任何国家都多。" },
          { tag: "《经济学人》", en: "The photo-sharing app has grown snappily and now boasts 1bn monthly users.", zh: "Instagram 增长迅速，如今月活高达 10 亿。" }
        ],
        speakingQ: "What makes your hometown worth visiting?",
        speakingSample: "My hometown actually boasts some of the best street food in the region, plus it has a super chill old town you can walk through in an afternoon.",
        exercises: [
          { id: "boast-1", zh: "孙杨在奥运会上有着 3 枚金牌、2 枚银牌和 1 枚铜牌的傲人战绩。", ref: "Sun Yang boasts an impressive record of three gold, two silver and one bronze Olympic medals." },
          { id: "boast-2", zh: "深圳是全国失业率最低的城市之一。", ref: "Shenzhen boasts one of China's lowest unemployment rates." }
        ],
        synonyms: "be home to / feature / pride itself on"
      },
      {
        id: "be home to", vol: "第二辑 E04", word: "be home to", ipa: "/bi hoʊm tu/", pos: "phr.",
        register: "口语+写作通吃", registerType: "both",
        intent: "某地有……；是……的所在地/聚集地",
        plain: "there are ... in ... / have",
        chunk: "地点 + is home to ... · Home to ..., 地点 + 谓语（句首分词结构）",
        dict: "Longman: be the place where something or someone is located.",
        pitfall: "《经济学人》特别爱把 Home to ... 放在句首做同位语/状语，节奏非常紧凑：Home to 21m people, Beijing boasts ...",
        before: "There are about 9,000 high-tech companies in Zhongguancun.",
        after: "Zhongguancun is home to about 9,000 high-tech companies.",
        examples: [
          { tag: "城市介绍", en: "Shenzhen is home to many ambitious young people who hope to achieve their dreams.", zh: "深圳聚集着许多怀揣梦想的有志青年。" },
          { tag: "《经济学人》句首模版", en: "Home to more than 108m people, Nigeria depends on its crude oil for over 95% of its foreign income.", zh: "尼日利亚有 1.08 亿人口，95% 以上的外汇来自原油。" },
          { tag: "活学活用", en: "Home to more than 21m people, Beijing boasts a wide variety of cultural events.", zh: "两词联动示范：句首 home to + 主句 boast！" }
        ],
        speakingQ: "Describe the neighborhood or district where you live or work.",
        speakingSample: "I work in a district that's home to dozens of tech startups and cozy coffee shops, so it always feels busy and energetic.",
        exercises: [
          { id: "behome-1", zh: "中国有 56 个民族。", ref: "China is home to 56 ethnic groups." },
          { id: "behome-2", zh: "黑龙江省大庆市有中国最大的油田/储油量居首位。", ref: "Daqing is home to China's largest oil reserves." }
        ],
        synonyms: "host / house / boast"
      }
    ]
  },
  {
    id: 5, category: "表等同/相似", priority: "writing",
    plainPair: "mean / is a kind of / be regarded as",
    compare: "<strong>amount to</strong> 适合用通俗或数据化的视角「拆解本质」（相当于/等于）；<strong>constitute</strong> 更正式，常用于界定规则、法律、威胁或占比（构成/算作/视为）。",
    words: [
      {
        id: "amount to", vol: "第一辑 E03", word: "amount to", ipa: "/əˈmaʊnt tu/", pos: "phr.",
        register: "口语+写作通吃", registerType: "both",
        intent: "相当于、等于、无异于（透过现象点破本质或折算数字）",
        plain: "is equal to / means / is basically",
        chunk: "A amounts to B（后可接名词、动名词或具体数字/百分比）",
        dict: "Macmillan: to be the same as or equal to something else; to have the same effect as something else.",
        pitfall: "除了「等于某个行为本质」，后面接百分比或折算数量也非常地道（如 mortgage payments amount to 30% of income）。",
        before: "His \"let's grab dinner sometime\" is basically a polite refusal.",
        after: "His \"let's have dinner some other time\" amounts to polite refusal.",
        examples: [
          { tag: "洞察本质", en: "Explanation always amounts to hiding the truth.", zh: "解释往往就是掩饰。" },
          { tag: "数字换算", en: "In Beijing, mortgage payments currently amount to 30% of household income.", zh: "在北京，房贷月供相当于家庭收入的 30%。" },
          { tag: "《经济学人》", en: "Suffocating international sanctions now amount to an economic war.", zh: "令人窒息的国际制裁如今无异于一场经济战争。" }
        ],
        speakingQ: "What do you think when someone keeps delaying a reply to an important message?",
        speakingSample: "To me, ignoring an urgent text for three days basically amounts to saying 'no' without wanting to be awkward.",
        exercises: [
          { id: "amount-1", zh: "iPhone 11 的售价相当于我两个月的工资。", ref: "The price of iPhone 11 amounts to my two months' salary." },
          { id: "amount-2", zh: "学而不思就相当于没有学习。", ref: "Learning without thinking amounts to not learning at all." }
        ],
        synonyms: "be tantamount to / be equivalent to / boil down to"
      },
      {
        id: "constitute", vol: "第二辑 E05", word: "constitute", ipa: "/ˈkɑːnstɪtuːt/", pos: "v.",
        register: "偏正式/写作/法律/商业", registerType: "formal",
        intent: "构成、算作、可以被视为（带有客观界定或留有余地的评价）",
        plain: "is / can be regarded as",
        chunk: "A constitutes B（常接 threat, breach, offense, 百分比）",
        dict: "Longman: to be considered to be something. / Oxford: be or be equivalent to (something).",
        pitfall: "日常闲聊用它显得略严肃；但在商务邮件、议论文、合同讨论里，把 is considered to be 换成 constitutes 会瞬间精炼专业。",
        before: "An oral contract cannot be regarded as a formal offer of employment.",
        after: "An oral contract doesn't constitute a formal offer of employment.",
        examples: [
          { tag: "规则/职场", en: "Failing to complete the work on time constitutes a breach of the labor contract.", zh: "未按时完成工作构成违约。" },
          { tag: "隐私/法务", en: "Disclosing personal information constitutes infringing on people's privacy.", zh: "泄露个人信息构成侵权。" },
          { tag: "《经济学人》", en: "A recent report found that illicit cigarettes constitute more than 20% of total consumption in 15 American states.", zh: "一份报告指出，非法香烟在美 15 州占总消费量的 20% 以上。" }
        ],
        speakingQ: "In your opinion, what behavior crosses the line in the workplace?",
        speakingSample: "Taking credit for a teammate's work definitely constitutes a breach of trust—once that happens, it's hard to collaborate.",
        exercises: [
          { id: "constitute-1", zh: "这位父亲去年一年都没参加家长会，可以被视作是不负责任。", ref: "That the father did not attend any of the parents' meetings last year constitutes irresponsibility." },
          { id: "constitute-2", zh: "收入不平衡的加剧是对社会安全的一种威胁。", ref: "The increasing inequality in income constitutes a threat to social security." }
        ],
        synonyms: "count as / amount to / represent"
      }
    ]
  },
  {
    id: 6, category: "描述现象", priority: "writing",
    plainPair: "happen in / there was ... during / win / exist",
    compare: "<strong>see</strong> 是英文最具代表性的「无灵主语拟人法」（时间/地点 + saw + 事件），一秒摆脱 there be；<strong>prevail</strong> 则描绘理念、理性或力量在博弈后「占上风、最终获胜」。",
    words: [
      {
        id: "see", vol: "第一辑 E04", word: "see", ipa: "/siː/", pos: "v.",
        register: "口语+写作通吃（极地道）", registerType: "both",
        intent: "（时间/地点）目睹、见证了某事发生",
        plain: "there was ... in/during ... / happened in ...",
        chunk: "时间/地点 + has seen / saw + n.（如 a drop/surge in ...）",
        dict: "Longman: if a place or a period of time sees an event, the event happens in that place or during that time.",
        pitfall: "中国学习者最容易觉得「别扭」的用法，却正是母语者天天用的神仙句型！注意 progress 是不可数名词（不能加 a/an）。",
        before: "There was a significant surge in tourism during the National Day holiday.",
        after: "The National Day holiday saw a significant surge in tourism.",
        examples: [
          { tag: "概况描述", en: "The past two decades saw a significant drop in poverty in China. / China saw a significant drop in poverty in the past two decades.", zh: "时间和地点都能作主语，句式立刻灵活。" },
          { tag: "个人随笔", en: "Of the past eight years, five and a half years has seen me somewhere in Beijing.", zh: "过去八年里，有五年半我都在北京度过。" },
          { tag: "《经济学人》", en: "Europe is still the main destination, but France has seen a drop in British visitors.", zh: "法国接待的英国游客数量有所下降。（替代 The number of... dropped）" }
        ],
        speakingQ: "How has your city changed over the past five years?",
        speakingSample: "The past five years have seen a huge boom in coffee culture and cycling lanes around my neighborhood—it feels much more livable now.",
        exercises: [
          { id: "see-1", zh: "苹果公司在今年 9 月发布了新产品。", ref: "This September saw the launch of Apple's new products." },
          { id: "see-2", zh: "最近几年人们越来越重视垃圾分类。", ref: "The recent years saw a growing awareness of garbage sorting." }
        ],
        synonyms: "witness / experience / undergo"
      },
      {
        id: "prevail", vol: "第二辑 E06", word: "prevail", ipa: "/prɪˈveɪl/", pos: "v.",
        register: "偏演讲/评论/书面写作", registerType: "formal",
        intent: "占上风、最终获胜、被普遍接受",
        plain: "win / stay calm / be accepted",
        chunk: "A prevails (over B) · cool heads / sense must prevail",
        dict: "Longman: if a person, idea, or principle prevails in a fight, argument etc, they are successful in the end.",
        pitfall: "作不及物动词，表「战胜 B」必加 over。高频黄金搭配：cool heads must prevail（保持冷静/临危不乱）、sense prevails（理智占上风）。",
        before: "We must remain calm when faced with crises.",
        after: "When crises arise, cool heads must prevail.",
        examples: [
          { tag: "高频观点", en: "Truth will always prevail over lies.", zh: "事实终将战胜谎言。" },
          { tag: "极简金句", en: "Sense should prevail. / Rational argument does not always prevail over strong emotion.", zh: "应当让理智占上风。" },
          { tag: "《经济学人》", en: "For evil to prevail, as the old saw goes, all that is required is for good men to do nothing.", zh: "仿写：For justice to prevail, all that is required is for good people to speak up." }
        ],
        speakingQ: "When a team gets into a heated disagreement, what helps most?",
        speakingSample: "Honestly, you just have to step back for ten minutes and let cool heads prevail. Once everyone calms down, it's way easier to solve the problem.",
        exercises: [
          { id: "prevail-1", zh: "尽管困难重重，真爱总是可以战胜一切。", ref: "Despite great odds, true love always prevails." },
          { id: "prevail-2", zh: "美德终将战胜邪恶。", ref: "Virtue always prevails over vice." }
        ],
        synonyms: "triumph over / win out / hold sway"
      }
    ]
  },
  {
    id: 7, category: "描述变化", priority: "speaking",
    plainPair: "change / change greatly / transform",
    compare: "<strong>shift</strong> 是「重心、方向、位置上的转移」（事物本身还在，只是焦点挪了）；<strong>upend</strong> 则是「底朝天式的彻底颠覆」（行业洗牌、观念粉碎）。",
    words: [
      {
        id: "shift", vol: "第一辑 E05", word: "shift", ipa: "/ʃɪft/", pos: "v./n.",
        register: "口语+写作通吃", registerType: "both",
        intent: "（重点/方向/态度/策略）转移、切换",
        plain: "change",
        chunk: "shift (from A) to B · undergo a shift · shift one's focus/ground",
        dict: "Oxford: change in emphasis, direction, or focus.",
        pitfall: "区别于 change：change 可指从无到有；shift 强调「把注意力/策略/资源从 A 挪到 B」。既可作及物/不及物动词，也可作名词 undergo a shift。",
        before: "People's attitudes towards this issue have changed in recent years.",
        after: "Attitudes towards this issue have shifted in recent years.",
        examples: [
          { tag: "英语学习", en: "An increasing number of English learners are shifting their focus from input to output.", zh: "越来越多的学习者正在把重心从输入转向输出。" },
          { tag: "商业战略", en: "This company has shifted its strategy from domestic market to overseas market.", zh: "公司已将战略重心从国内转向海外。" },
          { tag: "《经济学人》", en: "The spotlight shifts from Germany to France. / TV audiences shift to ad-free services like Netflix.", zh: "聚光灯从德国转向法国。/ 电视观众转向无广告服务。" }
        ],
        speakingQ: "How have your personal priorities changed over the last couple of years?",
        speakingSample: "I've gradually shifted my focus from just working long hours to working smarter and protecting my health.",
        exercises: [
          { id: "shift-1", zh: "中国经济正在经历从劳动密集型（brawn）向智力密集型（brain）的转变。", ref: "Chinese economy is undergoing a shift from brawn to brain." },
          { id: "shift-2", zh: "不同的人有不同的观点。改变观点是一件很难的事情。", ref: "Opinions vary, and it is hard for people to shift their ground." }
        ],
        synonyms: "move toward / pivot / switch"
      },
      {
        id: "upend", vol: "第二辑 E07", word: "upend", ipa: "/ʌpˈend/", pos: "v.",
        register: "评述/科技/商业/写作加分", registerType: "both",
        intent: "彻底颠覆、天翻地覆地改变（行业/文化/习惯）",
        plain: "change dramatically / greatly",
        chunk: "upend the ... industry / culture / traditional thinking / the way people ...",
        dict: "Longman: to turn something over so that it is upside down.",
        pitfall: "《经济学人》超高频词。写作时为了避免重复，可以像原刊一样把 upend 和 change 交替使用。谈 AI、互联网、商业模式时极好用。",
        before: "Taobao has changed the Chinese retail market greatly.",
        after: "Taobao has upended the Chinese retail market.",
        examples: [
          { tag: "科技/行业", en: "Virtual reality will upend the way people play video games.", zh: "VR 将颠覆人们玩电子游戏的方式。" },
          { tag: "教育/商业", en: "MOOCs promise to upend an inefficient and expensive university business model.", zh: "慕课有望颠覆低效昂贵的大学商业模式。" },
          { tag: "《经济学人》", en: "It has upended industries and changed the way the world shops. / upend Silicon Valley's male-dominated culture.", zh: "不仅能颠覆行业，还能搭配 culture / thinking。" }
        ],
        speakingQ: "Which technology do you think will change daily life the most in the next five years?",
        speakingSample: "Definitely AI assistants. They're already starting to upend how we search for info, write emails, and even learn languages.",
        exercises: [
          { id: "upend-1", zh: "人工智能可能会大大改变客服行业。", ref: "Artificial Intelligence may upend the customer service industry." },
          { id: "upend-2", zh: "支付宝颠覆了人们的付款方式。", ref: "Alipay has upended the way people make payments." }
        ],
        synonyms: "turn upside down / revolutionize / disrupt"
      }
    ]
  },
  {
    id: 8, category: "描述特点", priority: "speaking",
    plainPair: "is a characteristic of / be famous for / style",
    compare: "<strong>characterize</strong> 是动词，简洁写出事物/城市/时期的「典型特征」；<strong>trademark</strong> 是名词（也能放名词前作定语），抓住一个人或品牌的「招牌个人标签」。",
    words: [
      {
        id: "characterize", vol: "第一辑 E06", word: "characterize", ipa: "/ˈkærəktəraɪz/", pos: "v.",
        register: "偏写作/演讲/分析", registerType: "formal",
        intent: "以……为特征；是……的典型特点",
        plain: "... is a characteristic of ...",
        chunk: "X is characterized by Y · Y characterizes X",
        dict: "Longman: to be typical of a person, place, or thing.",
        pitfall: "英式拼写为 characterise，美式为 characterize，保持全文统一即可。主动语态「特征 + characterizes + 对象」比被动更简洁有力。",
        before: "Traffic congestion is a characteristic of urban expansion.",
        after: "Urban expansion is characterized by traffic congestion. / Traffic congestion characterizes urban expansion.",
        examples: [
          { tag: "评价风格", en: "Plain and concise language characterizes William Zinsser's writing.", zh: "朴实简洁是《写作法宝》作者的风格。" },
          { tag: "《经济学人》", en: "Speed and flexibility now characterise the business of news.", zh: "快速与灵活如今是新闻业的典型特征。" },
          { tag: "双面评价", en: "Janus contained both beginnings and endings within him. That duality characterizes AI, too.", zh: "这种两面性同样是人工智能的特征。" }
        ],
        speakingQ: "How would you describe the working style of your team or industry?",
        speakingSample: "I'd say our team is characterized by fast iteration and open feedback—we'd rather test a rough draft quickly than overthink it.",
        exercises: [
          { id: "char-1", zh: "三里屯以大量的潮牌和西餐厅著称。", ref: "Sanlitun is characterized/marked by numerous fashion brands and Western food restaurants." },
          { id: "char-2", zh: "成都以其美食和慢节奏的生活方式著称。", ref: "Chengdu is characterized by its food and slow pace of life." }
        ],
        synonyms: "be marked by / define / typify"
      },
      {
        id: "trademark", vol: "第二辑 E08", word: "trademark", ipa: "/ˈtreɪdmɑːrk/", pos: "n.",
        register: "口语+写作通吃", registerType: "both",
        intent: "标志性特征、招牌风格/打扮/习惯",
        plain: "signature / famous feature / characteristic",
        chunk: "sb.'s trademark + n.（定语） · X is sb.'s trademark",
        dict: "Oxford: a special way of behaving or dressing that is typical of somebody and that makes them easily recognized.",
        pitfall: "超级适合聊人、导演、作家、品牌、演讲者！放名词前做修饰语（his trademark black turtleneck）比写 a characteristic that belongs to him 地道十倍。",
        before: "The loud laughter is Jeff Bezos's most recognizable characteristic.",
        after: "Jeff Bezos's booming laughter is his trademark.",
        examples: [
          { tag: "人物/作品", en: "The essays written by Lu Xun are filled with his trademark biting satire.", zh: "鲁迅的杂文充满了他标志性的辛辣讽刺。" },
          { tag: "《经济学人》", en: "Clad in his trademark sweatshirt and jeans, Mark Zuckerberg unveiled a series of initiatives.", zh: "身穿标志性卫衣和牛仔裤的扎克伯格公布了多项计划。" },
          { tag: "风格评价", en: "Lightning deductions and sparse words were Conan Doyle's trademarks.", zh: "闪电推理与简练文字是柯南·道尔的招牌。" }
        ],
        speakingQ: "Who is a public figure or friend with a memorable habit or style?",
        speakingSample: "My college roommate always arrived with iced coffee—even in the middle of winter. That was basically his trademark!",
        exercises: [
          { id: "tm-1", zh: "乔布斯经常穿他的招牌黑色高领衫、蓝色牛仔裤和 New Balance 运动鞋。", ref: "Steve Jobs always wore his trademark black turtleneck, blue jeans, and a pair of New Balance sneakers." },
          { id: "tm-2", zh: "导演王家卫拍电影时一向注重细节。", ref: "Attention to detail is Wang Jiawei's trademark." }
        ],
        synonyms: "signature / hallmark / defining trait"
      }
    ]
  },
  {
    id: 9, category: "表正向", priority: "writing",
    plainPair: "good / ideal / helpful / beneficial",
    compare: "<strong>desirable</strong> 评价结果、工作、特质「理想、吃香、是加分项」；<strong>conducive (to)</strong> 专门评价「环境、条件、氛围、习惯是否有助于某事发生」。",
    words: [
      {
        id: "desirable", vol: "第一辑 E09", word: "desirable", ipa: "/dɪˈzaɪərəbl/", pos: "adj.",
        register: "口语+写作通吃", registerType: "both",
        intent: "理想的、值得拥有的、吃香的、加分项",
        plain: "good / ideal / a plus",
        chunk: "be desirable (but not essential) · a desirable outcome/job/place",
        dict: "Longman: worth having and wanted by most people.",
        pitfall: "注意它不是「渴望的」，而是「值得被渴望的」。招聘JD里的黄金句：X is desirable but not essential（加分项但非必须）。",
        before: "Programming knowledge is a plus, though not necessary.",
        after: "Programming knowledge is desirable but not essential.",
        examples: [
          { tag: "生活迁移", en: "Hainan is a desirable place for many residents in Northeast China to flee the coldest months.", zh: "海南是许多东北人避冬的理想去处。" },
          { tag: "概念引用", en: "The idea of 'desirable difficulty' suggests that some difficulties turn out to help us grow.", zh: "「良性困难」指有些挑战其实有利于成长。" },
          { tag: "《经济学人》", en: "A postgraduate education makes men more desirable, while reducing desirability for women.", zh: "研究生学历在部分婚恋观里成了男性的加分项，却降低了女性的受欢迎度。" }
        ],
        speakingQ: "What qualities do you look for in an ideal workplace or city to live in?",
        speakingSample: "Good public transit and a healthy work-life balance are super desirable for me—a high salary is nice, obviously, but it's not everything.",
        exercises: [
          { id: "desirable-1", zh: "在一些大学生看来，联合国是最理想的实习单位。", ref: "As far as some college students are concerned, the United Nations is the most desirable organization for internship." },
          { id: "desirable-2", zh: "在中国一些偏远的地区，一些人仍旧认为生男孩比女孩好。", ref: "In some remote areas of China, some people still think that boys are more desirable than girls." }
        ],
        synonyms: "ideal / sought-after / appealing / a plus"
      },
      {
        id: "conducive", vol: "第二辑 E09", word: "conducive", ipa: "/kənˈduːsɪv/", pos: "adj.",
        register: "偏正式/写作/雅思高频", registerType: "formal",
        intent: "（环境/条件/习惯）有助于……、有利于……",
        plain: "good for / helpful for",
        chunk: "be (highly/not) conducive to + n./doing",
        dict: "Longman: creating a situation that helps something to happen.",
        pitfall: "高频搭配多形容「环境、氛围、条件、作息」；后接介词 to（to 后若是动词要用 -ing）。原稿第 1 题参考答案写了 outdoor entertaining，日常写作写成 outdoor activities 更自然。",
        before: "Pulling an all-nighter is not good for good health.",
        after: "Pulling an all-nighter is not conducive to good health.",
        examples: [
          { tag: "学习/社交", en: "Most bars are too loud to be conducive to catching up with friends.", zh: "多数酒吧太吵，不适合和朋友叙旧聊天。" },
          { tag: "习惯养成", en: "Drinking some milk before going to bed is conducive to a good night's sleep.", zh: "睡前喝点牛奶有助于睡眠。" },
          { tag: "《经济学人》", en: "We need to see continued efforts to make business environments more conducive to foreign and domestic investment.", zh: "可仿写：provide children with an environment conducive to learning." }
        ],
        speakingQ: "Do you prefer working from home or at a café or office?",
        speakingSample: "Definitely a quiet corner at home or a library. Bustling cafés look cool, but they're just not conducive to deep focus for me.",
        exercises: [
          { id: "conducive-1", zh: "雾霾天气不利于户外活动。", ref: "Smog season is not conducive to outdoor activities (原稿：outdoor entertaining)." },
          { id: "conducive-2", zh: "老师需要创造一个有助于学习的氛围。", ref: "Teachers need to create an atmosphere that is conducive to learning." }
        ],
        synonyms: "beneficial to / favorable for / helpful for"
      }
    ]
  },
  {
    id: 10, category: "表负向", priority: "speaking",
    plainPair: "very bad / worrying / disagree / dislike",
    compare: "<strong>alarming</strong> 描写「让人拉响警报的糟糕数据/现象/速度」；<strong>frown (upon/on)</strong> 是超形象的「皱眉表达不赞成」，专评社会习惯、行为或职场文化。",
    words: [
      {
        id: "alarming", vol: "第一辑 E10", word: "alarming", ipa: "/əˈlɑːrmɪŋ/", pos: "adj.",
        register: "口语+写作通吃（问题类神器）", registerType: "both",
        intent: "令人担忧的、惊人的（常接速度、数据、趋势）",
        plain: "very bad / serious / scary",
        chunk: "at an alarming rate · alarming figures · It is alarming that ... · alarmingly + adj.",
        dict: "Longman: making you feel worried or frightened.",
        pitfall: "副词 alarmingly 也很能打：alarmingly widespread（普遍得令人担忧）、alarmingly low/poor。常与 see 联动：has seen an alarming increase in ...。",
        before: "It is very worrying that students spend lots of time studying without learning much.",
        after: "It is alarming that students spend so much time learning without actually learning anything.",
        examples: [
          { tag: "高频短语", en: "The Amazon rainforest is disappearing at an alarming rate.", zh: "亚马逊雨林正在以令人担忧的速度消失。" },
          { tag: "《经济学人》", en: "Humans have committed species to extinction at an alarming rate.", zh: "人类活动正使物种以惊人速度灭绝。" },
          { tag: "副词亮点", en: "Domestic violence is alarmingly widespread in Turkey.", zh: "（某负面现象）普遍得令人担忧。" }
        ],
        speakingQ: "Is there any modern habit you think people should worry more about?",
        speakingSample: "Definitely doomscrolling before bed. It's kinda alarming how easily people lose two hours every night without realizing it.",
        exercises: [
          { id: "alarming-1", zh: "美国的自杀率在过去几年有所上升，这尤其令人担忧。", ref: "The US has seen an alarming increase in suicide in the past few years." },
          { id: "alarming-2", zh: "亚马逊热带雨林消失的速度让人担忧。", ref: "The Amazon rain forest is disappearing at an alarming rate." }
        ],
        synonyms: "worrying / disturbing / concerning"
      },
      {
        id: "frown", vol: "第二辑 E10", word: "frown", ipa: "/fraʊn/", pos: "v.",
        register: "口语+写作通吃（极地道）", registerType: "both",
        intent: "不赞成、不以为然、不受欢迎（对某种做法或行为）",
        plain: "disagree with / don't like / disapprove of",
        chunk: "frown upon/on sth. · be frowned upon (by ...)",
        dict: "Longman: to disapprove of someone or something, especially someone's behaviour.",
        pitfall: "别漏介词 upon 或 on！主动、被动都极高频，尤其是被动语态 X is frowned upon（某种做法不被大家看好/不提倡）。",
        before: "Many netizens think wasting food just for filming is bad.",
        after: "This practice is frowned upon as being wasteful.",
        examples: [
          { tag: "日常规范", en: "Speaking without permission is frowned upon in some classes. / Smoking is frowned upon in many restaurants.", zh: "未经允许发言/抽烟不被允许或赞同。" },
          { tag: "《经济学人》", en: "Getting rich quick is deemed to be vulgar. Individual success is frowned upon.", zh: "快速致富被视为庸俗，个人出挑也不受欢迎。" },
          { tag: "职场/面试", en: "Recruiters may also frown upon messy handwriting, body piercings and tattoos.", zh: "面试官可能也不太接受潦草字迹。" }
        ],
        speakingQ: "Is there any small habit that's frowned upon in your workplace or culture?",
        speakingSample: "Replying to late-night emails isn't strictly banned, obviously, but it's definitely frowned upon because it puts pressure on the rest of the team.",
        exercises: [
          { id: "frown-1", zh: "一些老人不赞成男性留长发的做法。", ref: "Some elders frown upon men having long hair. / The practice of men having long hair is frowned upon by some elders." },
          { id: "frown-2", zh: "一些领导不太喜欢下属太直白。", ref: "Frankness is frowned upon by some leaders." }
        ],
        synonyms: "disapprove of / take a dim view of / look down on"
      }
    ]
  },
  {
    id: 11, category: "提出问题", priority: "writing",
    plainPair: "important and urgent / coming soon / scary",
    compare: "<strong>pressing</strong> = 「重要 + 迫切，必须立刻解决」（当务之急）；<strong>loom (large)</strong> = 「阴影/危机逼近或萦绕心头」，自带悬而未决的压迫感。",
    words: [
      {
        id: "pressing", vol: "第一辑 E11", word: "pressing", ipa: "/ˈpresɪŋ/", pos: "adj.",
        register: "口语+写作通吃", registerType: "both",
        intent: "迫切的、紧迫的、当务之急的（重要且急需行动）",
        plain: "important and urgent",
        chunk: "one of the most pressing challenges/issues/needs facing ... · a pressing concern",
        dict: "Oxford: (of a problem, need, or situation) important and requiring quick or immediate action or attention.",
        pitfall: "一个词打包 important + urgent 双重含义！背下整句模版：X is one of the most pressing challenges facing ... today，雅思托福和汇报开场白直接套用。",
        before: "It is extremely important that we deal with safety issues immediately.",
        after: "Safety is one of the most pressing global challenges facing cities today.",
        examples: [
          { tag: "高频短语", en: "It is a pressing matter of the moment to get to the bottom of the truth.", zh: "当务之急是查清真相。" },
          { tag: "社会议题", en: "Cyber-bullying is one of the most pressing issues that have to be addressed today.", zh: "网络暴力是当下亟待解决的迫切问题。" },
          { tag: "《经济学人》", en: "By the late 1960s, obesity was becoming a pressing health concern.", zh: "肥胖正成为一个紧迫的健康隐患。" }
        ],
        speakingQ: "What do you think is the biggest issue your team or city needs to fix right now?",
        speakingSample: "For my city, affordable housing is definitely the most pressing problem—young people spend way too much of their paycheck on rent.",
        exercises: [
          { id: "pressing-1", zh: "一个初创公司急需资金。", ref: "The most pressing problem facing a startup is funding." },
          { id: "pressing-2", zh: "贫穷是比污染更紧迫的问题。", ref: "Poverty is a more pressing problem than pollution." }
        ],
        synonyms: "urgent / immediate / high-priority"
      },
      {
        id: "loom", vol: "第二辑 E11", word: "loom", ipa: "/luːm/", pos: "v.",
        register: "偏评论/深度写作/演讲", registerType: "formal",
        intent: "（不祥危机）逼近、隐现；成为萦绕心头的大问题/显得尤为重要",
        plain: "will arise soon / is nerve-wracking",
        chunk: "a crisis/threat looms (on the horizon) · loom large in/over ...",
        dict: "Longman: if a problem or difficulty looms, it is likely to happen very soon.",
        pitfall: "主语几乎都是负向词（crisis, threat, deadline, layoffs, fear）。记死黄金搭配 loom large，不用任何焦虑形容词也能写出沉甸甸的压力感。",
        before: "For most Chinese students, Gaokao is a nerve-wracking event in their lives.",
        after: "Gaokao looms large in the life of almost every Chinese student.",
        examples: [
          { tag: "职场危机", en: "The threat of downsizing seems to loom over the workforce.", zh: "裁员的阴影似乎笼罩着员工。" },
          { tag: "《经济学人》", en: "For plenty of Americans, financing a child's education looms large as a potential source of debt.", zh: "教育支出对许多美国家庭来说是一个沉重的潜在债务来源。" },
          { tag: "局势逼近", en: "Now that the government has refused to implement promised reforms, a crisis looms.", zh: "一场危机已经迫在眉睫。" }
        ],
        speakingQ: "Is there an upcoming deadline or decision that's been on your mind lately?",
        speakingSample: "Yeah, my project review is next month, and it's definitely been looming large in my mind all week—I still need to polish the data.",
        exercises: [
          { id: "loom-1", zh: "害怕失败成为了他的心病。", ref: "Fear of failure loomed large in his mind." },
          { id: "loom-2", zh: "人们开始担心人工智能的发展。", ref: "As artificial intelligence advances, concerns loom." }
        ],
        synonyms: "be imminent / hang over / lie ahead"
      }
    ]
  },
  {
    id: 12, category: "总结/解决方案", priority: "speaking",
    plainPair: "another choice / be enough / will do",
    compare: "<strong>alternative</strong> 提出「可替代 B 的 A 方案」或表达「别无选择」；<strong>suffice</strong> 用一个干脆的动词替换 <code>be enough</code>，非常适合收尾辩证（<code>helps, but does not suffice</code>）。",
    words: [
      {
        id: "alternative", vol: "第一辑 E12", word: "alternative", ipa: "/ɔːlˈtɜːrnətɪv/", pos: "n./adj.",
        register: "口语+写作通吃", registerType: "both",
        intent: "替代方案、另一种选择；别无选择只好……",
        plain: "another choice / option",
        chunk: "A is an alternative to B · have no alternative but to do",
        dict: "Longman: something that you can choose instead of something else.",
        pitfall: "后面接介词 to（不是 for 或 than！）。讲方案对比时用 An alternative to this approach is to ... 非常清晰利落。",
        before: "Another choice instead of eating out is ordering food delivery.",
        after: "Food delivery is a cheaper and more convenient alternative to eating out.",
        examples: [
          { tag: "日常对比", en: "Many universities now accept the IELTS as an alternative to the TOEFL.", zh: "很多美国大学接受雅思作为托福的替代。" },
          { tag: "别无选择", en: "Some people have no alternative but to learn English well for promotion.", zh: "有些人为了升职别无选择只好学好英语。" },
          { tag: "《经济学人》", en: "An alternative to this approach would be to have companies say what purpose they had beyond shareholder value.", zh: "还有金句：There is an alternative to 'There is no alternative.'（山重水复疑无路，柳暗花明又一村）" }
        ],
        speakingQ: "What's a healthier or more convenient habit you've swapped into your routine?",
        speakingSample: "I switched from late-night snacks to herbal tea—it's a way healthier alternative to chips, and I actually sleep better too.",
        exercises: [
          { id: "alt-1", zh: "如今，减肥人士会选择相对更健康的健怡可乐，而非可口可乐。", ref: "For people who are on a diet, Diet Coke is a healthier alternative to Coca Cola." },
          { id: "alt-2", zh: "与开车相比，坐地铁是更环保的一种出行方式。", ref: "Taking the subway is a more environment-friendly alternative to driving." }
        ],
        synonyms: "substitute / option / Plan B"
      },
      {
        id: "suffice", vol: "第二辑 E12", word: "suffice", ipa: "/səˈfaɪs/", pos: "v.",
        register: "偏正式/写作/GRE·雅思亮点", registerType: "formal",
        intent: "足够了、管用（但单靠它不够）",
        plain: "be enough / will do",
        chunk: "sth. suffices · a simple \"no\" will suffice · X helps, but does not suffice",
        dict: "Oxford: to be enough or adequate.",
        pitfall: "注意重音在第二个音节 f，读 /səˈfaɪs/！它是不及物动词。金句框架：Practice helps, but does not suffice.（单靠练习有帮助，但不够）——结尾段神句。",
        before: "Ten minutes is enough. / Merely reading widely is not enough.",
        after: "Ten minutes suffices. / Extensive reading alone does not suffice.",
        examples: [
          { tag: "干脆利落", en: "If you are not willing to do something, a simple \"no\" will suffice.", zh: "不想做的事，简单一句“不”就够了。" },
          { tag: "辩证观点", en: "When it comes to English learning, methods alone do not suffice. Motivation matters even more.", zh: "学英语光有方法不够，动机更重要。" },
          { tag: "《经济学人》", en: "Chumminess will help, but not suffice, if foes are to turn into partners.", zh: "套用模版：Listening alone helps, but does not suffice if you want fluent speaking." }
        ],
        speakingQ: "Is watching English movies enough to become fluent in speaking?",
        speakingSample: "Watching movies definitely helps with listening and natural phrases, but it doesn't suffice on its own—you still have to actually open your mouth and practice.",
        exercises: [
          { id: "suffice-1", zh: "对于高阶英语学习者来说，每天学一个词是不够的。", ref: "For advanced English learners, a word per day does not suffice." },
          { id: "suffice-2", zh: "这篇文章不难，迅速看一下就行了。", ref: "This article is very easy / not difficult, thus a quick look will suffice." }
        ],
        synonyms: "be enough / be adequate / do the trick"
      }
    ]
  }
];

const DEFAULT_ESSAYS = {
  vol1: {
    title: "第一辑串烧 · 交通拥堵与新加坡解法（189 词）",
    note: "通用逻辑模板：提出难题 → 痛点放大 → 典型案例/方案 → 成效 → 展望（另提前预告了二辑的 translate into）。",
    paragraphs: [
      {
        label: "段落 1 · 提出问题与痛点",
        text: "No urban challenge has perhaps bugged cities in so many countries for so long than traffic congestion. It has long {{characterize:characterized}} international cities from Beijing to Bangkok, from London to Los Angeles. That Angelenos on average waste 119 hours a year stuck in gridlock is {{alarming:alarming}}. While megacities like Beijing and Los Angeles {{boast:boast}} countless perks unfound in smaller cities, they are hard-pressed to address the increasingly {{pressing:pressing}} traffic problem."
      },
      {
        label: "段落 2 · 引入方案与成效",
        text: "Singapore seems to provide an {{alternative:alternative}} out of the urban mess. It has in recent years upgraded its public transport system, {{enable:enabling}} more buses and new trains to transport people as well as goods. Cycling is also getting more {{desirable:desirable}} for young professionals {{presumably:presumably}} because a few bike-sharing schemes provide a reliable fleet of two-wheelers. Thanks to the combination of improvements, Singapore has {{see:seen}} the average commute time drop. After all, the time saved {{amount to:amounts to}} productivity enhanced, which can easily translate into GDP."
      },
      {
        label: "段落 3 · 总结与展望",
        text: "If the Singaporean story can serve as a {{source:source}} of inspiration, it will only be a matter of time when we see more cities {{shift:shift}} from traffic snarls to fast-flowing arteries."
      }
    ]
  },
  vol2: {
    title: "第二辑串烧 · 新冠疫情与社会应对（270+ 词）",
    note: "通用逻辑模板：危机逼近 → 现状与资源缺口 → 原因与反思 → 生活变化 → 恢复展望。",
    paragraphs: [
      {
        label: "段落 1 · 危机逼近与描述",
        text: "As every Chinese family joyfully awaited the Spring Festival, a silently deadly threat {{loom:loomed}}: an outbreak of disease caused by a new virus known as SARS-CoV-2 was wreaking havoc and causing global alarm. {{be home to:Home to}} 11m people, Wuhan is the unfortunate epicenter of the virus, whose residents are most {{susceptible:susceptible}} to contagion. As of today, nearly 20,000 people have been infected in Wuhan, {{constitute:constituting}} over half of all the confirmed cases in Hubei province."
      },
      {
        label: "段落 2 · 缺口与支持",
        text: "China soon turned into a de facto battlefield. Travel restrictions were imposed on Wuhan and nearby cities. Local doctors and nurses worked around the clock to diagnose patients and save lives. But this hardly {{suffice:sufficed}}. More manpower, money, and medical resources were needed. Volunteer medical teams {{conducive:conducive}} to the combat flew in from other provinces to support overwhelmed local doctors. Donations of money, masks, and protective gear poured in."
      },
      {
        label: "段落 3 · 归因与批评",
        text: "It is widely believed that the outbreak would be much less severe, were it not for the initial cover-up on the part of local government, which soon {{translate:translated}} into widespread contagion. Also held accountable was the Red Cross Society of Hubei. It was ill-prepared, understaffed, poorly-managed; its {{trademark:trademark}} inertia was {{frown:frowned upon}} by the majority of Chinese."
      },
      {
        label: "段落 4 · 剧变描写",
        text: "In much of the country, life has been {{upend:upended}}. What used to be taken for granted, such as visiting friends, sipping a Latte at your favorite coffee shop, or going to the movie theater, has become a luxury."
      },
      {
        label: "段落 5 · 展望与结尾",
        text: "With the daily number of confirmed cases being brought down, however, people are hopeful that the epidemic will come to an end soon and that a sound policy will be the {{springboard:springboard}} for economic recovery. We shall {{prevail:prevail}}!"
      }
    ]
  }
};

const DEFAULT_REWRITE_PROMPTS = {
  ai: {
    guide: "用 4 段式写 120–180 词：① AI 正在如何颠覆工作方式；② 有人担忧的风险；③ 高效使用 AI 的前提条件；④ 你的行动方案或结论。",
    targets: [
      { label: "upend", match: /\bupend(s|ed|ing)?\b/i },
      { label: "enable", match: /\benable(s|d)?\b|\benabling\b/i },
      { label: "translate into", match: /\btranslate(s|d)?\s+into\b/i },
      { label: "alarming", match: /\balarming(ly)?\b/i },
      { label: "suffice", match: /\bsuffice(s|d)?\b/i },
      { label: "shift", match: /\bshift(s|ed|ing)?\b/i },
      { label: "susceptible", match: /\bsusceptible\b/i },
      { label: "springboard", match: /\bspringboard\b/i }
    ]
  },
  remote: {
    guide: "写 120–180 词讨论远程/混合办公：为什么它很受青睐？什么环境才真正高效？它有什么不被赞成的地方？",
    targets: [
      { label: "desirable", match: /\bdesirable\b/i },
      { label: "conducive", match: /\bconducive\b/i },
      { label: "alternative", match: /\balternative\b/i },
      { label: "frown upon", match: /\bfrown(s|ed)?\s+(upon|on)\b/i },
      { label: "source of", match: /\bsource\s+of\b/i },
      { label: "presumably", match: /\bpresumably\b/i },
      { label: "shift", match: /\bshift(s|ed|ing)?\b/i },
      { label: "see", match: /\b(saw|seen|sees|see)\b/i }
    ]
  },
  city: {
    guide: "写 120–180 词谈大城市生活：城市拥有的优势、日益迫切的压力、以及你认为更理想的生活方式或选择。",
    targets: [
      { label: "boast", match: /\bboast(s|ed|ing)?\b/i },
      { label: "be home to", match: /\b(is|are|was|were)?\s*home\s+to\b/i },
      { label: "pressing", match: /\bpressing\b/i },
      { label: "loom", match: /\bloom(s|ed|ing)?\b/i },
      { label: "amount to", match: /\bamount(s|ed)?\s+to\b/i },
      { label: "characterize", match: /\bcharacteriz(e|es|ed|ing)\b/i },
      { label: "alternative", match: /\balternative\b/i },
      { label: "desirable", match: /\bdesirable\b/i }
    ]
  }
};
