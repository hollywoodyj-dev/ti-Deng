// 《金刚般若波罗蜜经》专题规划（Phase 01 · 2026-11-29 · 依《第二部经典〈金刚经〉网站建设指令 Implementation Brief v1.0》）
//
// 本文件只记录目录结构，不包含任何经文或诠释内容：
//   - 四卷的卷名与篇数取自指令原文；
//   - 各篇标题一律留空（title: ""），由内容编辑方逐篇提供后再填写；
//   - 某一篇正式接入后，在 src/diamond-sutra/articles/ 新建对应文件（模板见 site/content-templates/），
//     目录会自动把「整理中」换成可点击的链接。没有文件的篇目不会出现链接。
//
// 页面状态规则与《心经》相同：placeholder / draft 一律 noindex，不进入 sitemap。

const CN = ["", "一", "二", "三", "四", "五", "六", "七", "八", "九"];
const cn = (n) => (n < 10 ? CN[n] : n < 20 ? "十" + CN[n % 10] : CN[Math.floor(n / 10)] + "十" + CN[n % 10]);

const volume = (no, title, count, unit, known = {}) => ({
  volume: no,
  slug: `volume-${String(no).padStart(2, "0")}`,
  url: `/diamond-sutra/volume-${String(no).padStart(2, "0")}.html`,
  label: `第${cn(no)}卷`,
  title,
  count,
  unit,
  slots: Array.from({ length: count }, (_, i) => ({
    n: i + 1,
    label: `第${cn(i + 1)}${unit}`,
    title: (known[i + 1] && known[i + 1].title) || "", // 待内容编辑方提供
    note: (known[i + 1] && known[i + 1].note) || "",   // 收稿状态（只是登记，不代表已接入）
  })),
});

const volumes = [
  volume(1, "佛陀时代、般若经典的形成与《金刚经》的思想脉络", 8, "章", {
    // DS-V01-C01：容熙 2026-11-29 在项目中提供全文（v1.0，新版审阅稿 new-manuscript，sourceVerified false，待审核）；
    //   原文逐字保存在 review/diamond-sutra/V01-C01/；Phase 02（容熙 2026-11-29 授权）已接入本地预览：articles/1-01.md
    1: { title: "佛陀所处的印度世界", note: "原稿已收到 · 待审核" },
    // DS-V01-C02：容熙 2026-11-29 在项目中提供全文（v1.0，新撰审阅稿 new-manuscript，sourceVerified false，待审核）；
    //   原文逐字保存在 review/diamond-sutra/V01-C02/；Phase 02.1（容熙 2026-11-30 授权）已接入本地预览：articles/1-02.md
    2: { title: "佛陀的根本发现：苦、缘起、无我与解脱", note: "原稿已收到 · 待审核" },
    // 第三章标题取自 DS-V01-C02 编辑资产记录「下一篇」；正文尚未提供，只作登记，不自动接入
    3: { title: "从早期佛教到大乘佛教：菩萨理想与般若智慧的兴起" },
  }),
  volume(2, "《金刚经》三十二分逐章现代诠释", 32, "分"),
  volume(3, "般若智慧的核心专题研究", 12, "篇"),
  volume(4, "《金刚经》的现代生活与修持", 10, "篇"),
];

export default {
  scripture: "diamond-sutra",
  total: volumes.reduce((s, v) => s + v.count, 0), // 62
  name: "金刚般若波罗蜜经",
  short: "《金刚经》",
  url: "/diamond-sutra.html",
  volumes,
  // 专题内的辅助页面（目前均为「整理中」占位页，noindex）
  pages: [
    { key: "guide", url: "/diamond-sutra/guide.html", title: "全经导读", desc: "阅读《金刚经》之前的整体导览" },
    { key: "original-text", url: "/diamond-sutra/original-text.html", title: "经典原文", desc: "经文底本与校勘说明" },
    { key: "glossary", url: "/diamond-sutra/glossary.html", title: "名相词汇", desc: "专题中出现的佛法名相" },
    { key: "references", url: "/diamond-sutra/references.html", title: "参考文献", desc: "经典版本、注疏与可查证的研究资料" },
  ],
  // 内容来源类型（front matter 的 sourceType 只能取以下值）
  sourceTypes: {
    "historical-manuscript": "历史原稿",
    "new-manuscript": "新撰原稿",
    "revised-manuscript": "修订原稿",
    "scripture-source": "经典原文",
  },
};
