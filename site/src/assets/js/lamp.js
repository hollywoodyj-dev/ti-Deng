// 成为提灯人 · 阶段 A 预览页脚本。无第三方依赖。
// 隐私：不使用 localStorage / sessionStorage / IndexedDB / Cookie，不发出任何网络请求（只读取本站 Logo 图片）。
// 称呼只存在于本页运行期间，刷新即清空；卡片在浏览器中本地生成。
(() => {
  const root = document.querySelector("[data-lamp]");
  if (!root) return;

  const $ = (sel) => root.querySelector(sel);
  const $$ = (sel) => [...root.querySelectorAll(sel)];
  const steps = $$(".lamp-step");
  const exit = $("[data-exit]");
  const status = $("[data-status]");
  const nameInput = $("[data-name]");
  const reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  const siteUrl = (root.dataset.siteUrl || "").trim();
  const history = [];
  let current = 1;

  // 浏览器有时会在返回页面时自动填回输入框，这里一律清空
  nameInput.value = "";

  const say = (msg) => { status.textContent = msg; };

  const show = (n, { push = true, focus = true } = {}) => {
    if (push && n !== current) history.push(current);
    current = n;
    steps.forEach((s) => s.classList.toggle("is-current", Number(s.dataset.step) === n));
    exit.classList.toggle("at-start", history.length === 0);
    say("");
    if (n === 6) fillCard();
    if (focus) {
      const h = $(`[data-step="${n}"] h2`);
      if (h) h.focus({ preventScroll: true });
      root.scrollIntoView({ block: "start", behavior: reduce ? "auto" : "smooth" });
    }
  };

  root.addEventListener("click", (e) => {
    const go = e.target.closest("[data-go]");
    if (go) {
      if (go.hasAttribute("data-clear-name")) nameInput.value = "";
      show(Number(go.dataset.go));
      return;
    }
    if (e.target.closest("[data-back]") && history.length) show(history.pop(), { push: false });
  });

  // ---------- 04 点灯 ----------
  const lightBtn = $("[data-light]");
  const after = $("[data-after-lit]");
  const before = $("[data-before-lit]");
  lightBtn.addEventListener("click", () => {
    if (lightBtn.classList.contains("is-lit")) return;
    lightBtn.classList.add("is-lit");
    lightBtn.setAttribute("aria-pressed", "true");
    const reveal = () => {
      before.hidden = true;
      after.classList.add("is-shown");
      const next = after.querySelector("button");
      if (next) next.focus({ preventScroll: true });
    };
    reduce ? reveal() : setTimeout(reveal, 1600);
  });

  // ---------- 06 卡片 ----------
  const today = () => {
    const d = new Date();
    return `${d.getFullYear()}年${d.getMonth() + 1}月${d.getDate()}日`;
  };
  const currentName = () => nameInput.value.trim().slice(0, 20);

  const fillCard = () => {
    const n = currentName();
    const el = $("[data-card-name]");
    el.textContent = n;
    el.hidden = !n;
    $("[data-card-date]").textContent = today();
  };

  const SERIF = '"Noto Serif SC", "Source Han Serif SC", "Songti SC", "STSong", "SimSun", "WenQuanYi Zen Hei", serif';
  const SANS = '"Helvetica Neue", Arial, "PingFang SC", "Microsoft YaHei", "WenQuanYi Zen Hei", sans-serif';

  const loadLogo = () => new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = root.dataset.logo;
  });

  // 字距：canvas 的 letterSpacing 并非所有浏览器支持，逐字绘制以保持一致
  const spaced = (ctx, text, cx, y, spacing) => {
    const chars = [...text];
    const widths = chars.map((c) => ctx.measureText(c).width);
    const total = widths.reduce((a, b) => a + b, 0) + spacing * (chars.length - 1);
    let x = cx - total / 2;
    ctx.textAlign = "left";
    chars.forEach((c, i) => { ctx.fillText(c, x, y); x += widths[i] + spacing; });
    ctx.textAlign = "center";
  };

  const drawCard = async () => {
    const W = 1080, H = 1350;
    const c = document.createElement("canvas");
    c.width = W; c.height = H;
    const ctx = c.getContext("2d");
    ctx.fillStyle = "#fffdf8"; ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = "#d7c9a9"; ctx.lineWidth = 3; ctx.strokeRect(30, 30, W - 60, H - 60);
    ctx.strokeStyle = "#e4ddd0"; ctx.lineWidth = 2; ctx.strokeRect(52, 52, W - 104, H - 104);

    const name = currentName();
    const logo = await loadLogo();
    const lw = 720, lh = Math.round(lw * logo.naturalHeight / logo.naturalWidth);
    // 版面整体垂直居中：Logo、提灯人、可选称呼、亮灯日期（v1.1：不再另写品牌名与标语，Logo 内已有）
    const gapLogo = 70, titleH = 110, nameH = name ? 90 : 0, dateH = 90;
    const blockH = lh + gapLogo + titleH + nameH + dateH;
    let y = Math.round((H - blockH) / 2);
    ctx.drawImage(logo, (W - lw) / 2, y, lw, lh);
    y += lh + gapLogo;

    ctx.textAlign = "center"; ctx.textBaseline = "alphabetic";
    ctx.fillStyle = "#293b38"; ctx.font = `600 100px ${SERIF}`;
    spaced(ctx, "提灯人", W / 2, y + 88, 30);
    y += titleH;

    if (name) {
      let size = 54;
      ctx.font = `${size}px ${SERIF}`;
      while (ctx.measureText(name).width > W - 240 && size > 30) { size -= 2; ctx.font = `${size}px ${SERIF}`; }
      ctx.fillText(name, W / 2, y + 66);
      y += nameH;
    }

    ctx.fillStyle = "#64716c"; ctx.font = `38px ${SERIF}`;
    ctx.fillText(`于 ${today()} 亮灯`, W / 2, y + 74);

    return new Promise((resolve, reject) => {
      try { c.toBlob((b) => (b ? resolve(b) : reject(new Error("toBlob"))), "image/png"); }
      catch (err) { reject(err); }
    });
  };

  $("[data-save]").addEventListener("click", async () => {
    say("正在生成卡片……");
    try {
      const blob = await drawCard();
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url; a.download = "提灯人卡.png";
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 4000);
      say("卡片已生成。若没有自动下载，可长按或截图保存。");
    } catch (err) {
      say("此环境无法生成图片（例如直接双击打开本地文件时）。请截图保存卡片。");
    }
  });

  // ---------- 分享 ----------
  const shareText = () => {
    const base = $("[data-share-template]").innerHTML.replace(/&amp;/g, "&").trim();
    const link = siteUrl ? siteUrl.replace(/\/+$/, "") + "/" : "";
    return link ? `${base}\n\n${link}` : base;
  };

  const showFallback = () => {
    const box = $("[data-share-fallback]");
    $("[data-share-text]").value = shareText();
    box.hidden = false;
  };

  $("[data-share]").addEventListener("click", async () => {
    const text = shareText();
    const note = siteUrl ? "" : "预览版：正式网址设定后，分享文字会附上网站链接。";
    if (navigator.share) {
      try {
        await navigator.share({ title: "提灯 · THE ENLIGHTEN", text });
        say(note);
        return;
      } catch (err) {
        if (err && err.name === "AbortError") { say(note); return; }
      }
    }
    showFallback();
    say(note);
  });

  $("[data-copy]").addEventListener("click", async () => {
    const ta = $("[data-share-text]");
    try {
      await navigator.clipboard.writeText(ta.value);
      say("分享文字已复制。");
    } catch (err) {
      ta.focus(); ta.select();
      let ok = false;
      try { ok = document.execCommand("copy"); } catch (e) { ok = false; }
      say(ok ? "分享文字已复制。" : "请长按文字框，选择「全选」后复制。");
    }
  });

  show(1, { push: false, focus: false });
})();
