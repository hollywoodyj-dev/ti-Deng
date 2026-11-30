// 全站设置。正式上线后把 url 改为正式域名（例如 https://tideng.org），
// 用于生成 canonical 链接、sitemap.xml 与社交分享图片地址。
export default {
  name: "提灯",
  nameEn: "THE ENLIGHTEN",
  motto: "以法为灯 · 如实照见",
  description: "提灯是开放的佛法经典与生命智慧公益学习平台。阅读经典、理解缘起、练习觉察。",
  url: process.env.SITE_URL || "",
  lang: "zh-CN",
  version: "v0.5 架构版（预览）",
  year: 2026,
  // 主导航：在现有导航基础上扩展
  nav: [
    { label: "《心经》", url: "/heart-sutra.html", key: "heart" },
    { label: "经典藏书阁", url: "/library.html", key: "library" },
    { label: "历史与思想", url: "/history.html", key: "history" },
    { label: "日常实践", url: "/practice.html", key: "practice" },
    { label: "观心手札", url: "/journal.html", key: "journal" },
    { label: "提灯社区", url: "/lamp.html", key: "community" }, // 2026-11-26 容熙要求加入口；暂时指向「成为提灯人」亮灯页
    { label: "关于提灯", url: "/about.html", key: "about" },
  ],
};
