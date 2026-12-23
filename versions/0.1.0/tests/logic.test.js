// 纯逻辑测试（模拟测试，不等于真机验证）：node tests/logic.test.js
"use strict";
const assert = require("assert");
const S = require("../shared.js");
const L = require("../lexicon.js");

let passed = 0;
function check(name, fn) { fn(); passed++; console.log("ok - " + name); }

// 文本规范化：括号后缀/冒号/星号/计数/全半角/大小写
check("normalize 去括号后缀", () => {
  assert.strictEqual(S.normalize("標題（必填）"), S.normalize("标题"));
  assert.strictEqual(S.normalize("Title (required)"), "title");
});
check("normalize 去计数与冒号", () => {
  assert.strictEqual(S.normalize("类别：1/3"), "类别");
});
check("normalize 繁转简容错", () => {
  assert.strictEqual(S.normalize("數位創作者"), S.normalize("数位创作者"));
  assert.strictEqual(S.normalize("美國"), S.normalize("美国"));
  assert.strictEqual(S.normalize("個人網誌"), S.normalize("个人网志"));
});

// 建议匹配：完全一致才选，没有就 -1
check("pickExactSuggestion 台繁类别", () => {
  const expect = L.searchTerms["数字内容创作者"].expect;
  assert.strictEqual(S.pickExactSuggestion(["運動與休閒", "數位創作者"], expect), 1);
});
check("pickExactSuggestion 港繁类别", () => {
  const expect = L.searchTerms["数字内容创作者"].expect;
  assert.strictEqual(S.pickExactSuggestion(["數碼創作者"], expect), 0);
});
check("pickExactSuggestion 无完全一致不乱选", () => {
  const expect = L.searchTerms["美国"].expect;
  assert.strictEqual(S.pickExactSuggestion(["美国纽约州", "美国马萨诸塞州"], expect), -1);
  assert.strictEqual(S.pickExactSuggestion(["美国", "美国纽约州"], expect), 0);
});
check("服务地区只能选城市的建议可匹配", () => {
  const expect = L.searchTerms["纽约"].expect;
  assert.strictEqual(S.pickExactSuggestion(["纽约州纽约市纽约", "纽约州纽约"], expect), 0);
});

// 搜索词语言修正
check("类别搜索词四语修正", () => {
  assert.strictEqual(L.searchTerms["数字内容创作者"].tw, "數位創作者");
  assert.strictEqual(L.searchTerms["数字内容创作者"].hk, "數碼創作者");
  assert.strictEqual(L.searchTerms["个人博客"].hk, "個人網誌");
  assert.strictEqual(L.searchTerms["个人博客"].tw, "個人部落格");
});

// 多值拆分
check("splitValues", () => {
  assert.deepStrictEqual(S.splitValues("数字内容创作者、个人博客，艺术家"), ["数字内容创作者", "个人博客", "艺术家"]);
  assert.deepStrictEqual(S.splitValues(""), []);
});

// 多元化：随机一项，只在原住民/多元化两项内
check("多元化随机预设解析", () => {
  const a = S.parseDiversityPreset("原住民 / 多元化（随机一项）", () => 0);
  assert.strictEqual(a.mode, "random");
  assert.deepStrictEqual(a.picks, ["原住民所有者"]);
  const b = S.parseDiversityPreset("原住民 / 多元化（随机一项）", () => 0.99);
  assert.deepStrictEqual(b.picks, ["多元化所有者"]);
  for (let i = 0; i < 200; i++) {
    const r = S.parseDiversityPreset("原住民 / 多元化（随机一项）");
    assert.strictEqual(r.picks.length, 1);
    assert.ok(["原住民所有者", "多元化所有者"].includes(r.picks[0]));
  }
});
check("多元化四语对应齐全", () => {
  assert.ok(L.diversityOptions["原住民商家"].includes("Indigenous-owned"));
  assert.strictEqual(Object.keys(L.diversityOptions).length, 8);
});
check("多元化固定/空预设", () => {
  assert.deepStrictEqual(S.parseDiversityPreset("女性所有者、黑人所有者").picks, ["女性所有者", "黑人所有者"]);
  assert.strictEqual(S.parseDiversityPreset("").mode, "skip");
});
check("多元化默认预设是随机一项", () => {
  const item = S.itemById("diversity");
  assert.strictEqual(item.preset, "原住民商家");
  assert.strictEqual(S.parseDiversityPreset(item.preset, () => 0).picks.length, 1);
});

// 地址解析
check("parseAddress", () => {
  const p = S.parseAddress("America, New City, NY, United States");
  assert.strictEqual(p.cityTerm, "New City, NY");
  assert.strictEqual(p.street, "America");
  assert.strictEqual(S.parseAddress(""), null);
});

// 默认设置与迁移
check("defaultSettings", () => {
  const d = S.defaultSettings();
  assert.strictEqual(d.overwrite, "fill");
  assert.strictEqual(d.failMode, "skip");
  assert.strictEqual(d.checked.reviews, true);
  assert.strictEqual(S.itemById("messenger"), null);
  assert.strictEqual(d.values.serviceArea, "纽约");
});
check("migrateSettings 保留用户值、补缺字段、灰掉项强制不勾", () => {
  const m = S.migrateSettings({ version: 0, values: { bio: "hello" }, checked: { reviews: true } });
  assert.strictEqual(m.values.bio, "hello");
  assert.strictEqual(S.itemById("category"), null); // 主页类别已删
  assert.strictEqual(m.checked.reviews, true);
  assert.strictEqual(m.version, S.SETTINGS_VERSION);
});
check("isEmptyValue 宣传素材链接必填", () => {
  const media = S.itemById("media");
  assert.strictEqual(S.isEmptyValue(media, { media: "add me", mediaLink: "" }), true);
  assert.strictEqual(S.isEmptyValue(media, { media: "add me", mediaLink: "https://example.com" }), false);
});

// 16 项完整性（主页类别已删）
check("16 项齐全且顺序含地址在营业时间前", () => {
  assert.strictEqual(S.ITEMS.length, 16);
  const ids = S.ITEMS.map((x) => x.id);
  assert.ok(ids.indexOf("address") < ids.indexOf("hours"));
});

check("pickSmallestIndex 挑最内层同文字元素", () => {
  assert.strictEqual(S.pickSmallestIndex([90000, 4000, 20000], [5, 9, 7]), 1);
  assert.strictEqual(S.pickSmallestIndex([100, 100], [3, 8]), 1);
});

check("migrateSettings 取消勾选与清空地址要记住", () => {
  const m = S.migrateSettings({ values: { address: "" }, checked: { bio: false, reviews: false } });
  assert.strictEqual(m.checked.bio, false);
  assert.strictEqual(m.checked.reviews, false);
  assert.strictEqual(m.values.address, "");
});

check("compareVersions 版本比较", () => {
  assert.strictEqual(S.compareVersions("v0.1.1", "0.1.0"), 1);
  assert.strictEqual(S.compareVersions("0.1.0", "v0.1.0"), 0);
  assert.strictEqual(S.compareVersions("v0.0.9", "0.1.0"), -1);
  assert.strictEqual(S.compareVersions("v1.0.0", "0.9.9"), 1);
  assert.strictEqual(S.compareVersions("最新版", "0.1.0"), null);
  assert.strictEqual(S.compareVersions("v0.1", "0.1.0"), null);
});

console.log("\n全部 " + passed + " 项纯逻辑测试通过（模拟测试，未做真机验证）。");
