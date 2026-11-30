// 成为提灯人 预览页验收测试：截图 + 功能 + 无存储检查
const http = require("http"), fs = require("fs"), path = require("path");
const { chromium } = require("playwright");

const S = "/tmp/claude-0/-home-user/0e38e724-2a84-5088-b5a1-58f978bbb640/scratchpad";
const OUT = path.join(S, "shots_v11");
fs.mkdirSync(OUT, { recursive: true });
const types = { ".html": "text/html; charset=utf-8", ".css": "text/css", ".js": "text/javascript", ".png": "image/png", ".webp": "image/webp", ".jpg": "image/jpeg", ".txt": "text/plain", ".xml": "application/xml" };
const serve = (dir, port) => new Promise((r) => {
  const srv = http.createServer((req, res) => {
    let p = decodeURIComponent(req.url.split("?")[0]); if (p.endsWith("/")) p += "index.html";
    const f = path.join(dir, p);
    if (!f.startsWith(dir) || !fs.existsSync(f)) { res.writeHead(404); return res.end(); }
    res.writeHead(200, { "content-type": types[path.extname(f)] || "application/octet-stream" }); fs.createReadStream(f).pipe(res);
  }).listen(port, () => r(srv));
});

const log = [];
const check = (name, ok, detail = "") => { log.push(`${ok ? "通过" : "失败"} | ${name}${detail ? " | " + detail : ""}`); };

