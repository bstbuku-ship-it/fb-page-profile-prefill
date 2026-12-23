// 后台脚本：只负责点图标打开侧边栏，不存账号密码、不读 Cookie、不调接口。
chrome.runtime.onInstalled.addListener(() => {
  chrome.sidePanel.setPanelBehavior({ openPanelOnActionClick: true }).catch(() => {});
});
chrome.sidePanel.setPanelBehavior({ openPanelOnActionClick: true }).catch(() => {});

const attached = new Set();
chrome.debugger.onDetach.addListener(s => attached.delete(s.tabId));
chrome.runtime.onMessage.addListener((m, sender, reply) => {
  if (!m || m.type !== "FB_INPUT") return;
  if (sender.id !== chrome.runtime.id || !sender.tab || !/^https:\/\/www\.facebook\.com\//.test(sender.tab.url || "")) return;
  // 参数校验：只接受本插件正常会发的点击坐标、文本和三个按键
  if (m.op === "click" && !(Number.isFinite(m.x) && Number.isFinite(m.y))) return;
  if (m.op === "text" && !(typeof m.text === "string" && m.text.length <= 5000)) return;
  if (m.op === "key" && ["Backspace", "Enter", "ArrowDown"].indexOf(m.key) < 0) return;
  if (["attach", "detach", "click", "text", "key"].indexOf(m.op) < 0) return;
  const target = { tabId: sender.tab.id };
  const send = (method, p) => chrome.debugger.sendCommand(target, method, p);
  (async () => {
    if (m.op === "detach") {
      if (attached.has(target.tabId)) await chrome.debugger.detach(target);
      attached.delete(target.tabId);
      return;
    }
    if (!attached.has(target.tabId)) {
      try { await chrome.debugger.attach(target, "1.3"); }
      catch (e) { await send("Runtime.evaluate", { expression: "1" }); }
      attached.add(target.tabId);
      await new Promise(r => setTimeout(r, 600));
    }
    if (m.op === "click") {
      for (const type of ["mouseMoved", "mousePressed", "mouseReleased"])
        await send("Input.dispatchMouseEvent", { type, x: m.x, y: m.y, button: "left", clickCount: 1 });
    } else if (m.op === "text") {
      await send("Input.insertText", { text: m.text });
    } else if (m.op === "key") {
      const code = { Backspace: 8, Enter: 13, ArrowDown: 40 }[m.key];
      for (const type of ["keyDown", "keyUp"])
        await send("Input.dispatchKeyEvent", { type, key: m.key, code: m.key, windowsVirtualKeyCode: code, ...(m.key === "Enter" && type === "keyDown" ? { text: "\r" } : {}) });
    }
  })().then(() => reply({ ok: true }), e => reply({ ok: false, error: String(e.message || e) }));
  return true;
});

// ---------- 检查更新（GitHub Releases） ----------
// 打开侧边栏时静默检查（6 小时内只查一次），点版本药丸手动检查
// （10 秒内重复点只返回上次结果）。不带任何 Token，GitHub 未登录
// 每小时 60 次/IP，撞上限流就退避到恢复时间再查，不反复请求。
const RELEASE_API = "https://api.github.com/repos/bstbuku-ship-it/fb-page-profile-prefill/releases/latest";
const RELEASE_PAGE = "https://github.com/bstbuku-ship-it/fb-page-profile-prefill/releases/latest";
const UPDATE_CACHE_MS = 6 * 60 * 60 * 1000;
const FORCE_CHECK_MIN_MS = 10000;
let lastForceCheckAt = 0;

const getLocal = keys => new Promise(r => chrome.storage.local.get(keys, r));
const setLocal = values => new Promise(r => chrome.storage.local.set(values, r));

chrome.runtime.onMessage.addListener((m, sender, reply) => {
  // 只接受侧边栏（无 sender.tab）的消息，页面内容脚本无权触发
  if (!m || sender.id !== chrome.runtime.id || sender.tab) return;
  if (m.type === "FB_PREFILL_CHECK_UPDATE") {
    checkRelease(Boolean(m.force)).then(
      data => reply({ ok: true, ...data }),
      e => reply({ ok: false, error: String((e && e.message) || e) })
    );
    return true;
  }
  if (m.type === "FB_PREFILL_OPEN_RELEASE") {
    let url;
    try { url = new URL(m.url || RELEASE_PAGE); } catch (_) { url = new URL(RELEASE_PAGE); }
    if (url.origin !== "https://github.com" ||
        !url.pathname.startsWith("/bstbuku-ship-it/fb-page-profile-prefill/releases/")) {
      url = new URL(RELEASE_PAGE);
    }
    chrome.tabs.create({ url: url.href }, () => {
      const err = chrome.runtime.lastError;
      reply(err ? { ok: false, error: err.message } : { ok: true });
    });
    return true;
  }
});

async function checkRelease(force) {
  const now = Date.now();
  const store = await getLocal(["fbPrefillUpdateCache", "fbPrefillUpdateLimitedUntil"]);
  const cached = store.fbPrefillUpdateCache || null;
  const limitedUntil = store.fbPrefillUpdateLimitedUntil || 0;
  if (limitedUntil && now < limitedUntil) {
    if (cached) return { release: cached.release, checkedAt: cached.checkedAt, cached: true };
    const mins = Math.max(1, Math.ceil((limitedUntil - now) / 60000));
    throw new Error("GitHub 检查次数已用完，约 " + mins + " 分钟后恢复，请勿频繁点击");
  }
  if (!force && cached && now - cached.checkedAt < UPDATE_CACHE_MS) {
    return { release: cached.release, checkedAt: cached.checkedAt, cached: true };
  }
  if (force && cached && now - lastForceCheckAt < FORCE_CHECK_MIN_MS) {
    return { release: cached.release, checkedAt: cached.checkedAt, cached: true };
  }
  if (force) lastForceCheckAt = now;

  const resp = await fetch(RELEASE_API, {
    cache: "no-store",
    headers: { Accept: "application/vnd.github+json", "X-GitHub-Api-Version": "2022-11-28" }
  });
  if (resp.status === 403 || resp.status === 429) {
    let until = now + 60000;
    const resetSec = Number(resp.headers.get("x-ratelimit-reset"));
    if (Number.isFinite(resetSec) && resetSec * 1000 > now) until = resetSec * 1000;
    const retryAfter = Number(resp.headers.get("retry-after"));
    if (Number.isFinite(retryAfter) && retryAfter > 0) until = Math.max(until, now + retryAfter * 1000);
    until = Math.min(until, now + 60 * 60 * 1000);
    await setLocal({ fbPrefillUpdateLimitedUntil: until });
    if (cached) return { release: cached.release, checkedAt: cached.checkedAt, cached: true };
    const mins = Math.max(1, Math.ceil((until - now) / 60000));
    throw new Error("GitHub 检查次数已用完，约 " + mins + " 分钟后恢复，请勿频繁点击");
  }
  await setLocal({ fbPrefillUpdateLimitedUntil: 0 });
  // 404 = 仓库还没有正式发布，按“暂无新版”处理，不报错
  if (resp.status === 404) {
    const record = { checkedAt: now, release: null };
    await setLocal({ fbPrefillUpdateCache: record });
    return { release: null, checkedAt: now, cached: false };
  }
  if (!resp.ok) throw new Error("GitHub 返回 " + resp.status + "，请稍后再试");

  const raw = await resp.json();
  let release = null;
  if (raw && !raw.draft && !raw.prerelease && typeof raw.tag_name === "string" &&
      raw.tag_name.length <= 100) {
    let url = RELEASE_PAGE;
    if (typeof raw.html_url === "string" && raw.html_url.length <= 2048) {
      try {
        const u = new URL(raw.html_url);
        if (u.origin === "https://github.com" &&
            u.pathname.startsWith("/bstbuku-ship-it/fb-page-profile-prefill/releases/")) url = u.href;
      } catch (_) { /* 用固定发布页 */ }
    }
    release = {
      tag: raw.tag_name,
      name: typeof raw.name === "string" ? raw.name.slice(0, 500) : "",
      body: typeof raw.body === "string" ? raw.body.slice(0, 20000) : "",
      url: url,
      publishedAt: typeof raw.published_at === "string" ? raw.published_at : ""
    };
  }
  const record = { checkedAt: now, release: release };
  await setLocal({ fbPrefillUpdateCache: record });
  return { release: release, checkedAt: now, cached: false };
}
