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
    { id: "reviews", name: "评分与点评", preset: "关", hint: "下拉选开或关。页面在详细信息里有开关", page: "directory_basic_info", kind: "toggle" },
    { id: "price", name: "价格范围", preset: "$", hint: "下拉选一个：$ 最便宜，$$$$ 最贵", page: "directory_basic_info", kind: "price" },
    { id: "address", name: "地址", preset: "350 Fifth Avenue, New York, NY, United States", hint: "街道, 城市, 州, 国家；下面市/县、邮编、片区按页面框填", tag: "先填", page: "directory_basic_info", kind: "address" },
    { id: "hours", name: "营业时间", preset: "24 小时营业", hint: "下拉选一个。须先保存地址才能填", tag: "后填", page: "directory_basic_info", kind: "hours" },
    { id: "serviceArea", name: "服务地区", preset: "纽约", hint: "搜索点选，只能选城市不能只选国家。示例：纽约", tag: "已修正", page: "directory_basic_info", kind: "search" },
    { id: "diversity", name: "多元化", preset: "原住民商家", hint: "可多选，默认只勾原住民商家", page: "directory_basic_info", kind: "diversity" },
    { id: "links", name: "链接", preset: "", hint: "直接输入网址。示例：https://m.me/12341234123412（空着跳过）", page: "directory_links", kind: "text" },
    { id: "travel", name: "旅行地点", preset: "美国", hint: "搜索点选，可只选国家。示例：美国", page: "directory_travel", kind: "search" },
    { id: "social", name: "社交媒体", preset: "", hint: "先下拉选平台（页面没有 Facebook 选项），再填账号。示例：Instagram + 账号名", page: "directory_contact_info", kind: "social" },
    { id: "email", name: "电子邮箱", preset: "", hint: "直接输入邮箱。示例：name@gmail.com（空着跳过）", page: "directory_contact_info", kind: "text" },
    { id: "phone", name: "电话号码", preset: "", hint: "国家码+号码。示例：+19998887766（空着跳过）", page: "directory_contact_info", kind: "phone" },
    { id: "media", name: "宣传素材", preset: "", hint: "标题+链接两个必填。示例：标题 Message us，链接 https://m.me/12341234123412", page: "directory_contact_info", kind: "media" }
  ];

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
    values.addressCity = "New York, NY";
    values.addressZip = "10118";
    values.addressDistrict = "Manhattan";
    return {
      version: SETTINGS_VERSION,
      templateName: "默认模板",
      values: values,
      checked: checked,
      overwrite: "fill",   // cover=覆盖 / fill=只补空
      failMode: "skip"      // stop=停下等处理 / skip=跳过继续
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
      failMode: raw.failMode === "stop" ? "stop" : "skip"
    };
    ITEMS.forEach(function (it) { if (it.disabled) out.checked[it.id] = false; });
    if (out.values.socialPlatform === "Facebook") out.values.socialPlatform = "Instagram";
    if (/随机/.test(out.values.diversity || "")) out.values.diversity = "原住民商家";
    return out;
  }

  function isEmptyValue(item, values) {
    var v = String((values && values[item.id]) || "").trim();
    if (item.id === "media") return !v || !String(values.mediaLink || "").trim();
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
    compareVersions: compareVersions
  };
  root.FB_SHARED = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
})(typeof self !== "undefined" ? self : this);