(async () => {
  const s1 = await serve(path.join(S, "work2/site/_site"), 8091);
  const s2 = await serve(path.join(S, "work2/site_url"), 8092);
  const browser = await chromium.launch();
  const BASE = "http://localhost:8091/lamp.html", BASE2 = "http://localhost:8092/lamp.html";

  const newPage = async (opts = {}) => {
    const ctx = await browser.newContext({ deviceScaleFactor: 2, acceptDownloads: true, ...opts });
    const page = await ctx.newPage();
    const reqs = [];
    page.on("request", (r) => reqs.push({ url: r.url(), method: r.method() }));
    const errs = [];
    page.on("pageerror", (e) => errs.push(String(e)));
    page.on("console", (m) => { if (m.type() === "error") errs.push(m.text()); });
    return { ctx, page, reqs, errs };
  };
  const shot = (page, name, full = false) => page.screenshot({ path: path.join(OUT, name), fullPage: full });

  // 1) 各宽度首屏
  for (const w of [320, 375, 390]) {
    const { ctx, page, errs } = await newPage({ viewport: { width: w, height: 760 }, isMobile: true, hasTouch: true });
    await page.goto(BASE);
    await shot(page, `m${w}-01-entry.png`, true);
    await page.click('button:text-is("开始亮灯")');
    await page.click('[data-step="2"] button:text-is("跳过")');
    await page.click('[data-step="3"] button:text-is("跳过")');
    await page.click("[data-light]");
    await page.waitForSelector("[data-after-lit].is-shown");
    await page.click('[data-step="4"] button:text-is("继续")');
    await page.fill("[data-name]", "小灯");
    await page.click('[data-step="5"] button:text-is("继续")');
    await shot(page, `m${w}-06-card.png`, true);
    const ov2 = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
    check(`${w}px 卡片页无横向滚动`, !ov2);
    await page.goto(BASE);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
    check(`${w}px 无横向滚动`, !overflow);
    check(`${w}px 无脚本错误`, errs.length === 0, errs.join("; "));
    await ctx.close();
  }
  {
    const { ctx, page } = await newPage({ viewport: { width: 1280, height: 900 } });
    await page.goto(BASE);
    await shot(page, `desk-01-entry.png`, true);
    await ctx.close();
  }

  // 2) 完整流程（390px，带称呼）
  {
    const { ctx, page, reqs, errs } = await newPage({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
    await page.goto(BASE);
    const visible = async () => page.$$eval(".lamp-step", (els) => els.filter((e) => getComputedStyle(e).display !== "none").map((e) => e.dataset.step));
    check("初始只显示第 01 步", JSON.stringify(await visible()) === '["1"]');
    await page.click("text=开始亮灯");
    await shot(page, "m390-02-breath.png", true);
    await page.click('[data-step="2"] button:text-is("跳过")');
    await shot(page, "m390-03-wishes.png", true);
    await page.click('[data-step="3"] button:text-is("继续")');
    await shot(page, "m390-04-before-lit.png");
    check("点灯前：后续文字隐藏", !(await page.isVisible("[data-after-lit]")));
    const glow0 = await page.$eval(".lamp-glow", (e) => getComputedStyle(e).opacity);
    await page.click("[data-light]");
    await page.waitForTimeout(400);
    const glowMid = await page.$eval(".lamp-glow", (e) => Number(getComputedStyle(e).opacity));
    await page.waitForTimeout(2600);
    const glow1 = await page.$eval(".lamp-glow", (e) => getComputedStyle(e).opacity);
    check("光晕渐亮（动画）", glow0 === "0" && glowMid > 0 && glowMid < 1 && glow1 === "1", `0→${glowMid.toFixed(2)}→${glow1}`);
    check("点灯后显示文字", await page.isVisible("[data-after-lit]"));
    await shot(page, "m390-04-after-lit.png");
    await shot(page, "m390-04-after-lit-full.png", true);
    // 返回上一步再前进
    await page.click("[data-back]");
    check("返回上一步可用", JSON.stringify(await visible()) === '["3"]');
    await page.click('[data-step="3"] button:text-is("继续")');
    await page.click('[data-step="4"] button:text-is("继续")');
    await page.fill("[data-name]", "小灯");
    await shot(page, "m390-05-name.png", true);
    await page.click('[data-step="5"] button:text-is("继续")');
    check("卡片不再另写品牌名与标语", await page.$$eval("[data-card] p", (ps) => ps.every((p) => !/ENLIGHTEN|以法为灯/.test(p.textContent))));
    check("卡片保留 Logo、提灯人、称呼、日期", await page.isVisible("[data-card] img") && (await page.textContent("[data-card] .card-title")).trim() === "提灯人");
    const hint = await page.textContent(".lamp-share-hint");
    check("分享提示可见且说明不含卡片图片", await page.isVisible(".lamp-share-hint") && hint.includes("网站介绍和链接") && hint.includes("不包含卡片图片"), hint);
    check("卡片显示称呼", (await page.textContent("[data-card-name]")) === "小灯" && await page.isVisible("[data-card-name]"));
    const d = new Date(); const ds = `${d.getFullYear()}年${d.getMonth() + 1}月${d.getDate()}日`;
    check("卡片显示本地日期", (await page.textContent("[data-card-date]")) === ds, ds);
    await shot(page, "m390-06-card-with-name.png", true);
    // 保存卡片
    const [dl] = await Promise.all([page.waitForEvent("download"), page.click("[data-save]")]);
    const png = path.join(OUT, "card-with-name.png");
    await dl.saveAs(png);
    const buf = fs.readFileSync(png);
    const w = buf.readUInt32BE(16), h = buf.readUInt32BE(20);
    check("保存卡片：下载 PNG", buf.slice(1, 4).toString() === "PNG" && w === 1080 && h === 1350, `${dl.suggestedFilename()} ${w}×${h}`);
    // 分享（无 Web Share → 显示可复制文字）
    await ctx.grantPermissions(["clipboard-read", "clipboard-write"], { origin: "http://localhost:8091" });
    await page.click("[data-share]");
    check("不支持 Web Share 时显示分享文字", await page.isVisible("[data-share-fallback]"));
    const st = await page.inputValue("[data-share-text]");
    check("分享文案为「佛法义理」，无「佛教」", st.includes("佛法义理") && !st.includes("佛教"));
    check("未设 SITE_URL 时不附网址", !/https?:/.test(st) && st.startsWith("我发现了") && st.endsWith("以法为灯 · 如实照见。"));
    check("提示正式网址未设定", (await page.textContent("[data-status]")).includes("正式网址设定后"));
    await page.click("[data-copy]");
    const clip = await page.evaluate(() => navigator.clipboard.readText());
    check("复制分享文字", clip === st);
    await shot(page, "m390-06-share-fallback.png", true);
    await page.click("text=继续 →");
    await shot(page, "m390-07-closing.png", true);
    // 无持久化
    const store = await page.evaluate(async () => ({
      ls: localStorage.length, ss: sessionStorage.length, ck: document.cookie,
      idb: indexedDB.databases ? (await indexedDB.databases()).length : -1,
    }));
    const cookies = await ctx.cookies();
    check("无 localStorage / sessionStorage", store.ls === 0 && store.ss === 0, JSON.stringify(store));
    check("无 Cookie、无 IndexedDB", store.ck === "" && cookies.length === 0 && store.idb === 0);
    const foreign = reqs.filter((r) => !r.url.startsWith("http://localhost:8091/") && !r.url.startsWith("blob:") && !r.url.startsWith("data:"));
    const nonGet = reqs.filter((r) => r.method !== "GET");
    check("无外部网络请求", foreign.length === 0, foreign.map((r) => r.url).join(", "));
    check("无上传（只有 GET 请求）", nonGet.length === 0);
    const withName = reqs.filter((r) => r.url.includes(encodeURIComponent("小灯")) || r.url.includes("小灯"));
    check("称呼未出现在任何请求中", withName.length === 0);
    log.push("本页全部请求：" + [...new Set(reqs.map((r) => r.url.replace("http://localhost:8091", "")))].join("  "));
    // 刷新即清空
    await page.reload();
    check("刷新后回到第 01 步", JSON.stringify(await visible()) === '["1"]');
    check("刷新后称呼清空", (await page.inputValue("[data-name]")) === "");
    check("流程无脚本错误", errs.length === 0, errs.join("; "));
    await ctx.close();
  }

  // 3) 无称呼卡片 + 桌面
  {
    const { ctx, page } = await newPage({ viewport: { width: 1280, height: 900 } });
    await page.goto(BASE);
    for (const s of ["开始亮灯"]) await page.click(`text=${s}`);
    await page.click('[data-step="2"] button:text-is("跳过")');
    await page.click('[data-step="3"] button:text-is("跳过")');
    await page.click("[data-light]");
    await page.waitForSelector("[data-after-lit].is-shown");
    await page.waitForTimeout(2500);
    await shot(page, "desk-04-after-lit.png", true);
    await page.click('[data-step="4"] button:text-is("继续")');
    await page.fill("[data-name]", "临时");
    await page.click('[data-step="5"] button:text-is("跳过")');
    check("「跳过」会清除已填称呼", !(await page.isVisible("[data-card-name]")));
    await shot(page, "desk-06-card-no-name.png", true);
    const [dl] = await Promise.all([page.waitForEvent("download"), page.click("[data-save]")]);
    await dl.saveAs(path.join(OUT, "card-no-name.png"));
    check("无称呼卡片可保存", fs.statSync(path.join(OUT, "card-no-name.png")).size > 10000);
    await ctx.close();
  }

  // 4) 减少动态效果
  {
    const { ctx, page } = await newPage({ viewport: { width: 390, height: 844 }, isMobile: true, reducedMotion: "reduce" });
    await page.goto(BASE);
    await page.click("text=开始亮灯");
    await page.click('[data-step="2"] button:text-is("跳过")');
    await page.click('[data-step="3"] button:text-is("跳过")');
    await page.click("[data-light]");
    const t = await page.evaluate(() => ({
      glow: getComputedStyle(document.querySelector(".lamp-glow")).opacity,
      trans: getComputedStyle(document.querySelector(".lamp-glow")).transitionDuration,
      after: document.querySelector("[data-after-lit]").classList.contains("is-shown"),
      anim: getComputedStyle(document.querySelector("[data-after-lit]")).animationName,
    }));
    check("减少动态：立即点亮，无过渡", t.glow === "1" && t.after && /^0s/.test(t.trans) && t.anim === "none", JSON.stringify(t));
    await shot(page, "m390-reduced-motion-lit.png");
    await ctx.close();
  }

  // 5) 设了 SITE_URL：Web Share 调用 + 网址来自配置
  {
    const { ctx, page } = await newPage({ viewport: { width: 390, height: 844 }, isMobile: true });
    await page.addInitScript(() => { window.__shared = null; navigator.share = async (d) => { window.__shared = d; }; });
    await page.goto(BASE2);
    await page.click("text=开始亮灯");
    await page.click('[data-step="2"] button:text-is("跳过")');
    await page.click('[data-step="3"] button:text-is("跳过")');
    await page.click("[data-light]");
    await page.waitForSelector("[data-after-lit].is-shown");
    await page.click('[data-step="4"] button:text-is("继续")');
    await page.click('[data-step="5"] button:text-is("继续")');
    await page.click("[data-share]");
    const shared = await page.evaluate(() => window.__shared);
    check("支持 Web Share 时调用系统分享", !!shared && shared.text.endsWith("\n\nhttps://tideng.example/"), shared ? JSON.stringify(shared.text.slice(-40)) : "未调用");
    check("调用系统分享时不显示备用框", !(await page.isVisible("[data-share-fallback]")));
    await ctx.close();
  }

  // 6) 关闭 JavaScript：全部步骤可读
  {
    const { ctx, page } = await newPage({ viewport: { width: 390, height: 844 }, javaScriptEnabled: false });
    await page.goto(BASE);
    const n = await page.$$eval(".lamp-step", (els) => els.filter((e) => getComputedStyle(e).display !== "none").length);
    check("关闭 JavaScript 时七步全部可读", n === 7, String(n));
    await ctx.close();
  }

  // 7) 回归：其他页面无脚本错误，且没有指向 lamp.html 的链接
  {
    const { ctx, page, errs } = await newPage({ viewport: { width: 390, height: 844 } });
    for (const p of ["index.html", "heart-sutra.html", "heart-sutra/05.html", "heart-sutra/11.html", "journal.html", "about.html"]) {
      await page.goto("http://localhost:8091/" + p);
      const links = await page.$$eval("a[href*='lamp']", (a) => a.length);
      check(`回归 ${p}：无 lamp 链接`, links === 0);
    }
    check("回归页面无脚本错误", errs.length === 0, errs.join("; "));
    await ctx.close();
  }

  await browser.close(); s1.close(); s2.close();
  fs.writeFileSync(path.join(OUT, "test-log.txt"), log.join("\n") + "\n");
  console.log(log.join("\n"));
})().catch((e) => { console.error(e); process.exit(1); });
