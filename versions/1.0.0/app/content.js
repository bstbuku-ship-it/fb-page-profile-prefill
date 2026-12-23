// 词表：FB 改版或语言说法变化时只改这个文件。
// 语言键：zh = 简体中文，tw = 台湾繁体，hk = 香港繁体，en = 英语，gt = Google 翻译繁体（兜底说法）。
(function (root) {
  "use strict";
  var L = {
    // 语言识别特征词（按页面实际文字，不只看 lang 标记）
    langMarkers: {
      zh: ["个人资料", "联系信息", "保存", "取消", "主页", "简介", "添加", "编辑", "设置"],
      tw: ["個人檔案", "聯絡資料", "儲存", "粉絲專頁", "新增", "編輯", "設定", "詳細資料"],
      hk: ["簡介", "聯絡資料", "儲存", "專頁", "新增", "編輯", "設定", "私隱", "電郵"],
      en: ["Save", "Cancel", "Edit", "About", "Contact info", "Category", "Settings", "Add"],
      gt: ["信差", "姓名", "儲存", "編輯", "新增", "設定"]
    },
    save: { zh: ["保存"], tw: ["儲存"], hk: ["儲存"], en: ["Save"], gt: ["儲存", "保存"] },
    addTravelPlace: { zh: ["添加你去过的地方", "添加地点"], tw: ["新增你去過的地方", "新增地點"], hk: ["新增你去過嘅地方", "新增地點"], en: ["Add a place you", "Add place"], gt: ["添加你去過的地方"] },
    cancel: { zh: ["取消"], tw: ["取消"], hk: ["取消"], en: ["Cancel"], gt: ["取消"] },
    edit: { zh: ["编辑"], tw: ["編輯"], hk: ["編輯"], en: ["Edit"], gt: ["編輯"] },
    // 主页名识别时要排除的固定入口文字
    fixedTexts: ["管理公共主页", "管理粉絲專頁", "管理專頁", "Manage Page", "公共主页", "粉絲專頁", "專頁", "Page",
      "切换主页", "切換粉絲專頁", "Switch Page", "主页", "首頁", "Home", "Facebook", "Meta Business Suite"],
    switchIntoPageHints: ["切换为", "切換為", "Switch into"],
    switchToProfileHints: ["切换为个人", "切換為個人", "Switch to your profile", "Switch to profile"],
    // 限制/验证提示：出现就立即停
    restrictionHints: ["验证码", "驗證碼", "身份验证", "身分驗證", "身份驗證", "操作过于频繁", "操作過於頻繁",
      "暂时被限制", "暫時被限制", "我们限制了", "我們限制了", "安全检查", "安全檢查", "确认你的身份", "確認你的身分",
      "captcha", "security check", "confirm your identity", "temporarily blocked", "rate limit", "try again later",
      "你暂时无法", "你暫時無法", "账户已被限制", "帳戶已被限制", "帳號已被限制"],
    successHints: ["已保存", "已儲存", "保存成功", "儲存成功", "已更新", "已更新", "saved", "updated"],
    // 每项的入口/行标签（四语，顺序 zh/tw/hk/en，gt 兜底）
    labels: {
      bio: { zh: ["关于你", "个性签名", "编辑个性签名"], tw: ["關於你", "編輯個人簡介"], hk: ["關於你", "編輯個人簡介"], en: ["About you", "Edit bio"], gt: ["關於你"] },
      category: { zh: ["类别", "编辑类别"], tw: ["類別", "編輯類別"], hk: ["類別", "編輯類別"], en: ["Category", "Edit categories"], gt: ["類別"] },
      currentCity: { zh: ["所在地（城市或乡镇）", "所在地"], tw: ["現居城市或鄉鎮", "現居城市"], hk: ["現居城市"], en: ["Current city or town", "Current city"], gt: ["現居城市"] },
      hometown: { zh: ["家乡"], tw: ["家鄉"], hk: ["家鄉"], en: ["Hometown"], gt: ["家鄉"] },
      languages: { zh: ["语言"], tw: ["語言"], hk: ["語言"], en: ["Languages"], gt: ["語言"] },
      reviews: { zh: ["评分与点评"], tw: ["評分與評論", "評分和評論"], hk: ["評分與評論"], en: ["Ratings and reviews", "Reviews"], gt: ["評分與評論"] },
      price: { zh: ["价格范围"], tw: ["價格範圍"], hk: ["價格範圍"], en: ["Price range"], gt: ["價格範圍"] },
      address: { zh: ["地址", "添加地址"], tw: ["地址", "新增地址"], hk: ["地址", "新增地址"], en: ["Address", "Add address"], gt: ["地址"] },
      hours: { zh: ["营业时间"], tw: ["營業時間"], hk: ["營業時間"], en: ["Hours", "Business hours"], gt: ["營業時間"] },
      serviceArea: { zh: ["服务地区"], tw: ["服務區域"], hk: ["服務區域"], en: ["Service area"], gt: ["服務區域"] },
      diversity: { zh: ["支持多元化", "多元化群体信息", "多元化信息", "多元化"], tw: ["多元化資訊"], hk: ["多元化資訊"], en: ["Diversity info"], gt: ["多元化資訊"] },
      links: { zh: ["网站、博客、作品集", "链接", "编辑链接"], tw: ["連結", "編輯連結"], hk: ["連結", "編輯連結"], en: ["Links", "Edit links"], gt: ["連結"] },
      travel: { zh: ["旅行经历", "旅行", "地点"], tw: ["旅遊", "地標"], hk: ["旅遊", "地點"], en: ["Travel", "Places"], gt: ["旅遊"] },
      social: { zh: ["社交媒体链接", "社交媒体"], tw: ["社群媒體"], hk: ["社交媒體"], en: ["Social media"], gt: ["社交媒體"] },
      email: { zh: ["电子邮箱", "邮箱"], tw: ["電子郵件"], hk: ["電郵"], en: ["Email"], gt: ["電子郵件"] },
      phone: { zh: ["电话", "手机号码", "电话号码"], tw: ["電話", "手機號碼", "電話號碼"], hk: ["電話", "電話號碼"], en: ["Phone", "Mobile number", "Phone number"], gt: ["電話"] },
      messenger: { zh: ["Messenger"], tw: ["Messenger"], hk: ["Messenger"], en: ["Messenger"], gt: ["Messenger"] },
      media: { zh: ["添加宣传素材", "宣传素材"], tw: ["媒體宣傳資料"], hk: ["媒體宣傳資料"], en: ["Media kit"], gt: ["媒體宣傳資料"] }
    },
    // 每项所在 region 的名字（真机检查确认：region aria-label=项名，里面 h3 标题+整行 role=button 入口；
    // 入口文字常是占位提示不等于标题，按标题文字找会点到 h3 打不开）
    regions: {
      bio: { zh: ["个性签名"], tw: ["個人簡介"], hk: ["個人簡介"], en: ["Bio"], gt: ["個人簡介"] },
      category: { zh: ["类别"], tw: ["類別"], hk: ["類別"], en: ["Category"], gt: ["類別"] },
      currentCity: { zh: ["地点"], tw: ["地點"], hk: ["地點"], en: ["Location"], gt: ["地點"] },
      hometown: { zh: ["家乡"], tw: ["家鄉"], hk: ["家鄉"], en: ["Hometown"], gt: ["家鄉"] },
      languages: { zh: ["语言"], tw: ["語言"], hk: ["語言"], en: ["Languages"], gt: ["語言"] },
      reviews: { zh: ["评分与点评"], tw: ["評分與評論"], hk: ["評分與評論"], en: ["Ratings and reviews", "Reviews"], gt: ["評分與評論"] },
      price: { zh: ["价格范围"], tw: ["價格範圍"], hk: ["價格範圍"], en: ["Price range"], gt: ["價格範圍"] },
      address: { zh: ["地址"], tw: ["地址"], hk: ["地址"], en: ["Address"], gt: ["地址"] },
      hours: { zh: ["营业时间"], tw: ["營業時間"], hk: ["營業時間"], en: ["Hours"], gt: ["營業時間"] },
      serviceArea: { zh: ["服务地区"], tw: ["服務區域"], hk: ["服務區域"], en: ["Service area"], gt: ["服務區域"] },
      diversity: { zh: ["多元化群体信息", "多元化"], tw: ["多元化群體資訊", "多元化資訊"], hk: ["多元化群體資訊", "多元化資訊"], en: ["Diversity information", "Diversity info", "Diversity"], gt: ["多元化群體資訊", "多元化資訊"] },
      links: { zh: ["链接"], tw: ["連結"], hk: ["連結"], en: ["Links"], gt: ["連結"] },
      travel: { zh: ["旅行"], tw: ["旅遊"], hk: ["旅遊"], en: ["Travel"], gt: ["旅遊"] },
      social: { zh: ["社交媒体"], tw: ["社群媒體"], hk: ["社交媒體"], en: ["Social media"], gt: ["社交媒體"] },
      email: { zh: ["邮箱"], tw: ["電子郵件"], hk: ["電郵"], en: ["Email"], gt: ["電子郵件"] },
      phone: { zh: ["电话"], tw: ["電話"], hk: ["電話"], en: ["Phone"], gt: ["電話"] },
      messenger: { zh: ["Messenger"], tw: ["Messenger"], hk: ["Messenger"], en: ["Messenger"], gt: ["Messenger"] },
      media: { zh: ["宣传素材"], tw: ["媒體宣傳資料"], hk: ["媒體宣傳資料"], en: ["Media kit"], gt: ["媒體宣傳資料"] }
    },
    showMore: { zh: ["显示更多"], tw: ["顯示更多"], hk: ["顯示更多"], en: ["Show more", "See more"], gt: ["顯示更多"] },
    // 搜索点选：常用预设值在各语言下要打的搜索词 + 期望建议的写法
    searchTerms: {
      "数字内容创作者": { zh: "数字内容创作者", tw: "數位創作者", hk: "數碼創作者", en: "Digital creator", gt: "數位創作者",
        expect: ["数字内容创作者", "數位創作者", "數碼創作者", "Digital creator"] },
      "个人博客": { zh: "个人博客", tw: "個人部落格", hk: "個人網誌", en: "Personal blog", gt: "個人部落格",
        expect: ["个人博客", "個人部落格", "個人網誌", "Personal blog"] },
      "艺术家": { zh: "艺术家", tw: "藝術家", hk: "藝術家", en: "Artist", gt: "藝術家",
        expect: ["艺术家", "藝術家", "Artist"] },
      "美国": { zh: "美国", tw: "美國", hk: "美國", en: "United States", gt: "美國",
        expect: ["美国", "美國", "United States"] },
      "纽约": { zh: "纽约", tw: "紐約", hk: "紐約", en: "New York", gt: "紐約",
        expect: ["纽约州纽约市纽约", "纽约", "紐約", "New York, New York", "New York"] },
      "英语": { zh: "英语", tw: "英語", hk: "英語", en: "English", gt: "英語",
        expect: ["英语", "英語", "English"] }
    },
    priceOptions: {
      1: ["$", "$便宜", "$ Inexpensive", "$Inexpensive"],
      2: ["$$", "$$适中", "$$適中", "$$ Moderate"],
      3: ["$$$", "$$$贵", "$$$昂貴", "$$$ Expensive"],
      4: ["$$$$", "$$$$奢侈", "$$$$奢華", "$$$$ Ultra high-end"]
    },
    hoursAlwaysOpen: { zh: ["始终营业", "24 小时营业", "24小时营业", "全天营业"], tw: ["始終營業", "24 小時營業", "24小時營業", "全天營業"],
      hk: ["始終營業", "24小時營業"], en: ["Always open", "Open 24 hours", "24 hours"], gt: ["始終營業"] },
    hoursBlockedHints: ["必须先添加营业地址", "必須先新增營業地址", "add a business address before"],
    // 多元化 10 个勾选项：键为简体名
    diversityOptions: {
      "亚裔商家": ["亚裔商家", "Asian-owned"],
      "黑人商家": ["黑人商家", "非裔商家", "Black-owned"],
      "拉丁裔商家": ["拉丁裔商家", "Hispanic or Latino-owned"],
      "LGBTQ+ 商家": ["LGBTQ+ 商家", "LGBTQ+-owned"],
      "原住民商家": ["原住民商家", "Indigenous-owned"],
      "太平洋岛民商家": ["太平洋岛民商家", "Pacific Islander-owned"],
      "退伍军人商家": ["退伍军人商家", "Veteran-owned"],
      "女性商家": ["女性商家", "Women-owned"]
    },
    mediaTitle: { zh: ["标题"], tw: ["標題"], hk: ["標題"], en: ["Title"], gt: ["標題"] },
    mediaLink: { zh: ["链接"], tw: ["連結"], hk: ["連結"], en: ["Link"], gt: ["連結"] },
    addressCity: { zh: ["市/县", "城市"], tw: ["城市"], hk: ["城市"], en: ["City/Town", "City"], gt: ["城市"] },
    addressZip: { zh: ["邮编"], tw: ["郵遞區號"], hk: ["郵遞區號"], en: ["ZIP code", "ZIP"], gt: ["郵遞區號"] },
    socialAccount: { zh: ["账号"], tw: ["帳號"], hk: ["帳戶"], en: ["Account"], gt: ["帳號"] },
    socialPlatforms: ["Instagram", "X（原 Twitter）", "X", "Threads", "TikTok", "YouTube", "Snapchat", "LinkedIn", "Pinterest", "Reddit", "Twitch"]
  };
  root.FB_LEXICON = L;
  if (typeof module !== "undefined" && module.exports) module.exports = L;
})(typeof self !== "undefined" ? self : this);

