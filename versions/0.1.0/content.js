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
    var box = editorInputs(root).filter(isDateBox)[0];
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

    if (!overwrite && hasValue(findRegion(item))) return { status: "skipped", reason: "已有内容", old: "", next: value };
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
        if (item.id === "travel") await fillTravelDate(values.travelDate);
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
        if (!sw) throw new Error("评分与点评编辑区里找不到开关。");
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
