// 侧边栏界面：按已批准的 A 版确认稿。简体中文，语言自动识别（无手动选语言）。
(function () {
  "use strict";
  var S = window.FB_SHARED;
  var settings = S.defaultSettings();
  var pageInfo = null;
  var run = null;

  var $ = function (id) { return document.getElementById(id); };

  var templates = {}; // 名称 -> settings 快照，用户自己保存的配置
  function saveSettings(showTip) {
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
    price: [["$", "$（最便宜）"], ["$$", "$$"], ["$$$", "$$$"], ["$$$$", "$$$$（最贵）"], ["免费", "免费"], ["不适用", "不适用"]],
    hours: [["24 小时营业", "24 小时营业"]],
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
      if (item.id === "media") {
        extra = '<input type="text" class="val" data-extra="mediaLink" placeholder="宣传素材链接（必填，空着跳过）" value="' +
          escapeHtml(settings.values.mediaLink || "") + '">';
      }
      if (item.id === "diversity") {
        var picked = (settings.values.diversity || "").split(/[,，、]/).map(function (x) { return x.trim(); });
        extra = Object.keys(window.FB_LEXICON.diversityOptions).map(function (name) {
          return '<label class="divopt"><input type="checkbox" data-diversity="' + name + '"' +
            (picked.indexOf(name) >= 0 ? " checked" : "") + "> " + name + "</label>";
        }).join("");
      }
      if (item.id === "address") {
        extra = ["addressCity|市/县（如 New York, NY）", "addressZip|邮编（如 10001）", "addressDistrict|片区（如 Manhattan）"].map(function (x) {
          var k = x.split("|")[0];
          return '<input type="text" class="val" data-extra="' + k + '" placeholder="' + x.split("|")[1] + '" value="' +
            escapeHtml(settings.values[k] || "") + '">';
        }).join("");
      }
      if (item.id === "travel") {
        extra = '<input type="date" class="val" data-extra="travelDate" value="' +
          escapeHtml(settings.values.travelDate || "") + '"><div class="hint">到访日期（空着用去年的今天）</div>';
      }
      if (item.id === "social") {
        var opts = window.FB_LEXICON.socialPlatforms.slice(0, 11).map(function (p) {
          return '<option' + (settings.values.socialPlatform === p ? " selected" : "") + ">" + p + "</option>";
        }).join("");
        extra = '<div class="extra"><select data-extra="socialPlatform">' + opts + "</select><span></span></div>";
      }
      d.innerHTML =
        '<input type="checkbox" data-check="' + item.id + '"' +
          (settings.checked[item.id] ? " checked" : "") + (item.disabled ? " disabled" : "") + ">" +
        "<div><div class=\"name\">" + (idx + 1) + ". " + item.name + " " + tag + "</div>" +
        (item.id === "diversity" ? ""
          : CHOICES[item.id]
          ? '<select class="val" data-value="' + item.id + '"' + (item.disabled ? " disabled" : "") + ">" +
            CHOICES[item.id].map(function (o) {
              return '<option value="' + escapeHtml(o[0]) + '"' + (settings.values[item.id] === o[0] ? " selected" : "") + ">" + escapeHtml(o[1]) + "</option>";
            }).join("") + "</select>"
          : item.id === "bio"
          ? '<textarea class="val bio" rows="4" data-value="bio" placeholder="自行设置，支持换行粘贴（空着跳过）"' +
            (item.disabled ? " disabled" : "") + ">" + escapeHtml(settings.values[item.id] || "") + "</textarea>"
          : '<input type="text" class="val" data-value="' + item.id + '" placeholder="自行设置（空着跳过）" value="' +
            escapeHtml(settings.values[item.id] || "") + '"' + (item.disabled ? " disabled" : "") + ">") +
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
      inp.oninput = function () { settings.values[inp.dataset.value] = inp.value; saveSettings(); };
    });
    list.querySelectorAll("[data-diversity]").forEach(function (c) {
      c.onchange = function () {
        var names = Array.prototype.map.call(list.querySelectorAll("[data-diversity]:checked"), function (x) { return x.dataset.diversity; });
        settings.values.diversity = names.join("、");
        saveSettings();
      };
    });
    list.querySelectorAll("[data-extra]").forEach(function (inp) {
      inp.oninput = inp.onchange = function () { settings.values[inp.dataset.extra] = inp.value; saveSettings(); };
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
        files: ["lexicon.js", "shared.js", "content.js"]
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
        settings: JSON.parse(JSON.stringify(settings)), startedAt: Date.now()
      };
      await chrome.storage.local.remove("fbPrefillFails");
      await chrome.storage.local.set({ fbPrefillRun: run });
    } else {
      run.status = "running";
      // 继续时用最新设置（用户可能改了失败项的预设）
      run.settings = JSON.parse(JSON.stringify(settings));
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
