# 《金刚经》Phase 01 验收报告：目录架构、模板、路由、本地预览

2026-11-29 · 依《第二部经典〈金刚经〉网站建设指令 Implementation Brief v1.0》
本阶段到此停止，等待内容编辑方审核。没有发布、没有 push、没有 deploy。

## 1. 基线检查

| 项目 | 结果 |
| --- | --- |
| Git | **没有 Git 仓库**，所以没有 branch、commit hash 或 working tree 可记录。改用文件指纹作基线：改动前对 `src/`、配置与依赖锁共 59 个文件做 SHA-256，存为 `src-before.sha`，改动后为 `src-after.sha` |
| Eleventy | 3.1.7（package-lock 锁定），Node 22。构建在临时副本中 `npm ci` 后进行（项目文件夹不能放 node_modules），只把《金刚经》相关的输出复制回 `site/_site/` |
| 构建配置 | `eleventy.config.js`：Nunjucks + Markdown，`.html` 网址，全站相对链接，八段结构 / 原稿章节模式（sectionMap） |
| 《心经》结构 | 专题页 `/heart-sutra.html`，导读 `/heart-sutra/guide.html`，文章 `/heart-sutra/01.html`～`16.html`（源文件 `src/heart-sutra/articles/NN.md`）；版式 `layouts/article.njk`（专为《心经》写死：系列名、collection、手札 key） |
| 共享组件 | `layouts/base.njk`（页眉导航、页脚、robots）、`layouts/page.njk`、`partials/journal.njk`、`assets/css/main.css`、`assets/js/journal.js`、`_data/site.js`（导航） |
| 发布治理 | 《心经》：`status` 非 `reviewed` 一律 noindex、无结构化数据、不进 sitemap；sitemap 只在设置 SITE_URL 时生成 |
| 已有《金刚经》页面 | 已存在 `/diamond-sutra.html`（预留页，noindex），内容是一张首版阅读示范卡「《金刚经》：应无所住而生其心」（samples.json）。入口：经典藏书阁第二行（已链到该页）、首页「经典藏书阁」卡片文字提到《金刚经》 |
| 治理冲突 | 没有发现禁止新增页面的规则。为避免冲突，**没有改任何共享组件**（见第 2 节） |

## 2. 新增及修改文件

新增（全部在 `site/` 下）：

- `src/_data/diamondSutra.js`：四卷规划数据（卷名、篇数取自指令原文；62 个篇位标题全部留空）
- `src/diamond-sutra/volume.njk`：一个模板自动生成四个卷目录页
- `src/diamond-sutra/guide.njk`、`original-text.njk`、`glossary.njk`、`references.njk`：「整理中」占位页
- `src/diamond-sutra/articles/articles.11tydata.js`：未来文章的共同设置（网址、收录规则）。目前**没有任何文章文件**
- `src/_includes/layouts/diamond-article.njk`：《金刚经》文章阅读版式（新文件，不改《心经》的 article.njk）
- `content-templates/diamond-sutra-article.md`：编辑用的文章模板（放在 src 外，不会被构建成页面）

修改：

- `src/diamond-sutra.njk`：预留页改为专题目录首页。原有示范卡与「专题筹备中」提示原样保留。改前版本：`diamond-sutra.njk.before-phase01`

未修改：《心经》16 篇、全经导读、`article.njk`、`base.njk`、`page.njk`、`journal.njk`、`main.css`、`journal.js`、`site.js`（导航）、`eleventy.config.js`、`library.njk`、首页。

## 3. 目录树

```
site/
├── content-templates/diamond-sutra-article.md   编辑模板（不构建）
└── src/
    ├── _data/diamondSutra.js                     四卷 · 62 篇位
    ├── _includes/layouts/diamond-article.njk     文章版式
    ├── diamond-sutra.njk                         专题首页
    └── diamond-sutra/
        ├── guide.njk                             全经导读（整理中）
        ├── original-text.njk                     经典原文（整理中）
        ├── glossary.njk                          名相词汇（整理中）
        ├── references.njk                        参考文献（整理中）
        ├── volume.njk                            → 四个卷目录页
        └── articles/
            └── articles.11tydata.js              （文章由编辑方逐篇加入，如 2-03.md）
```

指令建议的 `volume-0N/index.md + articles/` 每卷一套文件夹，没有照搬：现有项目是「一个 articles 文件夹 + 数据驱动目录」，四个卷页用一个模板生成，避免重复架构。

## 4. 路由

指令建议用 `/diamond-sutra/guide/` 这类斜线网址；本站一律用 `.html` 网址（为了能双击本地预览、任意子目录部署），所以按项目规则改为：

| 指令建议 | 实际 |
| --- | --- |
| `/diamond-sutra/` | `/diamond-sutra.html`（沿用已有网址，经典藏书阁链接不用改） |
| `/diamond-sutra/guide/` | `/diamond-sutra/guide.html` |
| `/diamond-sutra/original-text/` | `/diamond-sutra/original-text.html` |
| `/diamond-sutra/volume-01/` ～ `04/` | `/diamond-sutra/volume-01.html` ～ `volume-04.html` |
| `/diamond-sutra/glossary/` | `/diamond-sutra/glossary.html` |
| `/diamond-sutra/references/` | `/diamond-sutra/references.html` |
| （文章） | `/diamond-sutra/volume-0N/NN.html`，例如第二卷第 3 篇 `/diamond-sutra/volume-02/03.html` |

