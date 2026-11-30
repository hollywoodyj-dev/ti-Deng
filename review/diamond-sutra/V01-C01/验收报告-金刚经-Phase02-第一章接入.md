# 《金刚经》Phase 02 验收报告：第一卷第一章《佛陀所处的印度世界》接入本地预览

2026-11-29 · 依容熙《Phase 02｜第一卷第一章正文接入指令》
状态：只做了本地构建与预览。没有 push、deploy，也没有公开发布。完成后已暂停，等待内容编辑审核。

## 1. 本地预览页面与截图

- 网页编辑稿：`site/src/diamond-sutra/articles/1-01.md`
- 构建结果：`site/_site/diamond-sutra/volume-01/01.html`（网址 `/diamond-sutra/volume-01/01.html`）。解压或打开 `site/_site/` 后可以直接双击本地预览。第一卷目录 `/diamond-sutra/volume-01.html` 的第一章已变成可点击的链接，第二、三章仍然只登记标题。
- 截图在 `screenshots/` 文件夹：
  - 桌面 1280：页首 `desk-top`、缘起流程 `desk-flow`、五阶段示意 `desk-five-stages`、手札 `desk-journal`、第一卷目录 `desk-volume-01`
  - 手机 390：全页 `m390-full`、一节 `m390-era`、三位神祇卡 `m390-veda-deities`、四瓦尔纳表 `m390-varna-table`、业 / 轮回 / 解脱三卡 `m390-karma-cards`、八正道与三学 `m390-eightfold`、缘起六步 `m390-flow`、五阶段 `m390-five-stages`、手札 `m390-journal`（填写测试中）、参考文献 `m390-sources`
  - 手机 320：页首 `m320-top`

## 2. 原稿与网页编辑稿的差异

- 原稿存档 `DS-V01-C01.original.md` 没有改动（文件修改时间仍为收稿时 16:33 UTC；现已把两份原稿的 SHA-256 记在 `../originals.sha256`，以后可随时比对）。
- 逐行差异：`DS-V01-C01.diff`（unified diff，原稿 → 网页编辑稿正文）。
- 文字保留检查：把原稿每一行（每个表格的每一格）去掉 Markdown 符号后，逐条到构建好的页面文字里查找。找不到的 58 条**全部**属于下面「排版清理」中列出的删除项。序言、十四节、经文引文、现代释义、表格、参考文献、七道观照题和观心偈都完整保留。

### A. 排版清理（不涉及义理）

| # | 位置 | 处理 |
| --- | --- | --- |
| 1 | 页首 | 「提灯 · THE ENLIGHTEN」「金刚般若波罗蜜经现代诠释」「第一卷｜……」「以法为灯 · 如实照见」改由网站统一模板显示（页首栏目行、页脚标语），不再重复。标题「第一章　佛陀所处的印度世界」改为：栏目行显示「第一卷 · 第一章」，标题显示「佛陀所处的印度世界」，英文标题作为副标题 |
| 2 | 所有 `##` / `###` 标题 | 去掉 `**` 粗体符号（网站标题样式本来就是加粗的） |
| 3 | 表格 | 只把列宽空格对齐整理掉，单元格文字没有改 |
| 4 | 二节 三位神祇 | 改为三张文字知识卡（名称 + 原稿说明） |
| 5 | 三节 四瓦尔纳 | 原稿把第一行当表头。改为有表头的四行表格，**表头「瓦尔纳｜传统规范中的描述」是新加的**，请确认措辞；下方的历史限定说明照原样保留 |
| 6 | 六节 `## Karma` 等三个标题 | 原稿把它们写成二级标题，会被当成正文主章节。改为三张概念卡（Karma 业 / Saṃsāra 轮回 / Mokṣa · Nirvāṇa 解脱／涅槃），不进本篇目录 |
| 7 | 七节 八正道与戒定慧 | 改为三张卡（慧 / 戒 / 定），图说保留 |
| 8 | 八节 缘起六步 | 改为纵向流程（6 步），图说「此图为现代心理觉察示例……」保留 |
| 9 | 十节 思想发展 | 改为纵向五阶段流程，第五阶段下列出两部经典；「非单线历史发展」的限定句保留 |
| 10 | 十二节 手札 | 「## 我的观心手札」不再作为正文章节，改成手札表单的标题；「第一卷 · 第一章」作为副行；七道观照题进入表单（标签为「观照 01｜标题」，提示文字为原稿问题）；原稿按钮文字「复制我的观心手札」和说明句保留；观心偈在表单之后，标注「提灯原创 · 非佛经原文」照原样保留 |
| 11 | 文末 | 「# 提灯 / THE ENLIGHTEN / 以法为灯 · 如实照见」品牌块由模板显示；祝愿句「愿智慧不成为新的执着，愿慈悲不成为新的身份。」保留，作为引文块显示在文末 |
| 12 | 编辑资产记录 | 整张表与「本次编辑说明」移到编辑文件的 front matter（`editorialRecord`），不向读者显示 |

