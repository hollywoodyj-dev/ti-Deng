// 首页「精选阅读」：搜索、分类筛选与阅读弹窗。文章卡片已在 HTML 中渲染，脚本只做增强。
(() => {
  const cards = [...document.querySelectorAll("[data-sample]")];
  if (!cards.length) return;
  const input = document.getElementById("search");
  const empty = document.getElementById("empty");
  const filters = [...document.querySelectorAll(".filter")];
  let current = "全部";
  const render = () => {
    const q = (input.value || "").trim().toLowerCase();
    let shown = 0;
    cards.forEach((c) => {
      const ok = (current === "全部" || c.dataset.cat === current) && c.dataset.text.toLowerCase().includes(q);
      c.hidden = !ok; if (ok) shown++;
    });
    empty.hidden = shown > 0;
  };
  filters.forEach((b) => b.addEventListener("click", () => {
    current = b.dataset.cat;
    filters.forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
    render();
  }));
  input.addEventListener("input", render);
  document.getElementById("search-form").addEventListener("submit", (e) => { e.preventDefault(); render(); });

  const dlg = document.getElementById("reader");
  const box = document.getElementById("readerContent");
  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-open]");
    if (!b) return;
    const tpl = document.getElementById("tpl-" + b.dataset.open);
    box.replaceChildren(tpl.content.cloneNode(true));
    if (dlg.showModal) dlg.showModal(); else dlg.setAttribute("open", "");
  });
  document.getElementById("reader-close").addEventListener("click", () => dlg.close());
  dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); });
})();