## 5. 四卷目录内容

| 卷 | 卷名（指令原文） | 篇位 | 篇位称呼 |
| --- | --- | --- | --- |
| 第一卷 | 佛陀时代、般若经典的形成与《金刚经》的思想脉络 | 8 | 第一章～第八章 |
| 第二卷 | 《金刚经》三十二分逐章现代诠释 | 32 | 第一分～第三十二分 |
| 第三卷 | 般若智慧的核心专题研究 | 12 | 第一篇～第十二篇 |
| 第四卷 | 《金刚经》的现代生活与修持 | 10 | 第一篇～第十篇 |

62 个篇位都显示「整理中」，是**不可点击**的方块（没有链接）。某篇的文件加入后，目录自动变成可点链接并显示状态。没有批量生成空白文章页。

## 6. 本地构建测试

- 正式状态构建：通过，无错误，共 36 个文件（原 28 + 新 8）。
- 模板测试（只在临时副本中，**没有放入项目**）：用编辑模板生成 3 个只含【待提供】的测试文件，验证：文章页能生成；八段结构与目录正常；手札为「只在当前页面编辑」（data-mode="page"，只有复制、清空）；复制开头三行；上一篇 / 下一篇跨篇位正确；卷目录只把已有文件显示为链接；首页计数「已接入 3 篇」。
- 9 张截图（桌面 1280、手机 390 与 320）没有页面错误，没有横向滚动。

## 7. 《心经》未被修改的验证

- 源文件：改动前后 SHA-256 对比，唯一变化是 `src/diamond-sutra.njk`，其余都是新增文件。《心经》16 篇、导读、共享版式、CSS、JS、导航、配置的指纹完全相同。
- 构建输出：改动前后两次构建的 `_site` 逐字节对比，除 `diamond-sutra.html` 与新增的 `diamond-sutra/` 外**全部相同**（包括 `heart-sutra/01～16.html`、`heart-sutra.html`、首页、藏书阁、lamp）。

## 8. draft / noindex / sitemap

- 9 个新页面（首页、4 卷、4 个辅助页）全部输出 `<meta name="robots" content="noindex">`。
- 用测试网址 SITE_URL 构建 sitemap：正式状态下 sitemap 共 7 条，**没有任何《金刚经》网址**，与改动前相同。
- 文章收录规则比《心经》更严：`status: reviewed` + `sourceVerified: true` + `editorialReviewed: true` + `noindex: false` **四项同时满足**才可收录。测试：四项齐全的测试页进入 sitemap 并输出结构化数据；只差 `sourceVerified` 的测试页仍是 noindex、不进 sitemap。
- 公开导航没有改动（《金刚经》仍只经由「经典藏书阁」进入）。
- 不需要为本地预览解除任何保护：noindex 不影响本地浏览。

## 9. 未解决的问题与需要确认的决策

1. **第二卷三十二分的分名**：昭明太子三十二分分名（法会因由分第一……）是否由内容编辑方提供并核对底本后填入？目前只显示「第一分」～「第三十二分」，没有自行填写。
2. **第一、三、四卷各篇标题**：等待内容编辑方提供。
3. **经典原文底本**：鸠摩罗什译本（首版示范卡已写明）是否定为底本？底本、CBETA 版本与标点由编辑方提供后再接入。
4. **手札复制开头**：《金刚经》文章暂定为「提灯 · THE ENLIGHTEN」/「《金刚经》第二卷 · 第三分｜主题」/「提灯 · 观心手札」，请确认格式。
5. **经典藏书阁那一行文字**：仍写「现代诠释专题 · 预留 / 筹备中」，没有改（不动已有页面）。是否改为例如「四卷 · 规划 62 篇 · 建设中」？
6. **页面上新加的结构性小标题**（非佛法内容，请过目）：「阅读入口」「四卷目录」「名相与文献」「一句经文的阅读示范」，以及四个辅助页的一行说明（例如「经文底本与校勘说明」）。
7. **已有小问题（改版前就存在）**：旧预留页的示范卡上方有一个空白方框（隐藏的搜索框被全站 CSS 显示出来）。我只在本页加了 `display:none` 修掉，没有改共享 CSS；《心经》以外的其他页面是否也有这个问题，可由负责显示修正的线程一并检查。
8. **没有 Git 仓库**：建议正式建立仓库，之后每阶段可以用 commit / diff 验收。

9. **第一卷第一章原稿（DS-V01-C01）是否接入？** 容熙 2026-11-29 贴出的全文已逐字保存到 `review/diamond-sutra/V01-C01/`，在第一卷目录登记为「原稿已收到 · 待审核」（new-manuscript，sourceVerified false，不可点击，未接入）。接入前要决定的问题（17 处第三方图片、地图 / favicon 残留、14 个链接带 `utm_source=chatgpt.com` 等）见同一文件夹的《收稿登记与接入前问题》。第二章标题取自它的编辑资产记录，只登记标题。

截图在同一文件夹的 `screenshots/`。名称以 `TEST-` 开头的两张是用只含【待提供】的测试文件拍的文章版式，测试文件没有放入项目。
