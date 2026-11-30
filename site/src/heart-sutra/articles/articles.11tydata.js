// 《心经》系列文章的共同设置：版式、网址、搜索引擎收录策略
export default {
  layout: "layouts/article.njk",
  seriesTotal: 16,
  permalink: (data) => `/heart-sutra/${String(data.number).padStart(2, "0")}.html`,
  eleventyComputed: {
    seoTitle: (data) => (data.title ? data.title : `第 ${String(data.number).padStart(2, "0")} 篇（待提供）`) + "｜《心经》现代诠释",
    // 收录规则（网站规范）：只有 status 为 reviewed 的文章允许搜索引擎收录并进入 sitemap。
    // placeholder（正文待提供）与 draft（初稿，内部预览）一律 noindex，且不进入 sitemap。
    noindex: (data) => data.status !== "reviewed",
    description: (data) =>
      data.description ||
      (data.title
        ? `《心经》现代诠释系列第 ${data.number} 篇：${data.title}`
        : `《心经》现代诠释系列第 ${data.number} 篇（正文待提供）`),
    jsonld: (data) =>
      data.status !== "reviewed"
        ? null
        : {
            "@context": "https://schema.org",
            "@type": "Article",
            headline: data.title,
            inLanguage: "zh-CN",
            isPartOf: { "@type": "CreativeWorkSeries", name: "《心经》现代诠释" },
            position: data.number,
            publisher: { "@type": "Organization", name: "提灯 · THE ENLIGHTEN" },
          },
  },
};
