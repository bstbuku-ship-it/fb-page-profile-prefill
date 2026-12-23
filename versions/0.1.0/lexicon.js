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
