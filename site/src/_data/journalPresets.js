// 可复用的观心手札练习。文章 frontmatter 中写 journal.preset: <名称> 即可套用。
export default {
  // 「练习01｜照见五蕴」：2026-11-21 容熙提供的新版文字，逐字使用；正式归属第 05 篇。
  wuyun: {
    title: "练习01｜照见五蕴",
    lines: ["从一个烦恼，开始观照", "《心经》· 照见五蕴皆空"],
    // 新版为「只在当前页面编辑」：不自动保存、不读取本机存储。
    mode: "page",
    buttons: [
      { action: "clear", label: "清空", secondary: true },
      { action: "copy", label: "复制我的观心手札" },
    ],
    footer: "无需填写全部内容，也没有标准答案。",
    note: "练习内容只在当前页面编辑；需要留存时请自行复制到私人笔记。这里的五蕴观察属于现代教学辅助，不等同于已证得五蕴皆空。",
    // 读者以前保存的草稿不删除：v0.4 旧 key 与 v0.5 第 05 篇 key 都保留，可在观心手札页查看、导出或清除。
    legacyKey: "tideng-heart-reflection-v1",
    blocks: [
      { name: "situation", label: "第一步｜回到一个真实的生活情境", hint: "选择最近发生的一件小事，不需要从最痛苦的经历开始。" },
      { heading: "第二步｜观察五蕴如何在经验中呈现" },
      { grid: [
        { name: "form", label: "色｜身体与物质条件", hint: "身体有什么反应？当时的环境如何？" },
        { name: "feeling", label: "受｜苦、乐、不苦不乐", hint: "当下的感受是愉快、不舒服，还是平淡？" },
        { name: "perception", label: "想｜辨认与表象", hint: "我如何辨认和理解当时的人事物？" },
        { name: "volition", label: "行｜意图与心理造作", hint: "我产生了什么意图、冲动或习惯性反应？" },
        { name: "consciousness", label: "识｜分别了知", hint: "当时有哪些视觉、听觉或意识活动？" },
      ] },
      { name: "conditions", label: "第三步｜观照因缘", hint: "这些经验依赖哪些条件产生？当条件改变时，感受和想法是否也会变化？" },
      { name: "action", label: "第四步｜将智慧带回生活", hint: "此刻，我可以作出什么更清明、慈悲且负责任的回应？" },
    ],
  },
};
