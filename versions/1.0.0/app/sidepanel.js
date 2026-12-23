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

// 侧边栏界面：按已批准的 A 版确认稿。简体中文，语言自动识别（无手动选语言）。
(function () {
  "use strict";
  var S = window.FB_SHARED;
  var settings = S.defaultSettings();
  var pageInfo = null;
  var run = null;
  var activePreset = {}; // 项id -> 当前看的预设序号 0/1/2

  var $ = function (id) { return document.getElementById(id); };

  var templates = {}; // 名称 -> settings 快照，用户自己保存的配置
  function saveSettings(showTip) {
    if (settings.presets) S.ITEMS.forEach(function (it) {
      S.presetFields(it).forEach(function (f) { settings.values[f] = settings.presets[it.id][0][f]; });
    });
    chrome.storage.local.set({ fbPrefillSettings: settings }, function () {
      if (showTip) {
        var t = new Date();
        $("savedTip").textContent = "配置已保存 " +
          String(t.getHours()).padStart(2, "0") + ":" + String(t.getMinutes()).padStart(2, "0") + ":" +
          String(t.getSeconds()).padStart(2, "0") + "，下次打开还在";
      }
    });
  }

  function renderSeg(id, value) {
    Array.prototype.forEach.call($(id).querySelectorAll("button"), function (b) {
      b.className = b.dataset.v === value ? "on" : "";
    });
  }

  function statusText(itemId) {
    if (!run || !run.results || !run.results[itemId]) return "";
    var r = run.results[itemId];
    var label = { unconfirmed: "未确认", saved: "已保存", skipped: "已跳过", failed: "失败", unconfirmed: "未确认", running: "进行中…" }[r.status] || r.status;
    var detail = "";
    if (r.status === "saved") detail = (r.old ? r.old + " → " : "") + (r.next || "");
    else if (r.reason) detail = r.reason;
    return '<div class="status ' + r.status + '">' + label + (detail ? "：" + escapeHtml(detail) : "") + "</div>";
  }
  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  var CHOICES = {
    price: [["", "空着跳过"], ["$", "$（最便宜）"], ["$$", "$$"], ["$$$", "$$$"], ["$$$$", "$$$$（最贵）"], ["免费", "免费"], ["不适用", "不适用"]],
    hours: [["", "空着跳过"], ["24 小时营业", "24 小时营业"]],
  };
  function renderList() {
    var list = $("list");
    var keepScroll = list.scrollTop;
    list.innerHTML = "";
    S.ITEMS.forEach(function (item, idx) {
      var d = document.createElement("div");
      d.className = "item" + (item.disabled ? " disabled" : "");
      var tag = "";
      var extra = "";
      var ai = activePreset[item.id] || 0;
      var cur = settings.presets[item.id][ai];
      if (item.id === "media") {
        extra = '<input type="text" class="val" data-extra="mediaLink" placeholder="宣传素材链接（必填，空着跳过）" value="' +
          escapeHtml(cur.mediaLink || "") + '">';
      }
      if (item.id === "diversity") {
        var picked = (cur.diversity || "").split(/[,，、]/).map(function (x) { return x.trim(); });
        extra = Object.keys(window.FB_LEXICON.diversityOptions).map(function (name) {
          return '<label class="divopt"><input type="checkbox" data-diversity="' + name + '"' +
            (picked.indexOf(name) >= 0 ? " checked" : "") + "> " + name + "</label>";
        }).join("");
      }
      if (item.id === "reviews") {
        var on = String(cur.reviews || "关").trim() === "开";
        extra = '<div class="switchrow"><button type="button" data-reviews="关" class="' + (!on ? "on" : "") + '">关</button>' +
          '<button type="button" data-reviews="开" class="' + (on ? "on" : "") + '">开</button></div>';
      }
      if (item.id === "address") {
        extra = ["addressCity|市/县（如 New York, NY）", "addressZip|邮编（如 10001）", "addressDistrict|片区（如 Manhattan）"].map(function (x) {
          var k = x.split("|")[0];
          return '<input type="text" class="val" data-extra="' + k + '" placeholder="' + x.split("|")[1] + '" value="' +
            escapeHtml(cur[k] || "") + '">';
        }).join("");
      }
      if (item.id === "travel") {
        extra = [["travel", "travelDate"], ["travel2", "travelDate2"], ["travel3", "travelDate3"], ["travel4", "travelDate4"]]
          .map(function (pair, i) {
            return '<div class="travelrow"><input type="text" data-value="' + pair[0] + '" data-owner="travel" placeholder="国家 ' + (i + 1) + '（空着跳过）" value="' +
              escapeHtml(cur[pair[0]] || "") + '"><input type="date" data-extra="' + pair[1] + '" value="' +
              escapeHtml(cur[pair[1]] || "") + '"></div>';
          }).join("");
      }
      if (item.id === "social") {
        var opts = window.FB_LEXICON.socialPlatforms.slice(0, 11).map(function (p) {
          return '<option' + (cur.socialPlatform === p ? " selected" : "") + ">" + p + "</option>";
        }).join("");
        extra = '<div class="extra"><select data-extra="socialPlatform">' + opts + "</select><span></span></div>";
      }
      d.innerHTML =
        '<input type="checkbox" data-check="' + item.id + '"' +
          (settings.checked[item.id] ? " checked" : "") + (item.disabled ? " disabled" : "") + ">" +
        "<div><div class=\"name\">" + (idx + 1) + ". " + item.name +
        ' <span class="loc">（' + (S.PAGE_LABELS[item.page] || "") + "）</span> " + tag + "</div>" +
        '<div class="ptabs">' + ["预设一", "预设二", "预设三"].map(function (n, i) {
          return '<button type="button" data-ptab="' + item.id + '" data-i="' + i + '" class="' +
            (i === ai ? "on" : S.presetFilled(item, settings.presets[item.id][i]) ? "" : "empty") + '">' + n + "</button>";
        }).join("") + "</div>" +
        (item.id === "diversity" || item.id === "travel" || item.id === "reviews" ? ""
          : CHOICES[item.id]
          ? '<select class="val" data-value="' + item.id + '"' + (item.disabled ? " disabled" : "") + ">" +
            CHOICES[item.id].map(function (o) {
              return '<option value="' + escapeHtml(o[0]) + '"' + (cur[item.id] === o[0] ? " selected" : "") + ">" + escapeHtml(o[1]) + "</option>";
            }).join("") + "</select>"
          : item.id === "bio"
          ? '<textarea class="val bio" rows="4" data-value="bio" placeholder="自行设置，支持换行粘贴（空着跳过）"' +
            (item.disabled ? " disabled" : "") + ">" + escapeHtml(cur[item.id] || "") + "</textarea>"
          : '<input type="text" class="val" data-value="' + item.id + '" placeholder="自行设置（空着跳过）" value="' +
            escapeHtml(cur[item.id] || "") + '"' + (item.disabled ? " disabled" : "") + ">") +
        extra +
        '<div class="hint">' + item.hint + "</div>" +
        statusText(item.id) +
        "</div>";
      list.appendChild(d);
    });
    list.querySelectorAll("[data-check]").forEach(function (c) {
      c.onchange = function () { settings.checked[c.dataset.check] = c.checked; saveSettings(); renderCount(); };
    });
    list.querySelectorAll("[data-value]").forEach(function (inp) {
      inp.oninput = inp.onchange = function () {
        var owner = inp.dataset.owner || inp.dataset.value;
        settings.presets[owner][activePreset[owner] || 0][inp.dataset.value] = inp.value; saveSettings();
      };
    });
    list.querySelectorAll("[data-diversity]").forEach(function (c) {
      c.onchange = function () {
        var names = Array.prototype.map.call(list.querySelectorAll("[data-diversity]:checked"), function (x) { return x.dataset.diversity; });
        settings.presets.diversity[activePreset.diversity || 0].diversity = names.join("、");
        saveSettings();
      };
    });
    list.querySelectorAll("[data-extra]").forEach(function (inp) {
      inp.oninput = inp.onchange = function () {
        var owner = { mediaLink: "media", socialPlatform: "social", travelDate: "travel", travelDate2: "travel", travelDate3: "travel", travelDate4: "travel" }[inp.dataset.extra] || "address";
        settings.presets[owner][activePreset[owner] || 0][inp.dataset.extra] = inp.value; saveSettings();
      };
    });
    list.querySelectorAll("[data-reviews]").forEach(function (b) {
      b.onclick = function () {
        settings.presets.reviews[activePreset.reviews || 0].reviews = b.dataset.reviews;
        saveSettings(); renderList();
      };
    });
    list.querySelectorAll("[data-ptab]").forEach(function (b) {
      b.onclick = function () { activePreset[b.dataset.ptab] = Number(b.dataset.i); renderList(); };
    });
    list.scrollTop = keepScroll;
    renderCount();
  }

  function renderCount() {
    var n = S.ITEMS.filter(function (it) { return settings.checked[it.id]; }).length;
    $("count2").textContent = "预设信息 · 已勾选 " + n + " 项";
  }

  function renderRun() {
    var total = run && run.queue ? run.queue.length : 0;
    var done = 0;
    if (run && run.results) {
      done = Object.keys(run.results).filter(function (k) {
        return ["saved", "skipped", "failed", "unconfirmed"].indexOf(run.results[k].status) >= 0;
      }).length;
    }
    $("bar").style.width = total ? Math.round(done / total * 100) + "%" : "0";
    var text = "未开始";
    if (run) {
      if (run.status === "running") {
        var cur = run.currentId ? S.itemById(run.currentId) : null;
        text = "进行中 " + done + "/" + total + (cur ? "，正在填「" + cur.name + "」" : "");
      } else if (run.status === "paused") text = "已停下 " + done + "/" + total + "，处理后点「继续」";
      else if (run.status === "stopped") text = "已停止 " + done + "/" + total;
      else if (run.status === "done") text = "全部跑完 " + done + "/" + total;
    }
    $("progText").textContent = text;
    $("stop").hidden = !(run && run.status === "running");
    $("resume").hidden = !(run && (run.status === "paused" || run.status === "stopped") && run.index < total);
    $("start").disabled = !canStart() || (run && run.status === "running");

    var box = $("results");
    if (run && run.queue && done) {
      var counts = { saved: 0, skipped: 0, failed: 0, unconfirmed: 0 };
      run.queue.forEach(function (id) {
        var r = run.results[id];
        if (r && counts[r.status] != null) counts[r.status]++;
      });
      $("logList").innerHTML = run.queue.map(function (id) {
        var item = S.itemById(id); var r = run.results[id];
        if (!r) return '<div class="r">' + item.name + "：待处理</div>";
        var label = { saved: "已保存", skipped: "跳过", failed: "失败", unconfirmed: "未确认", running: "进行中" }[r.status] || r.status;
        var detail = r.status === "saved" ? ((r.old ? escapeHtml(r.old) + " → " : "") + escapeHtml(r.next || "")) : escapeHtml(r.reason || "");
        return '<div class="r">' + item.name + "：" + label + (detail ? "（" + detail + "）" : "") + "</div>";
      }).join("");
      box.innerHTML = "成功 " + counts.saved + " · 跳过 " + counts.skipped +
        " · 失败 " + (counts.failed + counts.unconfirmed);
    } else {
      box.innerHTML = "";
    }
  }

  function canStart() {
    return !!(pageInfo && pageInfo.isPageIdentity);
  }

  // ---------- 检查更新：版本药丸 + 新版弹窗 ----------
  var currentVersion = "";
  var pendingRelease = null;
  function renderVerPill() {
    var pill = $("verPill");
    if (!pill) return;
    pill.textContent = "v" + currentVersion;
    pill.className = "verpill" + (pendingRelease ? " new" : "");
    pill.title = pendingRelease
      ? "有新版本 " + pendingRelease.tag + "，点击查看"
      : "点击检查更新";
  }
  function showUpdateModal(release) {
    $("updTitle").textContent = "发现新版本 " + release.tag;
    $("updVer").textContent = "当前版本 v" + currentVersion + "，最新版本 " + release.tag +
      (release.name && release.name !== release.tag ? "（" + release.name + "）" : "");
    $("updLog").textContent = (release.body || "").trim() || "这次更新没有写更新日志，点「去下载更新」到发布页查看。";
    $("updBack").hidden = false;
  }
  function hideUpdateModal() { $("updBack").hidden = true; }
  async function checkUpdate(manual) {
    var pill = $("verPill");
    if (manual && pill) pill.textContent = "检查中…";
    try {
      var resp = await chrome.runtime.sendMessage({ type: "FB_PREFILL_CHECK_UPDATE", force: !!manual });
      if (!resp || !resp.ok) throw new Error((resp && resp.error) || "检查更新失败");
      var release = resp.release;
      var isNew = release && S.compareVersions(release.tag, currentVersion) === 1;
      if (isNew) {
        pendingRelease = release;
        renderVerPill();
        var ignored = (await chrome.storage.local.get(["fbPrefillIgnoredUpdate"])).fbPrefillIgnoredUpdate;
        if (manual || ignored !== release.tag) showUpdateModal(release);
      } else {
        pendingRelease = null;
        renderVerPill();
        if (manual && pill) {
          pill.textContent = "已是最新版";
          setTimeout(renderVerPill, 2000);
        }
      }
    } catch (e) {
      renderVerPill();
      if (manual) {
        $("updTitle").textContent = "检查更新失败";
        $("updVer").textContent = String((e && e.message) || e);
        $("updLog").textContent = "可以稍后再点版本药丸重试，或点「去下载更新」到发布页手动查看最新版。";
        $("updBack").hidden = false;
      }
    }
  }
  function initUpdate() {
    currentVersion = chrome.runtime.getManifest().version;
    renderVerPill();
    $("verPill").onclick = function () {
      if (pendingRelease && pendingRelease.tag) showUpdateModal(pendingRelease);
      else checkUpdate(true);
    };
    $("updLater").onclick = hideUpdateModal;
    $("updIgnore").onclick = async function () {
      if (pendingRelease && pendingRelease.tag) {
        await chrome.storage.local.set({ fbPrefillIgnoredUpdate: pendingRelease.tag });
      }
      hideUpdateModal();
    };
    $("openTutorial").onclick = function () {
      chrome.tabs.create({ url: "https://bstbuku-ship-it.github.io/fb-page-profile-prefill/" });
    };
    $("guideOk").onclick = function () {
      $("guideBack").hidden = true;
      chrome.storage.local.set({ fbPrefillGuideSeen: true });
    };
    chrome.storage.local.get(["fbPrefillGuideSeen"], function (v) {
      if (!v.fbPrefillGuideSeen) $("guideBack").hidden = false;
    });
    $("updGo").onclick = function () {
      chrome.runtime.sendMessage({
        type: "FB_PREFILL_OPEN_RELEASE",
        url: pendingRelease ? pendingRelease.url : ""
      });
      hideUpdateModal();
    };
    checkUpdate(false);
  }

  async function activeTab() {
    var tabs = await chrome.tabs.query({ active: true, currentWindow: true });
    return tabs[0] || null;
  }
  async function sendToTab(msg) {
    var tab = await activeTab();
    if (!tab || !tab.id) throw new Error("找不到当前标签页。");
    try {
      return await chrome.tabs.sendMessage(tab.id, msg);
    } catch (e) {
      // 页面在装插件前打开的：补注入一次再发
      await chrome.scripting.executeScript({
        target: { tabId: tab.id },
        files: ["app/content.js"]
      });
      return chrome.tabs.sendMessage(tab.id, msg);
    }
  }

  async function identify(quiet) {
    var box = $("pageBox");
    if (!quiet) box.textContent = "正在识别当前主页…";
    pageInfo = null;
    try {
      var tab = await activeTab();
      if (!tab || !/^https:\/\/www\.facebook\.com\//.test(tab.url || "")) {
        box.innerHTML = '<span class="bad">当前标签页不是 Facebook。</span>请先打开专业主页，再点「重新识别当前主页」。';
        renderRun();
        return;
      }
      pageInfo = await sendToTab({ type: "FB_PREFILL_IDENTIFY" });
      if (pageInfo && pageInfo.isPageIdentity) {
        box.innerHTML = (/^https:\/\//.test(pageInfo.avatar || "") ? '<img src="' + escapeHtml(pageInfo.avatar) + '" style="width:40px;height:40px;border-radius:50%;vertical-align:middle;margin-right:8px">' : "") +
          "当前主页：<b>" + escapeHtml(pageInfo.name) + '</b><br><span class="ok">已确认是专业主页身份</span> · ' +
          escapeHtml(pageInfo.url.replace("https://www.facebook.com/", "facebook.com/"));
      } else {
        box.innerHTML = '<span class="bad">' + escapeHtml((pageInfo && pageInfo.reason) || "认不准当前主页，已停下不执行。") + "</span>" +
          (pageInfo && pageInfo.name ? "<br>页面上看到的名称：" + escapeHtml(pageInfo.name) : "");
      }
    } catch (e) {
      box.innerHTML = '<span class="bad">识别失败：' + escapeHtml(e.message || e) + "</span>请刷新 Facebook 页面后重试。";
    }
    renderRun();
  }

  async function start(resume, onlyFailed) {
    if (!canStart()) return;
    if (!resume) {
      var queue = onlyFailed || S.ITEMS.filter(function (it) { return settings.checked[it.id] && !it.disabled; })
        .map(function (it) { return it.id; });
      // 地址必须排在营业时间前面（列表顺序已如此，这里再兜底）
      queue.sort(function (a, b) {
        var order = S.ITEMS.map(function (it) { return it.id; });
        return order.indexOf(a) - order.indexOf(b);
      });
      run = {
        id: String(Date.now()), status: "running", index: 0, queue: queue, results: {},
        currentId: null, dry: false, pageName: pageInfo.name, base: pageInfo.base,
        settings: S.applyPresets(settings).settings, startedAt: Date.now()
      };
      await chrome.storage.local.remove("fbPrefillFails");
      await chrome.storage.local.set({ fbPrefillRun: run });
    } else {
      run.status = "running";
      // 继续时用最新设置（用户可能改了失败项的预设）
      run.settings = S.applyPresets(settings).settings;
      if (run.results[run.queue[run.index]] && run.results[run.queue[run.index]].status === "failed") {
        delete run.results[run.queue[run.index]];
      }
      await chrome.storage.local.set({ fbPrefillRun: run });
    }
    renderList(); renderRun();
    try {
      var tab0 = await activeTab();
      var aboutUrl = pageInfo.base.indexOf("sk=") >= 0 ? pageInfo.base + "about" : pageInfo.base + "about/";
      if (tab0 && tab0.url.indexOf("sk=about") < 0 && tab0.url.indexOf("directory_") < 0) {
        await chrome.tabs.update(tab0.id, { url: aboutUrl });
        await new Promise(function (r) { setTimeout(r, 2500); });
      }
      await sendToTab({ type: resume ? "FB_PREFILL_RESUME" : "FB_PREFILL_START" });
    } catch (e) {
      $("progText").textContent = "启动失败：" + (e.message || e);
    }
  }

  async function loadBundledConfig() {
    try {
      var resp = await fetch(chrome.runtime.getURL("配置文件.json"), { cache: "no-store" });
      if (!resp.ok) return null;
      return await resp.json();
    } catch (e) { return null; }
  }
  function blankSettings() {
    var st = S.defaultSettings();
    Object.keys(st.values).forEach(function (k) { st.values[k] = ""; });
    st.values.socialPlatform = "Instagram";
    S.ITEMS.forEach(function (it) {
      st.presets[it.id].forEach(function (p) {
        S.presetFields(it).forEach(function (f) { p[f] = f === "socialPlatform" ? "Instagram" : ""; });
      });
    });
    return st;
  }
  async function applyBundledConfig(force) {
    var cfg = await loadBundledConfig();
    if (!cfg) {
      // 配置文件被删：所有预填框空白
      settings = blankSettings();
      templates = {};
      $("savedTip").textContent = "未找到 配置文件.json，预填框已空白";
    } else {
      settings = S.migrateSettings(cfg.settings || cfg);
      if (cfg.templates) templates = cfg.templates;
      $("savedTip").textContent = force ? "已重新读取 配置文件.json" : "已读取插件目录里的 配置文件.json";
    }
    chrome.storage.local.set({ fbPrefillTemplates: templates });
    saveSettings();
    renderSeg("overwrite", settings.overwrite);
    renderSeg("failMode", settings.failMode);
    renderList();
  }
  function init() {
    initUpdate();
    chrome.storage.local.get(["fbPrefillSettings", "fbPrefillRun", "fbPrefillTemplates", "fbPrefillConfigSeen"], function (v) {
      settings = S.migrateSettings(v.fbPrefillSettings);
      saveSettings(); // 写回迁移后的版本
      run = v.fbPrefillRun || null;
      templates = v.fbPrefillTemplates || {};
      renderSeg("overwrite", settings.overwrite);
      renderSeg("failMode", settings.failMode);
      renderList();
      renderRun();
      identify();
      if (!v.fbPrefillConfigSeen) {
        chrome.storage.local.set({ fbPrefillConfigSeen: true });
        applyBundledConfig(false);
      }
    });
    chrome.storage.onChanged.addListener(function (changes, area) {
      if (area !== "local") return;
      if (changes.fbPrefillRun) {
        run = changes.fbPrefillRun.newValue || null;
        renderList();
        renderRun();
      }
    });
    $("overwrite").querySelectorAll("button").forEach(function (b) {
      b.onclick = function () { settings.overwrite = b.dataset.v; saveSettings(); renderSeg("overwrite", b.dataset.v); };
    });
    $("failMode").querySelectorAll("button").forEach(function (b) {
      b.onclick = function () { settings.failMode = b.dataset.v; saveSettings(); renderSeg("failMode", b.dataset.v); };
    });
    function showView(view) {
      $("configView").hidden = view !== "set";
      $("logView").hidden = view !== "log";
      $("list").style.display = view === "home" ? "" : "none";
      document.querySelector(".fillbar").style.display = view === "home" ? "" : "none";
      document.querySelector(".foot").style.display = view === "home" ? "" : "none";
      $("tabFill").className = view === "home" ? "on" : "";
      $("tabConfig").className = view === "set" ? "on" : "";
      $("tabLog").className = view === "log" ? "on" : "";
    }
    $("tabFill").onclick = function () { showView("home"); };
    $("tabConfig").onclick = function () { showView("set"); };
    $("tabLog").onclick = function () { showView("log"); };
    $("clearLog").onclick = async function () {
      run = null;
      await chrome.storage.local.remove("fbPrefillRun");
      $("logList").textContent = "还没有运行记录";
      renderList(); renderRun();
    };
    $("selectAll2").onclick = function () {
      S.ITEMS.forEach(function (it) { settings.checked[it.id] = !it.disabled; });
      saveSettings(); renderList();
    };
    var configFileHandle = null;
    $("saveConfig").onclick = async function () {
      saveSettings(true);
      var payload = JSON.stringify({ settings: settings }, null, 2);
      try {
        if (!configFileHandle && window.showSaveFilePicker) {
          configFileHandle = await window.showSaveFilePicker({
            suggestedName: "配置文件.json",
            types: [{ description: "配置文件", accept: { "application/json": [".json"] } }]
          });
        }
        if (configFileHandle) {
          var w = await configFileHandle.createWritable();
          await w.write(payload);
          await w.close();
          $("savedTip").textContent = "已写入 配置文件.json " + new Date().toLocaleTimeString("zh-CN", { hour12: false });
          return;
        }
      } catch (e) { configFileHandle = null; }
      $("savedTip").textContent = "已保存到插件内部；要写回文件请点保存时选插件目录的 配置文件.json，或用导出替换";
    };
    $("exportConfig").onclick = function () {
      var blob = new Blob([JSON.stringify({ settings: settings }, null, 2)], { type: "application/json" });
      var a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "配置文件.json";
      a.click();
      setTimeout(function () { URL.revokeObjectURL(a.href); }, 2000);
    };
    $("importConfig").onclick = function () { $("importFile").click(); };
    $("importFile").onchange = function () {
      var f = $("importFile").files[0];
      if (!f) return;
      f.text().then(function (text) {
        try {
          var data = JSON.parse(text);
          settings = S.migrateSettings(data.settings || data);
          if (data.templates) templates = data.templates;
          chrome.storage.local.set({ fbPrefillTemplates: templates });
          saveSettings(true);
          renderSeg("overwrite", settings.overwrite);
          renderSeg("failMode", settings.failMode);
          renderList();
          $("savedTip").textContent = "配置已导入并保存";
        } catch (e) {
          $("savedTip").textContent = "导入失败：文件不是有效的配置 JSON";
        }
      });
    };
    $("reloadConfig").onclick = function () { applyBundledConfig(true); };
    $("resetConfig").onclick = function () {
      settings = S.defaultSettings();
      saveSettings(true);
      renderSeg("overwrite", settings.overwrite);
      renderSeg("failMode", settings.failMode);
      renderList();
    };
    $("reidentify").onclick = identify;
    $("diagnose").onclick = async function () {
      try {
        var data = await sendToTab({ type: "FB_PREFILL_DIAGNOSE" });
        var stored = await chrome.storage.local.get(["fbPrefillFails"]);
        data = { version: chrome.runtime.getManifest().version, page: data, results: run && run.results, fails: stored.fbPrefillFails || {} };
        var blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
        var a = document.createElement("a");
        a.href = URL.createObjectURL(blob);
        a.download = "FB页面结构诊断.json";
        a.click();
        setTimeout(function () { URL.revokeObjectURL(a.href); }, 2000);
        $("savedTip").textContent = "诊断文件已导出，把它发给助理定位";
      } catch (e) {
        $("savedTip").textContent = "导出诊断失败：" + (e.message || e);
      }
    };
    $("start").onclick = function () { start(false); };
    $("resume").onclick = function () { start(true); };
    $("stop").onclick = async function () {
      if (run) { run.status = "stopped"; run.currentId = null; await chrome.storage.local.set({ fbPrefillRun: run }); }
      try { await sendToTab({ type: "FB_PREFILL_STOP" }); } catch (e) {}
      renderRun();
    };
    chrome.tabs.onActivated.addListener(function () { identify(); });
    var lastUrl = "";
    setInterval(async function () {
      if (run && run.status === "running") return;
      var tab = await activeTab();
      if (!tab || !/^https:\/\/www\.facebook\.com\//.test(tab.url || "")) return;
      if (pageInfo && pageInfo.isPageIdentity && tab.url === lastUrl) return;
      lastUrl = tab.url;
      identify(true);
    }, 3000);
  }
  function addTools() {}
  document.addEventListener("DOMContentLoaded", function () { addTools(); init(); });
})();