### B. 按指令增加的文字（请审核措辞）

| # | 位置 | 新增 | 依据 |
| --- | --- | --- | --- |
| 1 | 手札说明句末尾 | 「（刷新或关闭页面后，填写内容不会保留。）」 | 指令四「刷新后不保存，明确告知读者」 |
| 2 | 手札计数 | 「已填写 0/7（只计算已填写的题数，不代表修行进度）」 | 指令四「允许显示 0/7，但不解释为修行进度」 |
| 3 | 三节表头 | 「瓦尔纳｜传统规范中的描述」 | 指令三「规范化为有表头的四行表格」 |
| 4 | 页面状态 | 「文字初稿 · 待审核」「新撰原稿」两个标签，以及「编辑说明：本篇尚未完成审核……」提示条 | 版式自动显示（draft 状态） |

### C. 内容修订

没有。正文义理、观点和经典引语一个字都没有改；「佛教」与「佛法」按原样保留。

## 3. 删除或替换的图片、地图、链接

**第三方图片（17 处，全部不显示）**：原稿中都是 `images.openai.com/static-rsc-4/…` 链接。

| 节 | 图片说明文字（原稿） |
| --- | --- |
| 一 | List Of 16 Mahajanapadas…（Careerindia）；Rajgir: On Hallowed Ground；Lumbini, Nepal… |
| 二 | painting; album｜British Museum（阿耆尼）；File:Tiruchchirappalli painting Indra…（Wikimedia Commons）；painting; album｜British Museum（伐楼那） |
| 四 | The Chandogya Upanishad…（HUA）；Dharma Sutras…（Shastra Deep）；Upanishads – Read All 108…（Vedapath） |
| 七 | パキスタン(9) 断食するブッダ（Le Chèvrefeuille）；Ancient India…（Book of World History）；File:Gautama Buddha first sermon in Sarnath.jpg（Wikimedia Commons） |
| 十四 C | Greater Magadha…（Exotic India Art）；What the Buddha Thought…（Indian books and Periodicals）；The Penguin History of Early India…（Bindass Books）；The Origin of Buddhist Meditation（Alexander Wynne）；The Sociology of Early Buddhism |

**地图与网页残留（全部清理）**：一节 `canvas`、🪷 ×4、🏛️ ×3、「Use two fingers to move the map」「Use ctrl + scroll to zoom the map」；孤立数字「9」（一节）、「6」（四节）、「73+1」（四节）、「6」（七节）；四节 favicon 图片 `google.com/s2/favicons?domain=https://wiswo.org`；十二节 `&#x20;` 编码；十四节 C「出版社章节预览」。

**七个地点的文字地理说明：没有做。** 原稿的地图只留下 7 个图标，没有写出任何地点名称，我没办法在不自行补写的情况下把它改成文字。地图说明句「佛陀生平与弘法活动相关地点的现代地理位置示意，并非当时的政治疆域复原图。」暂不显示（存档与编辑文件注释里都保留）。请内容编辑方提供七个地点，再补成文字说明。

