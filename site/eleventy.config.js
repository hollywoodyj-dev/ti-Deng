import path from "node:path";
import site from "./src/_data/site.js";

/**
 * 《心经》等专题文章的固定八段结构。
 * 文章 Markdown 中用「## 标题」书写这八个小节，构建时会自动：
 *   1. 为每节加上固定锚点（便于目录跳转、分享链接）；
 *   2. 把每节包成一张阅读卡片；
 *   3. 在「观心手札」一节末尾插入互动练习表单；
 *   4. 若缺少某节，在构建日志中提醒编辑。
 */
export const ARTICLE_SECTIONS = [
  { title: "经典原文", id: "original" },
  { title: "现代语言解释", id: "plain" },
  { title: "历史与思想背景", id: "context" },
  { title: "传统佛教义理", id: "doctrine" },
  { title: "现代生活诠释", id: "life" },
  { title: "核心认识", id: "insight" },
  { title: "提灯 · 观心手札", id: "journal", aliases: ["观心手札"] }, // 2026-11-21 改名；旧标题「观心手札」仍可识别
  { title: "经典依据与延伸阅读", id: "sources" },
];

const PLACEHOLDER_MARK = "<p>【待提供】</p>";

export default function (eleventyConfig) {
  // 上线提醒：未设置正式域名时，不生成 sitemap.xml，也不输出 canonical 链接
  eleventyConfig.on("eleventy.before", () => {
    if (!site.url) console.warn("[提灯] 未设置 SITE_URL：本次构建不生成 sitemap.xml 与 canonical 链接（本地预览可忽略；正式部署前请设置）。");
  });

  // 静态资源原样复制
  eleventyConfig.addPassthroughCopy({ "src/assets": "assets" });

  // 文章正文按原样渲染：Markdown 不经过模板引擎，避免正文中的符号被误解析
  eleventyConfig.setTemplateFormats(["njk", "md"]);

  // 相对路径：让站点既能部署在任意子目录，也能直接双击 HTML 本地预览
  eleventyConfig.addFilter("rel", (target, pageUrl) => {
    if (!target || /^(https?:|mailto:|#)/.test(target)) return target;
    const [p, hash] = target.split("#");
    const from = (pageUrl || "/").endsWith("/") ? pageUrl || "/" : path.posix.dirname(pageUrl);
    let to = p.endsWith("/") ? p + "index.html" : p;
    let r = path.posix.relative(from, to) || path.posix.basename(to);
    return hash !== undefined ? `${r}#${hash}` : r;
  });

  eleventyConfig.addFilter("pad2", (n) => String(n).padStart(2, "0"));
  eleventyConfig.addFilter("absUrl", (p, base) => (base ? base.replace(/\/$/, "") + p : p));
  eleventyConfig.addFilter("isoDate", (d) => (d instanceof Date ? d.toISOString().slice(0, 10) : d));
  eleventyConfig.addFilter("whereEq", (arr, key, val) => (arr || []).filter((x) => key.split(".").reduce((o, k) => (o ? o[k] : undefined), x) === val));
  eleventyConfig.addFilter("published", (arr) => (arr || []).filter((x) => x.data.status !== "placeholder"));
  eleventyConfig.addFilter("json", (v) => JSON.stringify(v));

  // 《心经》系列，按篇号排序
  eleventyConfig.addCollection("heartSutra", (api) =>
    api.getFilteredByGlob("src/heart-sutra/articles/*.md").sort((a, b) => a.data.number - b.data.number)
  );

  // 解析文章的 <h2> 小节。
  // 默认：标题须为八个固定模块名，自动获得固定锚点。
  // 原稿章节模式（frontmatter 设 sectionMap）：保留原稿自己的章节标题与顺序，
  //   sectionMap 把原稿标题对应到模块锚点（如 journal、sources），页面以小字标注所属模块。
  const resolveSections = (html, sectionMap) => {
    const parts = String(html).split(/(?=<h2[\s>])/);
    const lead = parts[0].startsWith("<h2") ? "" : parts.shift();
    let n = 0;
    const sections = parts.map((chunk) => {
      n++;
      const m = chunk.match(/^<h2[^>]*>([\s\S]*?)<\/h2>/);
      const titleHtml = m ? m[1].trim() : "";
      const title = titleHtml.replace(/<[^>]+>/g, "").trim();
      const mappedId = sectionMap ? sectionMap[title] : null;
      const def = ARTICLE_SECTIONS.find((s) => (mappedId ? s.id === mappedId : s.title === title || (s.aliases || []).includes(title)));
      const id = mappedId || (def ? def.id : `part-${n}`);
      return { chunk, title, titleHtml, def, id, body: chunk.replace(/^<h2[^>]*>[\s\S]*?<\/h2>/, "") };
    });
    return { lead: lead || "", sections };
  };

  eleventyConfig.addFilter("articleToc", (html, sectionMap) => {
    if (!sectionMap) return ARTICLE_SECTIONS;
    return resolveSections(html, sectionMap).sections.map((s) => ({ id: s.id, title: s.title }));
  });

  eleventyConfig.addFilter("sectionize", function (html, journalHtml, inputPath, subtitle, sectionMap) {
    let { lead, sections } = resolveSections(html, sectionMap);
    // 正文开头若只是重复 frontmatter 中的副标题（页首已显示），不再重复显示
    const plain = (t) => String(t || "").replace(/<!--[\s\S]*?-->/g, "").replace(/<[^>]+>/g, "").replace(/\s+/g, "");
    if (lead && subtitle && plain(lead) === plain(subtitle)) lead = "";
    let journalInserted = false;
    const out = sections.map(({ title, titleHtml, def, id, body }) => {
      body = body.replace(/<table>/g, '<div class="table-wrap" tabindex="0" role="region" aria-label="表格"><table>').replace(/<\/table>/g, "</table></div>");
      body = body.split(PLACEHOLDER_MARK).join(
        '<div class="pending" role="note"><strong>本节内容待提供</strong><span>正文将在审核后逐篇整合，此处不预先撰写。</span></div>'
      );
      if (id === "journal" && journalHtml) {
        body += journalHtml;
        journalInserted = true;
      }
      const idx = def ? ARTICLE_SECTIONS.indexOf(def) + 1 : null;
      const eyebrow = !def
        ? ""
        : sectionMap
          ? `<span class="eyebrow">${def.title}</span>`
          : `<span class="eyebrow">${String(idx).padStart(2, "0")} / ${def.id.toUpperCase()}</span>`;
      return `<section class="chapter" id="${id}" aria-labelledby="h-${id}">${eyebrow}<h2 id="h-${id}">${sectionMap ? titleHtml : def ? def.title : title}</h2>${body}</section>`;
    });
    if (sectionMap) {
      const unmapped = Object.keys(sectionMap).filter((k) => !sections.some((s) => s.title === k));
      if (unmapped.length) console.warn(`[提灯] ${inputPath} sectionMap 中的标题在正文里找不到：${unmapped.join("、")}`);
      const absent = ARTICLE_SECTIONS.filter((d) => !sections.some((s) => s.id === d.id)).map((d) => d.title);
      if (absent.length) console.log(`[提灯] ${inputPath} 采用原稿章节；未单独成节的模块：${absent.join("、")}`);
    } else {
      const missing = ARTICLE_SECTIONS.filter((d) => !sections.some((s) => s.id === d.id)).map((d) => d.title);
      if (missing.length) console.warn(`[提灯] ${inputPath} 缺少小节：${missing.join("、")}`);
    }
    if (journalHtml && !journalInserted) out.push(`<section class="chapter" id="journal">${journalHtml}</section>`);
    return (lead ? `<div class="article-lead">${lead}</div>` : "") + out.join("");
  });

  // 参考文献网址自动成为可点击链接（创办人 2026-11-22 决定）：只识别 http(s):// 开头的完整网址，不改动原稿文字
  //   网址后紧接中文或全角标点时，链接在该处结束（例如「…1011。之后」不会把「。之后」算进网址）
  eleventyConfig.amendLibrary("md", (md) => {
    md.set({ linkify: true });
    md.linkify.set({ fuzzyLink: false, fuzzyEmail: false, fuzzyIP: false });
    const CJK = /[\u3000-\u303f\u3400-\u9fff\uff00-\uffef]/;
    const trim = (m) => {
      if (!m) return m;
      const i = m.raw.search(CJK);
      if (i > 0) { m.lastIndex = m.index + i; m.raw = m.raw.slice(0, i); m.text = m.raw; m.url = m.raw; }
      return m;
    };
    const L = md.linkify, match = L.match.bind(L), atStart = L.matchAtStart ? L.matchAtStart.bind(L) : null;
    L.match = (t) => { const r = match(t); return r ? r.map(trim) : r; };
    if (atStart) L.matchAtStart = (t) => trim(atStart(t));
  });

  eleventyConfig.addGlobalData("articleSections", ARTICLE_SECTIONS);

  return {
    dir: { input: "src", includes: "_includes", data: "_data", output: "_site" },
    markdownTemplateEngine: false,
    htmlTemplateEngine: "njk",
  };
}
