// 提灯 · 全站小脚本：阅读进度条、本篇目录高亮。无第三方依赖。
(() => {
  const bar = document.getElementById("read-progress");
  if (bar) {
    const article = document.querySelector(".content") || document.body;
    let ticking = false;
    const update = () => {
      const r = article.getBoundingClientRect();
      const total = r.height - window.innerHeight;
      const done = Math.min(1, Math.max(0, -r.top / (total > 0 ? total : 1)));
      bar.style.width = (done * 100).toFixed(1) + "%";
      ticking = false;
    };
    addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
    addEventListener("resize", update);
    update();
  }

  const links = [...document.querySelectorAll(".toc a[href^='#']")];
  if (links.length && "IntersectionObserver" in window) {
    const map = new Map(links.map((a) => [a.getAttribute("href").slice(1), a]));
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          links.forEach((a) => a.classList.remove("active"));
          const a = map.get(e.target.id);
          if (a) a.classList.add("active");
        }
      });
    }, { rootMargin: "-20% 0px -70% 0px" });
    map.forEach((_, id) => { const el = document.getElementById(id); if (el) io.observe(el); });
  }
  // 第三批 R10（2026-12-01）：阅读页浮动手札按钮在手机上向下滚动时隐藏，向上滚动或接近页尾时显示
  const fab = document.querySelector(".float-journal[data-autohide]");
  if (fab && window.matchMedia) {
    const mq = window.matchMedia("(max-width: 780px)");
    let lastY = window.scrollY, pending = false;
    const onScroll = () => {
      pending = false;
      const y = window.scrollY;
      const nearEnd = window.innerHeight + y >= document.documentElement.scrollHeight - 80;
      if (!mq.matches || nearEnd || y < 120) fab.classList.remove("is-hidden");
      else if (y > lastY + 6) fab.classList.add("is-hidden");
      else if (y < lastY - 6) fab.classList.remove("is-hidden");
      lastY = y;
    };
    addEventListener("scroll", () => { if (!pending) { pending = true; requestAnimationFrame(onScroll); } }, { passive: true });
    addEventListener("resize", onScroll);
  }
})();
