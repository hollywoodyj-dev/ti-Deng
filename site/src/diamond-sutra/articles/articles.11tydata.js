// 《金刚经》专题文章的共同设置（Phase 01 · 2026-11-29）
// 本目录目前没有文章。内容编辑方提供原稿后，按 site/content-templates/diamond-sutra-article.md 新建文件，
// 文件名建议「卷号-篇号.md」，例如第二卷第 3 篇为 2-03.md。网址自动生成为 /diamond-sutra/volume-02/03.html。
//
// 收录规则（比《心经》更严格，四个条件同时满足才允许收录、进入 sitemap）：
//   status: reviewed  且  sourceVerified: true  且  editorialReviewed: true  且  noindex: false
// 其余情况一律 noindex、不输出结构化数据、不进入 sitemap。
const pad2 = (n) => String(n).padStart(2, "0");
const isPublic = (d) => d.status === "reviewed" && d.sourceVerified === true && d.editorialReviewed === true && d.noindex === false;

export default {
  layout: "layouts/diamond-article.njk",
  tags: ["diamondSutra"],
  scripture: "diamond-sutra",
  status: "draft",
  noindex: true,
  sourceType: "",
  sourceVerified: false,
  editorialReviewed: false,
  permalink: (data) => `/diamond-sutra/volume-${pad2(data.volume)}/${pad2(data.articleNumber)}.html`,
  eleventyComputed: {
    seoTitle: (data) => (data.title || `第${data.volume}卷 第 ${pad2(data.articleNumber)} 篇（待提供）`) + "｜《金刚经》现代诠释",
    noindex: (data) => !isPublic(data),
    description: (data) => data.description || (data.title ? `《金刚经》现代诠释 · 第${data.volume}卷：${data.title}` : `《金刚经》现代诠释 · 第${data.volume}卷（正文待提供）`),
    jsonld: (data) =>
      !isPublic(data)
        ? null
        : {
            "@context": "https://schema.org",
            "@type": "Article",
            headline: data.title,
            inLanguage: "zh-CN",
            isPartOf: { "@type": "CreativeWorkSeries", name: "《金刚经》现代诠释" },
            publisher: { "@type": "Organization", name: "提灯 · THE ENLIGHTEN" },
          },
  },
};