// 共享纯逻辑：16 项定义（主页类别已按用户要求删掉，创建主页时必填不用再填）、文本规范化/匹配、预设解析、存储迁移。
// 侧边栏、页面脚本、node 测试共用这一份，避免三处各写一套。
(function (root) {
  "use strict";

  var SETTINGS_VERSION = 1;

  // page = 简介编辑区 URL 后缀；kind = 填写方式
  var ITEMS = [
    { id: "bio", name: "个性签名", preset: "May God bless your day.", hint: "直接输入，最多255字，可换行。示例：May God bless your day.", page: "directory_intro", kind: "text" },
    { id: "currentCity", name: "居住地点", preset: "美国", hint: "搜索点选，可只选国家。示例：美国（也可填城市，如 纽约）", page: "directory_personal_details", kind: "search", single: true },
    { id: "hometown", name: "家乡", preset: "美国", hint: "搜索点选，可只选国家；下面选到访日期，空着用去年的今天。示例：美国", page: "directory_personal_details", kind: "search", single: true },
    { id: "languages", name: "语言", preset: "英语", hint: "搜索点选，最多10项，多个用顿号隔开。示例：英语、中文", page: "directory_personal_details", kind: "search" },
    { id: "reviews", name: "评分与点评", preset: "关", hint: "点开关选开或关，默认关。页面没有这个开关会自动跳过", page: "directory_basic_info", kind: "toggle" },
    { id: "price", name: "价格范围", preset: "$", hint: "下拉选一个：$ 最便宜，$$$$ 最贵", page: "directory_basic_info", kind: "price" },
    { id: "address", name: "地址", preset: "350 Fifth Avenue, New York, NY, United States", hint: "街道, 城市, 州, 国家；下面市/县、邮编、片区按页面框填", tag: "先填", page: "directory_basic_info", kind: "address" },
    { id: "hours", name: "营业时间", preset: "24 小时营业", hint: "下拉选一个。须先保存地址才能填", tag: "后填", page: "directory_basic_info", kind: "hours" },
    { id: "serviceArea", name: "服务地区", preset: "纽约", hint: "搜索点选，只能选城市不能只选国家。示例：纽约", tag: "已修正", page: "directory_basic_info", kind: "search" },
    { id: "diversity", name: "多元化", preset: "原住民商家", hint: "可多选，默认只勾原住民商家", page: "directory_basic_info", kind: "diversity" },
    { id: "links", name: "链接", preset: "", hint: "直接输入网址。示例：https://m.me/12341234123412（空着跳过）", page: "directory_links", kind: "text" },
    { id: "travel", name: "旅行地点", preset: "美国", hint: "最多 4 个地点，左边填国家、右边选日期，日期空着用去年的今天。示例：美国", page: "directory_travel", kind: "search" },
    { id: "social", name: "社交媒体", preset: "", hint: "先下拉选平台（页面没有 Facebook 选项），再填账号。示例：Instagram + 账号名", page: "directory_contact_info", kind: "social" },
    { id: "email", name: "电子邮箱", preset: "", hint: "直接输入邮箱。示例：name@gmail.com（空着跳过）", page: "directory_contact_info", kind: "text" },
    { id: "phone", name: "电话号码", preset: "", hint: "国家码+号码。示例：+19998887766（空着跳过）", page: "directory_contact_info", kind: "phone" },
    { id: "media", name: "宣传素材", preset: "", hint: "标题+链接两个必填。示例：标题 Message us，链接 https://m.me/12341234123412", page: "directory_contact_info", kind: "media" }
  ];

  // 每项在专业主页简介里的位置（标题副标题用）
  var PAGE_LABELS = {
    directory_intro: "简介-更新签名",
    directory_personal_details: "简介-个人详情",
    directory_basic_info: "简介-详细信息",
    directory_links: "简介-链接",
    directory_travel: "简介-旅行",
    directory_contact_info: "简介-联系信息"
  };
  // 每项固定三个预设（预设一/二/三），填写时每项在自己填了的预设里随机抽一套，全空跳过
  var MAX_PRESETS = 3;
  var PRESET_EXTRA_FIELDS = {
    address: ["addressCity", "addressZip", "addressDistrict"],
    media: ["mediaLink"],
    social: ["socialPlatform"],
    travel: ["travelDate", "travel2", "travelDate2", "travel3", "travelDate3", "travel4", "travelDate4"]
  };
  function presetFields(item) { return [item.id].concat(PRESET_EXTRA_FIELDS[item.id] || []); }
  function emptyPreset(item) {
    var p = {};
    presetFields(item).forEach(function (f) { p[f] = f === "socialPlatform" ? "Instagram" : f === "reviews" ? "关" : ""; });
    return p;
  }
  function presetFilled(item, p) {
    if (!p) return false;
    if (item.id === "media") return !!(String(p.media || "").trim() && String(p.mediaLink || "").trim());
    if (item.id === "travel") return ["travel", "travel2", "travel3", "travel4"].some(function (f) { return String(p[f] || "").trim(); });
    return !!String(p[item.id] || "").trim();
  }
  function itemById(id) {
    for (var i = 0; i < ITEMS.length; i++) if (ITEMS[i].id === id) return ITEMS[i];
    return null;
  }

  // 繁→简常用字映射（只收本插件词表/建议里会出现的字），匹配时简繁容错
  var T2S = {
    "數": "数", "創": "创", "個": "个", "網": "网", "誌": "志", "藝": "艺", "術": "术", "國": "国",
    "紐": "纽", "約": "约", "語": "语", "營": "营", "業": "业", "時": "时", "間": "间", "區": "区",
    "聯": "联", "絡": "络", "電": "电", "郵": "邮", "話": "话", "號": "号", "碼": "码", "標": "标",
    "題": "题", "類": "类", "別": "别", "編": "编", "輯": "辑", "儲": "储", "簡": "简", "詳": "详",
    "細": "细", "資": "资", "訊": "讯", "隱": "隐", "私": "私", "現": "现", "鄉": "乡", "鎮": "镇",
    "點": "点", "歡": "欢", "組": "组", "經": "经", "歷": "历", "學": "学", "嗜": "嗜", "興": "兴",
    "趣": "趣", "旅": "旅", "遊": "游", "歡": "欢", "愛": "爱", "團": "团", "體": "体", "關": "关",
    "於": "于", "紹": "绍", "價": "价", "範": "范", "圍": "围", "適": "适", "貴": "贵", "華": "华",
    "選": "选", "適": "适", "殘": "残", "障": "障", "礙": "碍", "東": "东", "裔": "裔", "亞": "亚",
    "島": "岛", "民": "民", "灣": "湾", "臺": "台", "港": "港", "門": "门", "戶": "户", "帳": "账",
    "號": "号", "碼": "码", "認": "认", "證": "证", "驗": "验", "頻": "频", "繁": "繁", "暫": "暂",
    "檢": "检", "查": "查", "確": "确", "認": "认", "身": "身", "分": "分", "限": "限", "制": "制",
    "刪": "删", "除": "除", "舊": "旧", "裡": "里", "這": "这", "個": "个", "們": "们", "為": "为",
    "與": "与", "麼": "么", "還": "还", "進": "进", "過": "过", "來": "来", "開": "开", "關": "关",
    "閉": "闭", "頁": "页", "粉": "粉", "絲": "丝", "專": "专", "管": "管", "理": "理", "切": "切",
    "換": "换", "個": "个", "人": "人", "主": "主", "頁": "页", "顯": "显", "示": "示", "語": "语",
    "言": "言", "設": "设", "置": "置", "帳": "账", "戶": "户", "區": "区", "域": "域", "搜": "搜",
    "尋": "寻", "街": "街", "區": "区", "社": "社", "區": "区", "郵": "邮", "遞": "递", "區": "区",
    "號": "号", "碼": "码", "區": "区", "域": "域", "地": "地", "圖": "图", "縣": "县", "市": "市"
  };

  function toSimplified(s) {
    var out = "";
    for (var i = 0; i < s.length; i++) out += T2S[s[i]] || s[i];
    return out;
  }

  // 文本规范化：全半角、大小写、去括号后缀/冒号/星号/计数/多余空格、繁转简
  function normalize(s) {
    if (s == null) return "";
    var t = String(s).normalize("NFKC").toLowerCase();
    t = toSimplified(t);
    t = t.replace(/[（(][^）)]*[）)]/g, "");        // 括号后缀，如（建議）/(required)
    t = t.replace(/[:：*＊·•]/g, " ");
    t = t.replace(/\b\d+\s*\/\s*\d+\b/g, " ");      // 1/3 这类计数
    t = t.replace(/\s+/g, " ").trim();
    t = t.replace(/\s*([,$])\s*/g, "$1");
    return t;
  }

  function textMatches(candidate, targets) {
    var c = normalize(candidate);
    if (!c) return false;
    for (var i = 0; i < targets.length; i++) {
      if (c === normalize(targets[i])) return true;
    }
    return false;
  }

  // 在建议列表里找完全一致的一项；没有完全一致返回 -1（不乱选）
  function pickExactSuggestion(suggestions, targets) {
    for (var i = 0; i < suggestions.length; i++) {
      if (textMatches(suggestions[i], targets)) return i;
    }
    return -1;
  }

  // 多值预设拆分：顿号/逗号/分号/斜杠分隔
  // 在多个同文字元素里挑最内层/最小的那个（父容器文字相同但点击不会触发子元素处理）
  function pickSmallestIndex(areas, depths) {
    var best = -1;
    for (var i = 0; i < areas.length; i++) {
      if (best < 0 || areas[i] < areas[best] ||
          (areas[i] === areas[best] && (depths[i] || 0) > (depths[best] || 0))) best = i;
    }
    return best;
  }

  function splitValues(s) {
    if (!s) return [];
    return String(s).split(/[、,，;；\/]/).map(function (x) { return x.trim(); }).filter(Boolean);
  }

  // 多元化预设解析：
  // “原住民 / 多元化（随机一项）”这类含“随机”的预设 → 每次运行在两项中随机抽一项；
  // 用户改成具体名称（如“女性所有者、黑人所有者”）→ 按写的勾；
  // 空 → 跳过。rand 可注入以便测试。
  var DIVERSITY_RANDOM_POOL = ["原住民所有者", "多元化所有者"];
  function parseDiversityPreset(value, rand) {
    var v = String(value || "").trim();
    if (!v) return { mode: "skip", picks: [] };
    if (/随机|隨機|random/i.test(v)) {
      var r = typeof rand === "function" ? rand() : Math.random();
      var idx = Math.min(DIVERSITY_RANDOM_POOL.length - 1, Math.floor(r * DIVERSITY_RANDOM_POOL.length));
      return { mode: "random", picks: [DIVERSITY_RANDOM_POOL[idx]], pool: DIVERSITY_RANDOM_POOL.slice() };
    }
    var picks = splitValues(v).map(function (name) {
      if (name === "原住民") return "原住民所有者";
      if (name === "多元化") return "多元化所有者";
      return name;
    });
    return { mode: "fixed", picks: picks };
  }

  // 地址预设解析：123 Main St, New York, NY, United States → 街道/城市搜索词/邮编
  function parseAddress(value) {
    var v = String(value || "").trim();
    if (!v) return null;
    var zip = (v.match(/\b(\d{5}(?:-\d{4})?)\b/) || [])[1] || "";
    var cityMatch = v.match(/([A-Za-z][A-Za-z .'-]*,\s*[A-Z]{2})\b/);
    var cityTerm = cityMatch ? cityMatch[1].trim() : "";
    var street = v;
    if (cityTerm) street = v.slice(0, v.indexOf(cityTerm)).replace(/,\s*$/, "").trim();
    else street = v.split(",")[0].trim();
    return { street: street, cityTerm: cityTerm, zip: zip };
  }

  function defaultSettings() {
    var values = {}, checked = {};
    ITEMS.forEach(function (it) {
      values[it.id] = it.preset;
      checked[it.id] = !it.disabled;
    });
    values.mediaLink = "";
    values.socialPlatform = "Instagram";
    if (values.socialPlatform === "Facebook") values.socialPlatform = "Instagram";
    values.travelDate = "";
    values.travel2 = ""; values.travelDate2 = "";
    values.travel3 = ""; values.travelDate3 = "";
    values.travel4 = ""; values.travelDate4 = "";
    values.addressCity = "New York, NY";
    values.addressZip = "10118";
    values.addressDistrict = "Manhattan";
    var presets = {};
    ITEMS.forEach(function (it) {
      var p1 = emptyPreset(it);
      presetFields(it).forEach(function (f) { p1[f] = values[f] || p1[f]; });
      presets[it.id] = [p1, emptyPreset(it), emptyPreset(it)];
    });
    return {
      version: SETTINGS_VERSION,
      templateName: "默认模板",
      values: values,
      checked: checked,
      overwrite: "fill",   // cover=覆盖 / fill=只补空
      failMode: "skip",     // stop=停下等处理 / skip=跳过继续
      presets: presets      // { 项id: [预设一, 预设二, 预设三] }
    };
  }

  // 存储迁移：旧版本/缺字段时补默认值，用户已改的值保留；新版本默认值不盖掉用户已存设置
  function migrateSettings(raw) {
    var d = defaultSettings();
    if (!raw || typeof raw !== "object") return d;
    var values = Object.assign({}, d.values);
    if (raw.values && typeof raw.values === "object") {
      Object.keys(d.values).forEach(function (k) {
        if (typeof raw.values[k] === "string") values[k] = raw.values[k].slice(0, 5000);
      });
    }
    var checked = Object.assign({}, d.checked);
    if (raw.checked && typeof raw.checked === "object") {
      ITEMS.forEach(function (it) {
        if (typeof raw.checked[it.id] === "boolean") checked[it.id] = raw.checked[it.id];
      });
    }
    var out = {
      version: SETTINGS_VERSION,
      templateName: typeof raw.templateName === "string" ? raw.templateName : d.templateName,
      values: values,
      checked: checked,
      overwrite: raw.overwrite === "cover" ? "cover" : "fill",
      failMode: raw.failMode === "stop" ? "stop" : "skip",
      presets: migratePresets(raw.presets, values, raw.library)
    };
    // values 与预设一保持一致（旧版/导出兼容）
    ITEMS.forEach(function (it) {
      presetFields(it).forEach(function (f) { out.values[f] = out.presets[it.id][0][f]; });
    });
    ITEMS.forEach(function (it) { if (it.disabled) out.checked[it.id] = false; });
    if (out.values.socialPlatform === "Facebook") out.values.socialPlatform = "Instagram";
    if (/随机/.test(out.values.diversity || "")) out.values.diversity = "原住民商家";
    return out;
  }

  function cleanPreset(item, raw) {
    var p = emptyPreset(item);
    if (raw && typeof raw === "object") {
      presetFields(item).forEach(function (f) {
        if (typeof raw[f] === "string") p[f] = raw[f].slice(0, 5000);
      });
    }
    if (p.socialPlatform === "Facebook") p.socialPlatform = "Instagram";
    if (/随机/.test(p.diversity || "")) p.diversity = "原住民商家";
    return p;
  }
  function migratePresets(rawPresets, values, oldLibrary) {
    var out = {};
    ITEMS.forEach(function (it) {
      var list = [];
      if (rawPresets && Array.isArray(rawPresets[it.id])) {
        for (var i = 0; i < MAX_PRESETS; i++) list.push(cleanPreset(it, rawPresets[it.id][i]));
      } else {
        var p1 = emptyPreset(it);
        presetFields(it).forEach(function (f) { p1[f] = values[f] || p1[f]; });
        list = [p1, emptyPreset(it), emptyPreset(it)];
        // 旧版预设库候选挪进预设二、预设三，不丢用户已填的
        var old = oldLibrary && Array.isArray(oldLibrary[it.id]) ? oldLibrary[it.id] : [];
        old.slice(0, 2).forEach(function (e, i) {
          if (it.id === "media" && e && typeof e === "object") { list[i + 1].media = String(e.title || ""); list[i + 1].mediaLink = String(e.link || ""); }
          else if (it.id === "social" && e && typeof e === "object") { list[i + 1].social = String(e.account || ""); list[i + 1].socialPlatform = String(e.platform || "Instagram"); }
          else if (typeof e === "string") list[i + 1][it.id] = e;
        });
      }
      out[it.id] = list;
    });
    return out;
  }

  // 开始填写前：每项在自己填了的预设（最多三套）里随机抽一套盖到 values 上，不改原设置；全空则清空该项走跳过
  function applyPresets(settings, rand) {
    var copy = JSON.parse(JSON.stringify(settings));
    var picks = {};
    var r = typeof rand === "function" ? rand : Math.random;
    ITEMS.forEach(function (it) {
      var list = (copy.presets && copy.presets[it.id]) || [];
      var pool = [];
      list.slice(0, MAX_PRESETS).forEach(function (p, i) { if (presetFilled(it, p)) pool.push({ p: p, i: i }); });
      if (!pool.length) {
        presetFields(it).forEach(function (f) { copy.values[f] = f === "socialPlatform" ? "Instagram" : ""; });
        return;
      }
      var chosen = pool[Math.min(pool.length - 1, Math.floor(r() * pool.length))];
      presetFields(it).forEach(function (f) { copy.values[f] = chosen.p[f] || ""; });
      if (it.id === "social" && !copy.values.socialPlatform) copy.values.socialPlatform = "Instagram";
      picks[it.id] = chosen.i + 1;
    });
    return { settings: copy, picks: picks };
  }

  function isEmptyValue(item, values) {
    var v = String((values && values[item.id]) || "").trim();
    if (item.id === "media") return !v || !String(values.mediaLink || "").trim();
    if (item.id === "travel") return !["travel", "travel2", "travel3", "travel4"].some(function (f) { return String((values && values[f]) || "").trim(); });
    return !v;
  }

  // 版本号比较：只认 数字.数字.数字（可带 v 前缀），认不出返回 null
  function parseVersion(v) {
    var m = String(v || "").trim().match(/^v?(\d+)\.(\d+)\.(\d+)$/);
    if (!m) return null;
    return [Number(m[1]), Number(m[2]), Number(m[3])];
  }
  // a 比 b 新返回 1，一样 0，更旧 -1；任一认不出返回 null
  function compareVersions(a, b) {
    var pa = parseVersion(a), pb = parseVersion(b);
    if (!pa || !pb) return null;
    for (var i = 0; i < 3; i++) {
      if (pa[i] !== pb[i]) return pa[i] > pb[i] ? 1 : -1;
    }
    return 0;
  }

  var api = {
    SETTINGS_VERSION: SETTINGS_VERSION,
    ITEMS: ITEMS,
    itemById: itemById,
    normalize: normalize,
    toSimplified: toSimplified,
    textMatches: textMatches,
    pickExactSuggestion: pickExactSuggestion,
    pickSmallestIndex: pickSmallestIndex,
    splitValues: splitValues,
    parseDiversityPreset: parseDiversityPreset,
    DIVERSITY_RANDOM_POOL: DIVERSITY_RANDOM_POOL,
    parseAddress: parseAddress,
    defaultSettings: defaultSettings,
    migrateSettings: migrateSettings,
    isEmptyValue: isEmptyValue,
    parseVersion: parseVersion,
    compareVersions: compareVersions,
    PAGE_LABELS: PAGE_LABELS,
    MAX_PRESETS: MAX_PRESETS,
    presetFields: presetFields,
    presetFilled: presetFilled,
    applyPresets: applyPresets,
    applyLibrary: applyPresets
  };
  root.FB_SHARED = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
})(typeof self !== "undefined" ? self : this);

// 页面脚本：在 FB 专业主页简介编辑区逐项填写、逐项保存。
// 状态存 chrome.storage.local，跨 directory_* 页面导航后自动续跑。
(function () {
  "use strict";
  if (window.__fbPrefillLoaded) return;
  window.__fbPrefillLoaded = true;

  var L = window.FB_LEXICON;
  var S = window.FB_SHARED;
  var LANGS = ["zh", "tw", "hk", "en", "gt"];
  var running = false;

  function sleep(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }
  function jitter(base) { return base + Math.floor(Math.random() * 600); }

  function storageGet(keys) {
    return new Promise(function (res) { chrome.storage.local.get(keys, function (v) { res(v || {}); }); });
  }
  function storageSet(obj) {
    return new Promise(function (res) { chrome.storage.local.set(obj, function () { res(); }); });
  }
  async function getRun() { return (await storageGet(["fbPrefillRun"])).fbPrefillRun || null; }
  async function setRun(run) { await storageSet({ fbPrefillRun: run }); }

  // ---------- 语言识别：按页面实际文字特征，不只看 lang 标记 ----------
  function detectLang() {
    var text = (document.body && document.body.innerText || "").slice(0, 8000);
    var best = "zh", bestScore = -1;
    LANGS.forEach(function (lang) {
      var score = 0;
      (L.langMarkers[lang] || []).forEach(function (m) { if (text.indexOf(m) >= 0) score++; });
      if (lang === "gt" && text.indexOf("信差") >= 0) score += 3;
      if (score > bestScore) { bestScore = score; best = lang; }
    });
    if (bestScore <= 0) {
      var htmlLang = (document.documentElement.lang || "").toLowerCase();
      if (htmlLang.indexOf("zh-hk") === 0) return "hk";
      if (htmlLang.indexOf("zh-tw") === 0 || htmlLang.indexOf("zh-hant") === 0) return "tw";
      if (htmlLang.indexOf("en") === 0) return "en";
      return "zh";
    }
    return best;
  }

  // 当前语言优先，其余语言兜底的词表顺序
  function langOrder() {
    var cur = detectLang();
    return [cur].concat(LANGS.filter(function (x) { return x !== cur; }));
  }
  function wordsFor(table) {
    var out = [];
    langOrder().forEach(function (lang) { (table[lang] || []).forEach(function (w) { out.push(w); }); });
    return out;
  }

  // ---------- DOM 工具 ----------
  function visible(el) {
    if (!el || !el.isConnected) return false;
    var r = el.getBoundingClientRect();
    if (r.width <= 0 || r.height <= 0) return false;
    var st = window.getComputedStyle(el);
    return st.visibility !== "hidden" && st.display !== "none";
  }
  function elText(el) {
    return (el.getAttribute && (el.getAttribute("aria-label") || "")) || el.innerText || el.textContent || "";
  }
  function candidates(selector, root) {
    return Array.prototype.slice.call((root || document).querySelectorAll(selector)).filter(visible);
  }
  function depthOf(el){var d=0,n=el;while(n&&n.parentElement){d++;n=n.parentElement;}return d;}
  function smallestOf(els){
    if(!els.length)return null;
    var areas=els.map(function(el){var r=el.getBoundingClientRect();return Math.max(1,r.width*r.height);});
    var depths=els.map(depthOf);
    return els[S.pickSmallestIndex(areas,depths)];
  }
  // 按可见文字找元素：完全一致优先，且挑最内层/最小的那个。
  // 真机教训：父容器与子按钮文字相同，点父容器不会触发子元素的处理，之前一项都打不开。
  function findByText(texts, selector, root) {
    var els = candidates(selector || "button, [role='button'], a, span, div, label, li", root);
    var exact=[], partial=[];
    els.forEach(function(el){
      var t=elText(el).trim();
      if(!t||t.length>80)return;
      if(S.textMatches(t,texts)){exact.push(el);return;}
      var nt=S.normalize(t);
      for(var j=0;j<texts.length;j++){
        var nw=S.normalize(texts[j]);
        if(nw&&nt.indexOf(nw)>=0&&nt.length<=nw.length+24){partial.push(el);break;}
      }
    });
    return smallestOf(exact)||smallestOf(partial);
  }
  function bg(msg) {
    return new Promise(function (res, rej) {
      chrome.runtime.sendMessage(Object.assign({ type: "FB_INPUT" }, msg), function (r) {
        if (r && r.ok) return res();
        var e = new Error("调试输入不可用：" + ((r && r.error) || (chrome.runtime.lastError || {}).message || "未知") + "。请关掉该页的开发者工具后重试。");
        e.fatal = true; rej(e);
      });
    });
  }
  async function clickEl(el) {
    if (!el) return;
    await bg({ op: "attach" });
    var hit = function () {
      var r = el.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2;
      var t = document.elementFromPoint(x, y);
      return t && (el === t || el.contains(t)) ? { x: x, y: y } : null;
    };
    var p = hit();
    if (!p) { el.scrollIntoView({ block: "center" }); await sleep(400); p = hit(); }
    if (!p) {
      el.scrollIntoView({ block: "center" }); await sleep(400);
      p = hit();
      if (!p) { el.click(); return; }
    }
    await bg({ op: "click", x: p.x, y: p.y });
  }
  async function pressKey(el, key) { el.focus(); await bg({ op: "key", key: key }); }
  // 等待+重试：等几秒、滚动触发加载、最多 3 轮
  async function waitFor(fn, label, timeoutMs) {
    var deadline = Date.now() + (timeoutMs || 12000);
    var round = 0;
    while (Date.now() < deadline) {
      var v = fn();
      if (v) return v;
      round++;
      await sleep(700);
    }
    throw new Error("等待超时：" + label + "（等了约 " + Math.round((timeoutMs || 12000) / 1000) + " 秒仍没出现）");
  }
  function checkRestriction() {
    var text = (document.body && document.body.innerText || "").slice(0, 12000).toLowerCase();
    for (var i = 0; i < L.restrictionHints.length; i++) {
      var h = L.restrictionHints[i];
      if (text.indexOf(h.toLowerCase()) >= 0) {
        var err = new Error("Facebook 弹出限制/验证提示，已立即停下。提示关键词：" + h);
        err.fatal = true;
        throw err;
      }
    }
  }

  // ---------- 主页识别 ----------
  function pageBase() {
    // 优先从页面上已有的 directory_* 链接反推基址
    var links = document.querySelectorAll("a[href*='directory_']");
    for (var i = 0; i < links.length; i++) {
      var m = links[i].href.match(/^(https:\/\/www\.facebook\.com\/[^/?#]+\/)directory_/);
      if (m) return m[1];
    }
    var idMatch = location.search.match(/[?&]id=(\d+)/);
    if (location.pathname.indexOf("profile.php") >= 0 && idMatch) {
      return location.origin + "/profile.php?id=" + idMatch[1] + "&sk=";
    }
    var seg = location.pathname.split("/").filter(Boolean)[0];
    if (seg && seg !== "profile.php" && seg !== "settings" && seg !== "pages") {
      return location.origin + "/" + seg + "/";
    }
    return null;
  }
  function identify() {
    var base = pageBase();
    var name = "";
    var h1s = candidates("h1");
    for (var i = 0; i < h1s.length; i++) {
      var t = elText(h1s[i]).trim();
      if (t && !S.textMatches(t, L.fixedTexts)) { name = t; break; }
    }
    if (!name && document.title) {
      var title = document.title.split(/[|·\-–]/)[0].trim();
      if (title && !S.textMatches(title, L.fixedTexts)) name = title;
    }
    var bodyText = (document.body && document.body.innerText || "").slice(0, 12000);
    var switchInto = L.switchIntoPageHints.some(function (h) { return bodyText.indexOf(h) >= 0; }) &&
      /(公共主页|粉絲專頁|專頁控制面|Page)/.test(bodyText);
    var hasDirectory = !!document.querySelector("a[href*='directory_']") ||
      /directory_/.test(location.pathname);
    var isPageIdentity = hasDirectory || (!!base && !!name);
    var reason = "";
    if (!base) reason = "认不出这是哪个主页（网址里没有主页名），请先打开专业主页再试。";
    else if (!name) reason = "认不出主页名称，请先打开专业主页的简介页再试。";
    else if (switchInto && !hasDirectory && !base) reason = "当前看起来是个人账号身份，请先切换为专业主页身份再开始。";
    var avatar = "";
    var imgs = candidates("image, img");
    for (var ai = 0; ai < imgs.length; ai++) {
      var src = imgs[ai].getAttribute("xlink:href") || imgs[ai].getAttribute("href") || imgs[ai].src || "";
      var alt = imgs[ai].getAttribute("alt") || imgs[ai].getAttribute("aria-label") || "";
      if (src && name && alt.indexOf(name) >= 0) { avatar = src; break; }
    }
    if (!avatar) {
      var pic = document.querySelector("svg image, img[src*='scontent']");
      if (pic) avatar = pic.getAttribute("xlink:href") || pic.getAttribute("href") || pic.src || "";
    }
    return {
      name: name, url: base || location.href, base: base, avatar: avatar,
      isPageIdentity: isPageIdentity && !!base && !!name,
      lang: detectLang(), reason: reason
    };
  }

  // ---------- 输入（React） ----------
  function setNativeValue(el, value) {
    var proto = el.tagName === "TEXTAREA" ? window.HTMLTextAreaElement.prototype : window.HTMLInputElement.prototype;
    var desc = Object.getOwnPropertyDescriptor(proto, "value");
    if (desc && desc.set) desc.set.call(el, value); else el.value = value;
  }
  function fireInput(el) {
    el.dispatchEvent(new Event("input", { bubbles: true }));
    el.dispatchEvent(new Event("change", { bubbles: true }));
  }
  function valueOf(el) {
    return el.value != null ? el.value : (el.innerText || el.textContent || "").trim();
  }
  async function typeInto(el, value) {
    await clickEl(el);
    el.focus(); await sleep(150);
    if (document.activeElement === el) {
      if (el.select) el.select();
      else document.execCommand("selectAll", false, null);
      await bg({ op: "key", key: "Backspace" });
    }
    if (window.getSelection) window.getSelection().removeAllRanges();
    if (value) await bg({ op: "text", text: value });
    await sleep(400);
    var got = valueOf(el);
    return el.value == null && got.replace(/\n+/g, "\n") === value.replace(/\n+/g, "\n") ? value : got;
  }

  // ---------- 编辑区 ----------
  function saveButton() {
    var btn = findByText(wordsFor(L.save), "button, [role='button']");
    return btn;
  }
  function cancelButton() {
    return findByText(wordsFor(L.cancel), "button, [role='button']");
  }
  function editorRoot() {
    var btn = saveButton() || cancelButton();
    if (!btn) {
      var dlg = candidates("[role='dialog']")[0];
      return dlg || document.body;
    }
    var node = btn;
    for (var i = 0; i < 12 && node.parentElement; i++) {
      node = node.parentElement;
      if (node.querySelector("input, textarea, select, [role='textbox'], [role='combobox'], [role='radio'], [role='checkbox'], [contenteditable='true']")) return node;
    }
    return btn.parentElement;
  }
  function editorInputs(root) {
    return candidates("input:not([type='hidden']):not([type='checkbox']):not([type='radio']), textarea, [contenteditable='true'], [role='textbox'], [role='combobox']", root || editorRoot() || document)
      .filter(function (el, i, arr) { return arr.indexOf(el) === i; });
  }
  function chipTexts(root) {
    // 只认带删除/移除按钮的已选标签，不把说明/建议文字当已选值
    var els = candidates("span, div, li", root || editorRoot() || document);
    var out = [];
    els.forEach(function (el) {
      var rm = el.querySelector && el.querySelector("button, [role='button']");
      if (!rm) return;
      var lab = (rm.getAttribute && rm.getAttribute("aria-label")) || "";
      if (!/删除|移除|Remove|Delete|清除|移除標籤/i.test(lab)) return;
      var t = (el.innerText || el.textContent || "").trim().split("\n")[0].trim();
      if (t && t.length <= 60 && out.indexOf(t) < 0) out.push(t);
    });
    return out;
  }
  function editorOpen() {
    if (saveButton() || cancelButton()) return true;
    // 兜底：弹窗/展开区里出现了输入框或编辑标题，也算打开
    var dlg = candidates("[role='dialog']")[0];
    if (dlg && dlg.querySelector("input, textarea, select")) return true;
    return false;
  }
  async function waitEditorOpen(ms) {
    var deadline = Date.now() + ms;
    while (Date.now() < deadline) {
      if (editorOpen()) return true;
      await sleep(400);
    }
    return editorOpen();
  }
  function pencilNear(row) {
    var node = row;
    for (var up = 0; up < 6 && node; up++) {
      var found = candidates("[aria-label], [role='button'], button", node).filter(function (el) {
        var lab = el.getAttribute("aria-label") || "";
        return lab && wordsFor(L.edit).some(function (w) { return lab.indexOf(w) >= 0; });
      })[0];
      if (found) return found;
      node = node.parentElement;
    }
    return null;
  }
  // 真机检查确认的结构：region(aria-label=项名) 里 h3 标题 + 整行 role=button 入口。
  // 入口文字是占位提示（如个性签名的入口叫“关于你”），按标题找会点到 h3 打不开。
  function findRegion(item) {
    var names = wordsFor((L.regions || {})[item.id] || {});
    if (!names.length) return null;
    var byLabel = candidates("[aria-label]").filter(function (el) {
      return S.textMatches((el.getAttribute("aria-label") || "").trim(), names);
    });
    // 取包含 role=button 入口的最小那个
    var withBtn = byLabel.filter(function (el) { return el.querySelector("[role='button']"); });
    if (withBtn.length) return smallestOf(withBtn);
    var heads = candidates("h2, h3, h4").filter(function (el) {
      return S.textMatches(elText(el).trim(), names);
    });
    for (var i = 0; i < heads.length; i++) {
      var node = heads[i].parentElement;
      for (var up = 0; up < 8 && node; up++) {
        if (node.querySelector("[role='button']")) return node;
        node = node.parentElement;
      }
    }
    return null;
  }
  function regionEntry(item) {
    var region = findRegion(item);
    if (!region) return null;
    var saveWords = wordsFor(L.save).concat(wordsFor(L.cancel));
    var btns = candidates("[role='button'], button", region).filter(function (el) {
      var t = elText(el).trim();
      return !S.textMatches(t, saveWords) && t.length <= 80;
    });
    // 已有值时行尾是齿轮(分享对象)+铅笔(编辑)，绝不能点齿轮
    var labelOf = function (el) {
      return ((el.getAttribute && (el.getAttribute("aria-label") || el.getAttribute("title"))) || "") + " " + elText(el);
    };
    var bad = /设置|分享对象|隐私|Settings|Privacy|audience|設定|分享對象|私隱/i;
    var edit = /编辑|編輯|Edit/i;
    btns = btns.filter(function (el) { return !bad.test(labelOf(el)); });
    var pencil = btns.filter(function (el) { return edit.test(labelOf(el)); })[0];
    if (pencil) return pencil;
    if (btns.length === 1) return btns[0];
    var iconOnly = btns.filter(function (el) { return !elText(el).trim(); });
    if (iconOnly.length >= 2) return "AMBIGUOUS";
    return btns.length ? btns[0] : null;
  }
  async function openEditor(item) {
    if (editorOpen()) {
      await closeEditorWithoutSave();
      await sleep(jitter(500));
      if (editorOpen()) throw new Error("上一项的编辑区还开着且关不掉，已停下，请手动取消后继续。");
    }
    var entry = regionEntry(item);
    // 区域可能在页面下方未渲染：逐步滚动寻找（只滚动不乱点）
    for (var sc = 0; sc < 20 && !entry; sc++) {
      window.scrollBy(0, Math.round(window.innerHeight * 0.8));
      await sleep(600);
      entry = regionEntry(item);
    }
    if (!entry) {
      window.scrollTo(0, 0);
      entry = await waitFor(function () { return regionEntry(item); },
        "找不到「" + item.name + "」入口行", 8000);
    }
    if (entry === "AMBIGUOUS") {
      throw new Error("「" + item.name + "」行尾有两个无文字图标按钮，分不清齿轮和铅笔，已停下不乱点。请导出诊断发给助理。");
    }
    await clickEl(entry);
    if (await waitEditorOpen(8000)) { await sleep(jitter(400)); return editorRoot(); }
    checkRestriction();
    throw new Error("「" + item.name + "」编辑区打不开：点入口后没出现保存/取消按钮。当前页面 " +
      location.pathname + "，识别语言 " + detectLang() + "。请导出诊断发给助理。");
  }
  async function closeEditorWithoutSave() {
    var btn = cancelButton();
    if (btn) { await clickEl(btn); await sleep(jitter(600)); }
  }
  async function saveEditor(item, value) {
    if (document.activeElement && document.activeElement.blur) document.activeElement.blur();
    var sb0 = saveButton();
    if (sb0) sb0.scrollIntoView({ block: "end" });
    else window.scrollBy(0, Math.round(window.innerHeight * 0.6));
    await sleep(600);
    var btn;
    try {
      btn = await waitFor(function () {
        var b = saveButton();
        return b && !b.disabled && b.getAttribute("aria-disabled") !== "true" ? b : null;
      }, "「" + item.name + "」保存按钮可点", 10000);
    } catch (e) {
      var probeParts = String(value || "").split("：").pop().split(",").map(function (x) { return S.normalize(x); }).filter(Boolean);
      var already = probeParts.length && editorInputs(editorRoot()).some(function (el) {
        return el.value && probeParts.some(function (p) { return S.normalize(el.value).indexOf(p) >= 0; });
      });
      if (already) { await closeEditorWithoutSave(); return "already"; }
      throw e;
    }
    var runNow = await getRun();
    if (runNow && runNow.status !== "running") throw new Error("已停止，未点保存。");
    await clickEl(btn);
    await sleep(1200);
    var postPopup = findByText(["想创建一篇帖子", "想建立貼文", "Create a post"], "div, span", document.body);
    if (postPopup) {
      var closeBtn = candidates("[role='button'], button", document.body).filter(function (el) {
        return /关闭|關閉|Close|不用|稍后|稍後|Not now/i.test((el.getAttribute("aria-label") || "") + elText(el));
      })[0];
      if (closeBtn) { await clickEl(closeBtn); await sleep(600); }
    }
    var deadline = Date.now() + 20000;
    while (Date.now() < deadline) {
      checkRestriction();
      if (!editorOpen()) return true;
      await sleep(700);
    }
    throw new Error("点了保存但编辑区一直没关闭（等了 20 秒），未确认存上。");
  }
  // 搜索点选：输入→等建议→完全一致才点→核对标签出现
  async function searchSelect(item, searchTerm, expectTexts, inputHintTexts) {
    var root = editorRoot();
    var inputs = editorInputs(root).filter(function (el) { return !isDateBox(el); });
    var input = null;
    if (inputHintTexts && inputHintTexts.length) {
      input = inputs.filter(function (el) {
        var ph = (el.placeholder || "") + " " + (el.getAttribute("aria-label") || "");
        return inputHintTexts.some(function (w) { return ph.indexOf(w) >= 0; });
      })[0];
    }
    if (!input) input = inputs[inputs.length - 1];
    if (!input) throw new Error("「" + item.name + "」找不到搜索输入框。");
    await clickEl(input);
    await sleep(jitter(400));
    await typeInto(input, searchTerm, true);
    var options = await waitFor(function () {
      var opts = candidates("[role='option'], [role='listbox'] [role='button'], ul[role='listbox'] li");
      if (!opts.length) {
        // 兜底：下拉层里可点的行（不在编辑区原有行里）
        opts = candidates("[role='button']").filter(function (el) {
          var t = elText(el).trim();
          return t && t.length <= 80 && expectTexts.some(function (x) { return S.normalize(t).indexOf(S.normalize(x)) >= 0; });
        });
      }
      return opts.length ? opts : null;
    }, "「" + item.name + "」搜索建议出现", 10000);
    await sleep(jitter(500));
    options = candidates("[role='option'], [role='listbox'] [role='button'], ul[role='listbox'] li");
    if (!options.length) options = candidates("[role='button']");
    var texts = options.map(function (el) { return elText(el).trim().split("\n")[0]; });
    var idx = texts.findIndex(function (t) { return samePlace(t, expectTexts.concat(["纽约州纽约"].filter(function () { return expectTexts.indexOf("纽约") >= 0; }))); });
    if (idx < 0) {
      throw new Error("「" + item.name + "」搜索「" + searchTerm + "」没有完全一致的建议（看到：" +
        texts.slice(0, 5).join("、") + "），已停下不乱选，请手动确认。");
    }
    var chosenText = texts[idx];
    // 点建议行本身（option/button 祖先），点完核对：保存按钮变可点、编辑区出现所选文字、或输入框被清空
    var chipsBeforePick = chipTexts(editorRoot());
    async function verifyPicked() {
      await sleep(jitter(900));
      var listOpen = candidates("[role='listbox'] [role='option'], [role='option']").length > 0;
      var chipsNow = chipTexts(editorRoot());
      var added = chipsNow.filter(function (t) { return chipsBeforePick.indexOf(t) < 0; });
      var hit = added.some(function (t) {
        return expectTexts.some(function (x) { return S.normalize(t).indexOf(S.normalize(x)) >= 0 || S.normalize(x).indexOf(S.normalize(t)) >= 0; });
      });
      if (hit && !listOpen) return true;
      // 无标签结构时：输入框值变成所选建议且列表关闭，才算选中
      if (!listOpen && valueOf(input) && S.normalize(valueOf(input)) === S.normalize(chosenText)) return true;
      return false;
    }
    var target = options[idx].closest("[role='option'], [role='button'], li") || options[idx];
    await clickEl(target);
    if (!(await verifyPicked())) {
      // 点击没生效时用键盘选：先下箭头高亮建议，再回车（不能只回车，会把框清空）
      input.focus();
      await sleep(300);
      for (var kd = 0; kd <= idx; kd++) { await pressKey(input, "ArrowDown"); await sleep(250); }
      await pressKey(input, "Enter");
      if (!(await verifyPicked())) {
        await clickEl(options[idx]); // 最后再点内层文字一次
        if (!(await verifyPicked())) {
          throw new Error("「" + item.name + "」点选建议「" + chosenText + "」后保存按钮仍不可点，未确认填入。");
        }
      }
    }
    return chosenText;
  }

  function placeKey(t) {
    return S.normalize(t).replace(/^(美国|united states)|(美国|united states)$/g, "").replace(/[\s,，]/g, "");
  }
  function samePlace(t, list) {
    var k = placeKey(t) || S.normalize(t);
    return list.some(function (x) { return k === (placeKey(x) || S.normalize(x)) || S.normalize(t) === S.normalize(x); });
  }
  function isDateBox(el) {
    var ids = (el.getAttribute("aria-labelledby") || "").split(" ").map(function (i) { var n = document.getElementById(i); return n ? n.textContent : ""; });
    var lab = el.closest("label");
    return el.type === "date" || /日期|Date/i.test([el.getAttribute("aria-label"), el.placeholder, ids.join(" "), lab && lab.textContent].join(" "));
  }

  async function fillTravelDate(preset) {
    var d = preset ? new Date(preset + "T12:00:00") : new Date();
    if (!preset) d.setFullYear(d.getFullYear() - 1);
    if (isNaN(d)) d = new Date();
    var root = editorRoot() || document;
    var boxes = editorInputs(root).filter(isDateBox);
    var box = boxes.filter(function (b) { return !String(valueOf(b) || "").trim(); })[0] || boxes[0];
    if (!box) return; // 没日期框就不填，地点照常保存
    var lang = detectLang();
    var text = lang === "en"
      ? d.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })
      : d.getFullYear() + "年" + (d.getMonth() + 1) + "月" + d.getDate() + "日";
    await typeInto(box, text);
    await pressKey(box, "Enter");
    await sleep(500);
  }

  function searchPlan(value) {
    var entry = L.searchTerms[value];
    var lang = detectLang();
    if (entry) {
      return { term: entry[lang] || entry.zh || value, expect: entry.expect.concat([value]) };
    }
    return { term: value, expect: [value] };
  }

  function mask(s) { return String(s).replace(/[^\s@]+@[^\s@]+/g, "<邮箱>").replace(/\+?\d[\d\s-]{6,}\d/g, "<号码>"); }
  function tree(el, d) {
    if (!el || d > 20) return null;
    var n = { tag: el.tagName.toLowerCase() };
    ["role", "aria-label", "aria-checked", "aria-disabled", "aria-haspopup", "placeholder", "type"].forEach(function (a) {
      if (el.hasAttribute(a)) n[a] = mask(el.getAttribute(a));
    });
    var text = Array.prototype.filter.call(el.childNodes, function (x) { return x.nodeType === 3; }).map(function (x) { return x.textContent.trim(); }).join(" ").trim();
    if (text) n.text = mask(text.slice(0, 60));
    var kids = Array.prototype.map.call(el.children, function (x) { return tree(x, d + 1); }).filter(Boolean);
    if (kids.length) n.kids = kids;
    if (Object.keys(n).length === 1) return null;
    return Object.keys(n).length === 2 && kids.length === 1 ? kids[0] : n;
  }
  async function keepDiag(item, e) {
    var all = (await storageGet(["fbPrefillFails"])).fbPrefillFails || {};
    var head = candidates("h2,h3,h4,[role='heading']").filter(function (h) { return S.textMatches(elText(h).trim(), wordsFor(L.regions[item.id] || {})); })[0];
    var region = findRegion(item) || (head && head.parentElement && head.parentElement.parentElement);
    all[item.id] = { reason: String((e && e.message) || e), path: location.pathname, lang: detectLang(), headingFound: !!head,
      region: tree(region, 0), editor: editorOpen() ? tree(editorRoot(), 0) : null, dialogs: candidates("[role='dialog']").map(function (x) { return tree(x, 0); }) };
    await storageSet({ fbPrefillFails: all });
  }
  function hasValue(region) {
    return !!region && candidates("[role='button'],button", region).some(function (b) {
      return /^(编辑|編輯|Edit)$/i.test((b.getAttribute("aria-label") || "").trim());
    });
  }

  // ---------- 单项执行 ----------
  async function runItem(item, run) {
    var values = run.settings.values;
    var value = String(values[item.id] || "").trim();
    var overwrite = run.settings.overwrite === "cover";

    if (item.disabled) return { status: "skipped", reason: "探测确认做不了：" + item.hint, old: "", next: value };
    if (item.id === "media" && (!value || !String(values.mediaLink || "").trim())) {
      return { status: "skipped", reason: "宣传素材标题和链接两个都必填，链接为空已跳过", old: "", next: value };
    }
    if (item.id === "travel") {
      value = ["travel", "travel2", "travel3", "travel4"].map(function (f) { return String(values[f] || "").trim(); }).filter(Boolean).join("、");
    }
    if (item.id !== "diversity" && !value) {
      return { status: "skipped", reason: "预设为空，自动跳过", old: "", next: "" };
    }
    if (item.id === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      return { status: "failed", reason: "邮箱格式看起来不对：" + value, old: "", next: value };
    }
    if (item.id === "links" && !/^https?:\/\/|^www\.|^[^\s]+\.[^\s]+$/.test(value)) {
      return { status: "failed", reason: "链接格式看起来不对：" + value, old: "", next: value };
    }

    // 营业时间：先看是不是被地址挡住
    if (item.id === "hours" && !(values.address || "").trim()) {
      return { status: "skipped", reason: "没填营业地址，营业时间填不了，先在地址项填地址", next: value };
    }
    if (item.id === "hours") {
      var bodyText = document.body.innerText || "";
      var blocked = L.hoursBlockedHints.filter(function (h) { return bodyText.indexOf(h) >= 0; })[0];
      if (blocked) {
        var line = bodyText.split("\n").filter(function (x) { return x.indexOf(blocked) >= 0; })[0] || blocked;
        return { status: "failed", reason: "营业时间还不能编辑，页面原文：" + line.trim(), old: "", next: value };
      }
    }

    if (!overwrite && item.id !== "travel" && hasValue(findRegion(item))) return { status: "skipped", reason: "已有内容", old: "", next: value };
    var root;
    try { root = await openEditor(item); }
    catch (e) {
      if (item.kind === "messenger") return { status: "skipped", reason: "页面没有 Messenger 入口，已跳过", old: "", next: value };
      await keepDiag(item, e); await closeEditorWithoutSave(); throw e;
    }
    checkRestriction();
    var inputsBefore = editorInputs(root);
    var oldValue = inputsBefore.map(function (el) { return valueOf(el); }).filter(Boolean).join("、");
    var chipsBefore = chipTexts(root);

    try {
      if (item.kind === "messenger") {
        var mInput = inputsBefore[inputsBefore.length - 1];
        if (!mInput) { await closeEditorWithoutSave(); return { status: "skipped", reason: "页面没有可填字段，已跳过", old: oldValue, next: value }; }
        await typeInto(mInput, value, true);
      } else if (item.kind === "text" || item.kind === "phone") {
        var input = inputsBefore[inputsBefore.length - 1] ||
          candidates("input[type='text'], input[type='email'], input:not([type]), [role='textbox']").pop();
        if (!input) throw new Error("找不到输入框。");
        if (oldValue && S.normalize(oldValue) === S.normalize(value)) {
          await closeEditorWithoutSave();
          return { status: "skipped", reason: "已是目标值", old: oldValue, next: value };
        }
        if (oldValue && !overwrite) {
          await closeEditorWithoutSave();
          return { status: "skipped", reason: "已有内容，只补空模式跳过", old: oldValue, next: value };
        }
        var got = await typeInto(input, value, true);
        if (S.normalize(got) !== S.normalize(value)) throw new Error("填入后回读不一致：框里是「" + got + "」。");
      } else if (item.id === "travel") {
        var entries = [["travel", "travelDate"], ["travel2", "travelDate2"], ["travel3", "travelDate3"], ["travel4", "travelDate4"]]
          .map(function (p) { return { place: String(values[p[0]] || "").trim(), date: values[p[1]] }; })
          .filter(function (e) { return e.place; }).slice(0, 4);
        var addedTravel = [];
        for (var ei = 0; ei < entries.length; ei++) {
          var planT = searchPlan(entries[ei].place);
          var placeInputs = editorInputs(editorRoot()).filter(function (el) { return !isDateBox(el); });
          var present = placeInputs.map(function (el) { return String(valueOf(el) || "").trim(); }).filter(Boolean)
            .concat(chipTexts(editorRoot()));
          if (present.some(function (t) { return samePlace(t, planT.expect); })) continue;
          var emptyBox = placeInputs.filter(function (el) { return !String(valueOf(el) || "").trim(); })[0];
          if (!emptyBox) {
            var addBtn = findByText(wordsFor(L.addTravelPlace), "button, [role='button']");
            if (!addBtn) throw new Error("旅行地点没有空行，也找不到「添加你去过的地方」按钮，已停下。");
            var beforeCount = placeInputs.length;
            await clickEl(addBtn);
            await waitFor(function () {
              return editorInputs(editorRoot()).filter(function (el) { return !isDateBox(el); }).length > beforeCount;
            }, "旅行新行出现", 6000);
            await sleep(jitter(500));
          }
          addedTravel.push(await searchSelect(item, planT.term, planT.expect));
          await fillTravelDate(entries[ei].date);
        }
        if (!addedTravel.length) {
          await closeEditorWithoutSave();
          return { status: "skipped", reason: "已是目标值", old: oldValue, next: value };
        }
      } else if (item.kind === "search") {
        var targets = S.splitValues(value);
        var added = [];
        for (var ti = 0; ti < targets.length; ti++) {
          var plan = searchPlan(targets[ti]);
          var already = chipsBefore.some(function (t) { return samePlace(t, plan.expect.concat(plan.expect.indexOf("纽约") >= 0 ? ["纽约州纽约"] : [])); });
          if (already) continue;
          if (item.single && chipsBefore.length && !overwrite) {
            await closeEditorWithoutSave();
            return { status: "skipped", reason: "已有内容，只补空模式跳过", old: chipsBefore.join("、"), next: value };
          }
          added.push(await searchSelect(item, plan.term, plan.expect));
          chipsBefore = chipTexts(editorRoot());
        }
        if (!added.length) {
          await closeEditorWithoutSave();
          return { status: "skipped", reason: "已是目标值", old: chipsBefore.join("、"), next: value };
        }
        oldValue = oldValue || "";
      } else if (item.kind === "category") {
        var currentCount = Math.min(3, chipsBefore.filter(function (t) { return t.length <= 40; }).length);
        // 以页面上“n/3”计数为准（读得到的话）
        var countMatch = (document.body.innerText || "").match(/(\d)\s*\/\s*3/);
        if (countMatch) currentCount = parseInt(countMatch[1], 10);
        var wanted = S.splitValues(value);
        var addedCats = [];
        for (var ci = 0; ci < wanted.length && currentCount < 3; ci++) {
          var cplan = searchPlan(wanted[ci]);
          if (chipsBefore.some(function (t) { return S.textMatches(t, cplan.expect); })) continue;
          addedCats.push(await searchSelect(item, cplan.term, cplan.expect));
          currentCount++;
          chipsBefore = chipTexts(editorRoot());
        }
        if (!addedCats.length) {
          await closeEditorWithoutSave();
          return { status: "skipped", reason: currentCount >= 3 ? "类别已满3个，已有主要类型不改" : "已是目标值", old: chipsBefore.join("、"), next: value };
        }
      } else if (item.kind === "price") {
        var root = editorRoot();
        var rows = Array.prototype.slice.call(root.querySelectorAll('[role="radio"], input[type="radio"]')).map(function (radio) {
          var row = radio;
          while (row.parentElement && row !== root &&
                 row.parentElement.querySelectorAll('[role="radio"], input[type="radio"]').length === 1) {
            row = row.parentElement;
          }
          return { radio: radio, row: row, text: (row.textContent || "").trim() };
        });
        var seen = rows.map(function (r) { return r.text.slice(0, 20); });
        var picked = null;
        if (/免费|Free/i.test(value)) picked = rows.filter(function (r) { return /免费|Free/i.test(r.text); })[0];
        else if (/不适用|Not applicable/i.test(value)) picked = rows.filter(function (r) { return /不适用|Not applicable/i.test(r.text); })[0];
        else {
          var want = "$".repeat(Math.min(4, Math.max(1, (value.match(/\$/g) || []).length)));
          picked = rows.filter(function (r) { return ((r.text.match(/^\$+/) || [""])[0]) === want; })[0];
        }
        if (!picked) throw new Error("找不到价格选项「" + value + "」（页面上看到：" + seen.join(" / ") + "）");
        var isChecked = function () {
          return picked.radio.checked === true || picked.radio.getAttribute("aria-checked") === "true";
        };
        if (isChecked()) { await closeEditorWithoutSave(); return { status: "skipped", reason: "已是目标值", old: value, next: value }; }
        if (!isChecked()) { await clickEl(picked.row); await sleep(jitter(700)); }
        if (!isChecked()) { await clickEl(picked.radio); await sleep(jitter(700)); }
        if (!isChecked()) throw new Error("价格选项「" + value + "」点了没选中（页面上看到：" + seen.join(" / ") + "），已停下。");
      } else if (item.kind === "address") {
        var parsed = S.parseAddress(value);
        if ((values.addressCity || "").trim()) parsed.cityTerm = values.addressCity.trim();
        if ((values.addressZip || "").trim()) parsed.zip = values.addressZip.trim();
        if (!parsed || !parsed.cityTerm) throw new Error("地址预设里认不出城市（如 New City, NY），已停下：" + value);
        var addrInputs = editorInputs(editorRoot());
        if (addrInputs[0] && parsed.street) await typeInto(addrInputs[0], parsed.street, true);
        var cityOnly = parsed.cityTerm.split(",")[0].trim();
        var statePart = (parsed.cityTerm.split(",")[1] || "").trim();
        var stateNames = { NY: ["纽约州", "紐約州", "New York"], CA: ["加利福尼亚州", "California"], TX: ["德克萨斯州", "Texas"] }[statePart] || [statePart];
        var expects = stateNames.map(function (sn) { return cityOnly + ", " + sn; }).concat([parsed.cityTerm, cityOnly]);
        expects = ["纽约, 纽约州 美国", "纽约, 纽约州", "New York City, 纽约州 美国"].concat(expects);
        await searchSelect(item, cityOnly, expects, wordsFor(L.addressCity));
        if (parsed.zip) {
          var zipInputs = editorInputs(editorRoot());
          var zipInput = zipInputs.filter(function (el) {
            var ph = (el.placeholder || "") + (el.getAttribute("aria-label") || "");
            return wordsFor(L.addressZip).some(function (w) { return ph.indexOf(w) >= 0; });
          })[0] || zipInputs[2];
          if (zipInput) await typeInto(zipInput, parsed.zip, true);
        }
        if ((values.addressDistrict || "").trim()) {
          var distInputs = editorInputs(editorRoot());
          var distInput = distInputs.filter(function (el) {
            var ph = (el.placeholder || "") + (el.getAttribute("aria-label") || "");
            return /片区|地區|District|Neighborhood/i.test(ph);
          })[0] || distInputs[3];
          if (distInput) await typeInto(distInput, values.addressDistrict.trim(), true);
        }
      } else if (item.kind === "hours") {
        if (/指定时间/.test(value)) {
          await closeEditorWithoutSave();
          return { status: "skipped", reason: "指定时间营业暂未支持填具体时间，已跳过", old: "", next: value };
        }
        var hourWords = /24|始终|全天/.test(value) ? wordsFor(L.hoursAlwaysOpen) : [value];
        var always = findByText(hourWords, "label, [role='radio'], [role='button'], div, span", editorRoot());
        if (!always) {
          var hourIdx = /未知/.test(value) ? 0 : /24|始终|全天/.test(value) ? 1 : /永久/.test(value) ? 2 : /暂时|暫時/.test(value) ? 3 : -1;
          var radios = candidates("[role='radio'], input[type='radio']", editorRoot());
          if (hourIdx >= 0 && radios[hourIdx]) always = radios[hourIdx];
        }
        if (!always) throw new Error("营业时间编辑器里找不到「" + value + "」选项，已停下。");
        await clickEl(always.closest("label") || always);
        await sleep(jitter(600));
        var hourRadios = candidates("[role='radio'], input[type='radio']", editorRoot());
        var targetRadio = hourRadios[1];
        var radioOn = function () {
          return targetRadio && (targetRadio.checked === true || targetRadio.getAttribute("aria-checked") === "true");
        };
        if (targetRadio && !radioOn()) { await clickEl(targetRadio); await sleep(jitter(600)); }
        if (targetRadio && !radioOn()) { targetRadio.click(); await sleep(jitter(600)); }
        await sleep(jitter(500));
      } else if (item.kind === "diversity") {
        var parsedDiv = S.parseDiversityPreset(value);
        if (parsedDiv.mode === "skip") {
          await closeEditorWithoutSave();
          return { status: "skipped", reason: "预设为空，自动跳过", old: "", next: "" };
        }
        var pickedNames = [];
        for (var di = 0; di < parsedDiv.picks.length; di++) {
          var canonical = parsedDiv.picks[di];
          var variants = L.diversityOptions[canonical] || [canonical];
          function findDiversityOption() {
          var byText = findByText(variants, "label, [role='checkbox'], div, span", editorRoot());
          if (byText) return byText;
          return candidates("[role='checkbox'], [aria-label]", editorRoot()).filter(function (el) {
            var lab = (el.getAttribute("aria-label") || "").trim();
            return lab && variants.some(function (v) { return lab.indexOf(v) >= 0; });
          })[0] || null;
        }
        var label = findDiversityOption();
        for (var mi = 0; mi < 3 && !label; mi++) {
          var more = findByText(wordsFor(L.showMore), "[role='button'], button", editorRoot());
          if (!more) break;
          await clickEl(more); await sleep(jitter(800));
          label = findDiversityOption();
        }
          if (!label) throw new Error("找不到多元化勾选项：" + canonical);
          var box = (label.querySelector && label.querySelector("input[type='checkbox'], [role='checkbox']")) ||
            (label.getAttribute && label.getAttribute("role") === "checkbox" ? label : null);
          var isOn = function () {
            if (box) return box.checked === true || box.getAttribute("aria-checked") === "true";
            var b = saveButton();
            return !!(b && !b.disabled && b.getAttribute("aria-disabled") !== "true");
          };
          if (!isOn()) { await clickEl(label); await sleep(jitter(600)); }
          if (!isOn()) {
            var divOrder = ["亚裔商家", "黑人商家", "拉丁裔商家", "LGBTQ+ 商家", "原住民商家", "太平洋岛民商家", "退伍军人商家", "女性商家"];
            var boxes = candidates("[role='checkbox'], input[type='checkbox']", editorRoot());
            var bi = divOrder.indexOf(canonical);
            if (bi >= 0 && boxes[bi]) { await clickEl(boxes[bi]); await sleep(jitter(600)); }
          }
          if (!isOn()) throw new Error("多元化「" + canonical + "」点了没勾上，已停下。");
          pickedNames.push(canonical);
        }
        value = pickedNames.join("、") +
          (parsedDiv.mode === "random" ? "（本次随机抽中）" : "");
      } else if (item.kind === "social") {
        var platform = values.socialPlatform || "Instagram";
        // 平台是按钮下拉（默认 Instagram），不是 select：先看当前平台，不是目标就点开选
        function platformButton() {
          var names = L.socialPlatforms.map(S.normalize);
          return candidates("[role='combobox'],[aria-haspopup],[role='button'],button", findRegion(item) || editorRoot()).filter(function (el) {
            return [el.innerText, el.getAttribute("aria-label")].some(function (t) {
              var n = S.normalize(t || "");
              return names.some(function (p) { return n === p || (p.length > 1 && n.indexOf(p) >= 0); });
            });
          })[0] || null;
        }
        var pBtn = platformButton();
        if (!pBtn) throw new Error("找不到社交媒体平台按钮。");
        if (platform !== "Instagram" && S.normalize(elText(pBtn).trim()).indexOf(S.normalize(platform)) < 0) {
          await clickEl(pBtn);
          await sleep(jitter(800));
          var opt = await waitFor(function () {
            return candidates("[role='menuitem'], [role='option'], [role='button'], button").filter(function (el) {
              return S.normalize(elText(el).trim()) === S.normalize(platform) && el !== pBtn;
            })[0] || null;
          }, "社交媒体平台选项「" + platform + "」出现", 6000);
          await clickEl(opt);
          await sleep(jitter(800));
          pBtn = platformButton();
          if (!pBtn || S.normalize(elText(pBtn).trim()).indexOf(S.normalize(platform)) < 0) {
            throw new Error("社交媒体平台没切到「" + platform + "」（当前显示「" +
              (pBtn ? elText(pBtn).trim() : "未知") + "」），已停下不保存。");
          }
        }
        var socialInputs = editorInputs(editorRoot());
        if (!socialInputs.length) socialInputs = candidates("input[type='text'], input:not([type]), [role='textbox']");
        var accountInput = socialInputs.filter(function (el) {
          return /账号|帳號|Account|username/i.test((el.placeholder || "") + (el.getAttribute("aria-label") || ""));
        })[0] || socialInputs[0];
        if (!accountInput) throw new Error("找不到社交媒体账号输入框。");
        await clickEl(accountInput);
        accountInput.focus();
        await sleep(300);
        await typeInto(accountInput, String(value).trim(), true);
        if (!valueOf(accountInput)) {
          for (var si = 0; si < socialInputs.length && !valueOf(accountInput); si++) {
            if (socialInputs[si] === accountInput) continue;
            await typeInto(socialInputs[si], String(value).trim(), true);
            if (valueOf(socialInputs[si])) accountInput = socialInputs[si];
          }
        }
        if (!valueOf(accountInput)) {
          accountInput.focus();
          setNativeValue(accountInput, String(value).trim());
          fireInput(accountInput);
          await sleep(400);
        }
        if (!valueOf(accountInput)) throw new Error("社交媒体账号框没填进去（光标没进框），已停下。");
        value = platform + "：" + value;
      } else if (item.kind === "toggle") {
        var wantOn = /^(开|開|on|true)$/i.test(String(value).trim());
        var sw = candidates("[role='switch'], input[type='checkbox']", editorRoot())[0] ||
          candidates("[role='switch'], input[type='checkbox']")[0];
        if (!sw) { await closeEditorWithoutSave(); return { status: "skipped", reason: "页面没有评分与点评开关，已跳过", old: "", next: value }; }
        var isOnNow = function () { return sw.checked === true || sw.getAttribute("aria-checked") === "true"; };
        if (isOnNow() === wantOn) { await closeEditorWithoutSave(); return { status: "skipped", reason: "已是目标值", old: value, next: value }; }
        await clickEl(sw.closest("label") || sw);
        await sleep(jitter(700));
        if (isOnNow() !== wantOn) throw new Error("评分与点评开关点了没变，已停下不保存。");
      } else if (item.kind === "media") {
        var mediaInputs = editorInputs(editorRoot());
        if (mediaInputs.length < 2) throw new Error("宣传素材应有标题+链接两个框，只找到 " + mediaInputs.length + " 个。");
        await typeInto(mediaInputs[0], value, true);
        // 填第二个框前重新定位（节点可能被替换）
        mediaInputs = editorInputs(editorRoot());
        await typeInto(mediaInputs[mediaInputs.length - 1], String(values.mediaLink).trim(), true);
        value = value + " / " + String(values.mediaLink).trim();
      }
    } catch (e) {
      try { await keepDiag(item, e); } catch (e2) {}
      if (!e.fatal) await closeEditorWithoutSave().catch(function () {});
      throw e;
    }

    if (run.dry) {
      var sb = saveButton();
      var ready = sb && !sb.disabled && sb.getAttribute("aria-disabled") !== "true";
      if (!ready) await keepDiag(item, "试跑：填完后保存按钮不可点");
      await closeEditorWithoutSave();
      return { status: ready ? "skipped" : "failed", reason: ready ? "试跑通过，未保存" : "试跑：填完后保存按钮不可点", old: oldValue, next: value };
    }
    try { var saveResult = await saveEditor(item, value);
      if (saveResult === "already") return { status: "skipped", reason: "已是目标值，保存按钮不可点属正常", old: oldValue, next: value }; }
    catch (e) { await keepDiag(item, e); await closeEditorWithoutSave(); throw e; }
    await sleep(jitter(900));
    var region = findRegion(item);
    var regionText = region ? (region.innerText || region.textContent || "") : "";
    var probe = String(value);
    if (item.kind === "social") probe = String(values.social).trim();
    else if (item.kind === "media") probe = String(values.media).trim();
    else if (item.kind === "search" || item.kind === "diversity") probe = S.splitValues(probe.replace(/（.*?）/g, ""))[0] || "";
    else if (item.kind === "address") probe = (S.parseAddress(probe) || {}).street || probe;
    else if (item.id === "links") probe = probe.replace(/^https?:\/\/(www\.)?|\/$/g, "");
    var checkOnce = function () {
      var r = findRegion(item);
      var rt = r ? (r.innerText || r.textContent || "") : "";
      var pageText = document.body ? (document.body.innerText || "") : "";
      var tail = (probe.match(/\d{6,}/) || [""])[0];
      if (item.kind === "price" && probe.indexOf("$") === 0) return (rt.match(/\$+/g) || []).indexOf(probe) >= 0;
      if (item.kind === "hours") return /24|始终|全天|Always/i.test(rt);
      if (S.normalize(rt).indexOf(S.normalize(probe)) >= 0) return true;
      if (tail && pageText.indexOf(tail) >= 0) return true;
      return S.normalize(pageText).indexOf(S.normalize(probe)) >= 0;
    };
    var verified = !!probe && checkOnce();
    if (!verified) { await sleep(1500); verified = !!probe && checkOnce(); }
    if (!verified) await keepDiag(item, "保存后回读没看到目标值");
    if (!verified) {
      return { status: "unconfirmed", reason: "已点保存，但回读本项没看到「" + probe + "」，未确认存上", old: oldValue, next: value };
    }
    return { status: "saved", reason: "", old: oldValue, next: value };
  }

  // ---------- 队列运行 ----------
  async function processQueue() {
    if (running) return;
    running = true;
    try {
      while (true) {
        var run = await getRun();
        if (!run || run.status !== "running") return;
        if (run.index >= run.queue.length) {
          run.status = "done"; run.currentId = null; run.finishedAt = Date.now();
          await setRun(run);
          return;
        }
        if (run.base && location.href.indexOf(run.base) !== 0) {
          run.status = "paused"; run.currentId = null; await setRun(run); return;
        }
        var itemId = run.queue[run.index];
        var item = S.itemById(itemId);
        run.currentId = itemId;
        run.results[itemId] = run.results[itemId] || { status: "running" };
        if (run.results[itemId].status === "saved") { run.index++; await setRun(run); continue; }
        await setRun(run);

        // 需要换到对应的 directory_* 页面时先导航，加载后自动续跑
        if (item.page && location.pathname.indexOf(item.page) < 0 && location.search.indexOf(item.page) < 0) {
          if (!run.base) throw new Error("认不出主页基址，无法打开编辑页。");
          location.href = run.base + item.page;
          return; // 页面跳转后 content script 重新加载并续跑
        }

        try {
          checkRestriction();
          var result = await runItem(item, run);
          run = await getRun();
          if (!run || run.status !== "running") return;
          run.results[itemId] = result;
          run.index++;
          run.currentId = null;
          await setRun(run);
        } catch (e) {
          run = await getRun();
          if (!run) return;
          run.results[itemId] = { status: "failed", reason: String(e && e.message || e), old: "", next: String(run.settings.values[itemId] || "") };
          run.currentId = null;
          if (e.fatal || run.settings.failMode !== "skip") {
            run.status = "paused";
            await setRun(run);
            return;
          }
          run.index++;
          await setRun(run);
          await sleep(jitter(800));
        }
      }
    } finally {
      running = false;
      var last = await getRun();
      if (!last || last.status !== "running") await bg({ op: "detach" }).catch(function () {});
    }
  }

  // 页面结构诊断：只收集控件文字/属性，不收集输入框里的值和私信内容
  function diagnose() {
    function brief(el) {
      var r = el.getBoundingClientRect();
      return {
        tag: el.tagName.toLowerCase(),
        role: el.getAttribute("role") || "",
        ariaLabel: (el.getAttribute("aria-label") || "").slice(0, 80),
        placeholder: (el.placeholder || "").slice(0, 80),
        type: el.getAttribute("type") || "",
        text: elText(el).trim().replace(/\s+/g, " ").slice(0, 80),
        href: el.href ? el.href.replace(location.origin, "") : "",
        w: Math.round(r.width), h: Math.round(r.height)
      };
    }
    return {
      url: location.href, title: document.title, lang: detectLang(),
      htmlLang: document.documentElement.lang || "",
      identity: identify(),
      directoryLinks: candidates("a[href*='directory_']").map(brief),
      buttons: candidates("button, [role='button']").slice(0, 200).map(brief),
      inputs: candidates("input, textarea, select").slice(0, 80).map(brief),
      headings: candidates("h1, h2, h3").slice(0, 40).map(brief),
      dialogs: candidates("[role='dialog']").map(brief),
      radios: candidates("[role='radio'], input[type='radio']").map(function (el) {
        var b = brief(el); b.ariaChecked = el.getAttribute("aria-checked") || ""; b.checked = !!el.checked;
        b.rowText = ((el.closest("label") || el.parentElement || el).textContent || "").trim().slice(0, 60); return b;
      }),
      checkboxes: candidates("[role='checkbox'], input[type='checkbox']").map(function (el) {
        var b = brief(el); b.ariaChecked = el.getAttribute("aria-checked") || ""; b.checked = !!el.checked;
        b.rowText = ((el.closest("label") || el.parentElement || el).textContent || "").trim().slice(0, 60); return b;
      }),
      options: candidates("[role='option']").slice(0, 40).map(brief),
      regions: candidates("[role='region'], [aria-label]").slice(0, 60).map(function (el) {
        var b = brief(el);
        b.buttons = candidates("button, [role='button']", el).slice(0, 8).map(brief);
        return b;
      })
    };
  }

  chrome.runtime.onMessage.addListener(function (msg, sender, sendResponse) {
    if (!msg || !msg.type || sender.id !== chrome.runtime.id) return;
    if (msg.type === "FB_PREFILL_IDENTIFY") {
      sendResponse(identify());
      return true;
    }
    if (msg.type === "FB_PREFILL_DIAGNOSE") {
      sendResponse(diagnose());
      return true;
    }
    if (msg.type === "FB_PREFILL_START" || msg.type === "FB_PREFILL_RESUME") {
      processQueue();
      sendResponse({ ok: true });
      return true;
    }
    if (msg.type === "FB_PREFILL_STOP") {
      getRun().then(function (run) {
        if (run) { run.status = "stopped"; run.currentId = null; return setRun(run); }
      }).then(function () { sendResponse({ ok: true }); });
      return true;
    }
  });

  // 跨页面导航后自动续跑
  getRun().then(function (run) {
    if (run && run.status === "running" && run.base && location.href.indexOf(run.base) === 0) {
      setTimeout(processQueue, 1800);
    }
  });
})();