**链接追踪参数（14 处，已删除）**：十四节 A 表的 13 个 suttacentral.net 链接（dn1、dn2、mn22、mn26、mn36、mn49、mn63、mn98、sn12.15、sn22.59、sn36.21、sn56.11、an6.63）和 1 个 `cbetaonline.dila.edu.tw/zh/T0235`，只去掉 `?utm_source=chatgpt.com`，网址其余部分不变。我没有联网逐个打开测试，是否可以访问会放进 Phase 03 核校。

**无法解析的引用占位符**：原稿中没有 `{turn…}` 一类占位符（已全文搜索）。

## 4. 需要进一步核校的经典引文与学术文献（Phase 03 清单）

**经典引语与经号**

1. 《经集·婆罗门经》Vāseṭṭha Sutta，Snp 3.9 / MN 98：巴利偈「Nā jaccā brāhmaṇo hoti…」的拼写（原稿首字作 Nā）与对应偈号；现代释义。
2. AN 6.63「Cetanāhaṃ, bhikkhave, kammaṃ vadāmi.」及中文释义。
3. SN 36.21（尸婆迦经）：感受生起的多种原因。
4. MN 26 圣求经（阿罗逻迦兰、郁陀迦罗摩子的巴利拼写）；MN 36 大萨遮迦经。
5. SN 56.11 转法轮经：中道与八正道；「Madhyamā Pratipad」梵文写法。
6. 缘起偈「此有故彼有，此起故彼起；此无故彼无，此灭故彼灭」：对应《杂阿含经》具体经号与原文用字。
7. SN 22.59 无我相经；SN 12.15 迦旃延氏经（参考表列出，正文未直接引用）。
8. DN 1 梵网经、MN 49 梵天请经、MN 63 小摩罗迦经（毒箭喻）、MN 22 蛇喻经（筏喻）。
9. DN 2 沙门果经：六师的汉译名与巴利名对照，以及各自思想倾向的概括。
10. 《金刚经》引语对照 T235：「凡所有相，皆是虚妄」「应无所住而生其心」「法尚应舍，何况非法」「知我说法，如筏喻者，法尚应舍，何况非法」，以及「无我相、无人相、无众生相、无寿者相」。
11. 《唱赞奥义书》6.8.7「Tat Tvam Asi」、《广林奥义书》1.4.10「Aham Brahmāsmi」的出处编号。
12. 四吠陀名称与梵文转写；Ṛta、Yajña、Varṇa、Jāti、Mahājanapada 等术语。

**历史与学术判断**

13. 佛陀年代「公元前六至前五世纪前后」的表述。
14. 十六大国，以及摩揭陀、憍萨罗、跋耆与佛陀活动的关系。
15. 《奥义书》形成年代与佛陀的先后关系。
16. 《金刚经》形成时间与般若经典发展脉络（第十节五阶段示意）。
17. 「奥义书」一词「近坐」的传统解释。

**参考文献（需核对出版信息与页码）**

18. Patrick Olivelle, *The Early Upaniṣads*（1998）
19. Johannes Bronkhorst, *Greater Magadha*（2007）：原稿图片说明写作「Studies in the Cultures of Early India」，正文写作「Studies in the Culture of Early India」，需确认书名。
20. Richard Gombrich, *What the Buddha Thought*（2009）
21. Romila Thapar, *Early India: From the Origins to AD 1300*（2002）
22. Alexander Wynne, *The Origin of Buddhist Meditation*（2007）
23. Roderick S. Bucknell, *Reconstructing Early Buddhism*（2022）
24. Xinru Liu（2017）, Early Buddhism, *Oxford Research Encyclopedia of Asian History*
25. Lars Fogelin（2015）, *An Archaeological History of Indian Buddhism*
26. 十四节 A 表 14 个链接的可访问性（去掉参数后）

## 5. 七步观心手札功能测试（Chromium，手机 390）

| 测试 | 结果 |
| --- | --- |
| 七道题目 | 7 个输入框，标签与提示和原稿一致 |
| 计数 | 初始「已填写 0/7」，填 3 题后显示 3，清空后回到 0；显示在「第一卷 · 第一章」之后 |
| 复制 | 剪贴板内容开头三行为「提灯 · THE ENLIGHTEN / 《金刚经》第一卷 · 第一章｜佛陀所处的印度世界 / 提灯 · 观心手札」，空行之后是每题标签加答案，没填的题写「未填写」；状态提示「已复制到剪贴板」 |
| 清空 | 确认后 7 题全部清空 |
| 刷新 | 刷新后内容不保留 |
| 存储 | 整个测试过程 `localStorage` 没有任何写入（setItem 调用 0 次，键为空）；没有网络提交 |
| 页面错误 | 0 |

## 6. 《心经》与共享组件没有受到影响

- 源文件指纹对比（以 Phase 01 开始前为基线）：《心经》16 篇、全经导读、`article.njk`、`base.njk`、`page.njk`、`journal.njk`、`main.css`、`journal.js`、`site.js`、`eleventy.config.js`、首页、藏书阁全部没有变化。
- 构建输出逐字节对比：除 `diamond-sutra.html` 与 `diamond-sutra/` 以外，`_site` 全部相同（包括 `heart-sutra/01～16.html`）。
- 本阶段改动的只有《金刚经》自己的文件：新增 `articles/1-01.md`；`_data/diamondSutra.js` 更新收稿登记；`layouts/diamond-article.njk` 增加一个「手札插入位置」机制（正文有 `<div data-journal-slot></div>` 时，表单插在该处，用来让观心偈排在手札之后）。0/7 计数是写在本篇正文里的一小段页面脚本，没有新增共享 JS 或 CSS。

## 7. 构建、链接、noindex、sitemap

| 项目 | 结果 |
| --- | --- |
| 本地构建 | 通过，37 个文件，无错误。构建日志提示本篇采用原稿章节模式，属于正常提示 |
| noindex | 页面输出 `<meta name="robots" content="noindex">` |
| 结构化数据 | 不输出（ld+json 为 0） |
| sitemap | 用测试网址 SITE_URL 构建：共 7 条，**没有任何《金刚经》网址** |
| 发布保护 | status: draft、sourceVerified: false、editorialReviewed: false、noindex: true 四项都保持；按 Phase 01 规则，四项同时满足公开条件才会收录，noindex 只是其中一道 |
| 站内链接 | 18 个，全部能找到对应文件；本篇目录 15 个锚点全部有效 |
| 外部链接 | 14 个（13 个 suttacentral.net、1 个 cbetaonline），都不带追踪参数 |
| 残留检查 | 页面中 utm / openai / favicon / `&#x20;` / canvas / `<img>` 都是 0 |
| 手机 | 390 与 320 宽度都没有横向滚动 |

## 8. 需要确认的事项

1. 七个地点：请提供名称，以便改成文字地理说明（目前地图和说明句都没有显示）。
2. 四瓦尔纳表头「瓦尔纳｜传统规范中的描述」的措辞。
3. 计数文字「已填写 0/7（只计算已填写的题数，不代表修行进度）」与刷新提示的措辞。
4. 八节「五蕴与自我施设的义理示意。中央的「我」……」：原图不在粘贴内容里，现在只有图说，文中提到的「中央」没有对应的图。要保留原句、另做一个五蕴文字模块，还是改写图说？
5. 第二章（DS-V01-C02）已逐字存档并登记，没有接入。是否按同样的 Phase 02 规则接入？接入前问题见 `../V01-C02/收稿登记与接入前问题-DS-V01-C02.md`。
6. 版本管理：建议先建立 Git 仓库，再进入逐章编辑（Phase 03 之前）。做法是把 `site/` 建成私有仓库，以当前状态作为第一个提交（标签例如 `heart-sutra-locked`），之后每章一个分支或提交，这样任何修订都可以单独回滚。需要你在 GitHub 建一个空仓库并告诉我，我再接上去；在你授权之前不会推送任何东西。
