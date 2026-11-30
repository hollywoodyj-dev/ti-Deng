# 提灯 · THE ENLIGHTEN 网站（v0.5 架构版）

以法为灯 · 如实照见

本目录是在 v0.4 原型基础上建立的正式网站架构。v0.4 原型原样保存在 `../prototype-v0.4/`，可随时对照或回退。

## 一、技术方案

- **Eleventy（11ty）静态站点生成器**：文章用 Markdown 书写，构建后输出纯 HTML/CSS，没有前端框架。
- 页面在服务器端就已生成完整 HTML，搜索引擎可以直接读到正文，对 SEO 友好。
- 不加载网络字体和第三方脚本，手机端打开快。
- 全站使用相对链接：构建结果可以部署在任何静态托管上，也可以直接双击本地 HTML 预览。
- 唯一的依赖是 Eleventy 本身（锁定 3.1.7 版本）。

## 二、文件结构

```
site/
├── eleventy.config.js            构建设置；文章八段结构的定义也在这里
├── package.json
├── src/
│   ├── _data/
│   │   ├── site.js               网站名称、导航、正式域名
│   │   └── samples.json          首页「精选阅读」四篇示范（从 v0.4 逐字迁移）
│   ├── _includes/
│   │   ├── layouts/base.njk      全站外框：页眉导航、页脚、SEO 标签
│   │   ├── layouts/page.njk      栏目页
│   │   ├── layouts/article.njk   《心经》文章阅读页（目录、进度、上一篇/下一篇）
│   │   └── partials/journal.njk  观心手札互动表单
│   ├── index.njk                 首页
│   ├── library.njk               经典藏书阁
│   ├── heart-sutra.njk           《心经》专题与 16 篇目录
│   ├── heart-sutra/guide.njk     全经导读（v0.4 的 heart-sutra.html 逐字迁移）
│   ├── heart-sutra/articles/     ★ 16 篇文章，01.md ～ 16.md
│   ├── diamond-sutra.njk         《金刚经》专题（预留）
│   ├── history.njk               佛教历史与思想
│   ├── practice.njk              佛法智慧与日常实践
│   ├── journal.njk               观心手札总览（本机草稿管理）
│   ├── about.njk                 关于提灯
│   ├── lamp.njk                  成为提灯人 · 亮灯仪式（阶段 A，draft/noindex，未加入导航）
│   └── assets/                   CSS、JS、官方 Logo（原图 + 压缩版）
└── _site/                        构建结果（自动生成，部署这个文件夹）
```

## 三、本地运行

需要安装 Node.js 18 或更新版本。

```bash
cd site
npm install        # 第一次运行时安装
npm start          # 启动预览，浏览器打开 http://localhost:8080
npm run build      # 生成正式文件到 _site/
```

不想安装 Node.js 时，也可以直接打开随附的 `tideng-site-build.zip` 解压后的 `index.html` 浏览。

## 四、如何加入一篇正式文章

1. 打开 `src/heart-sutra/articles/` 中对应篇号的文件，例如 `03.md`。
2. 在文件顶部填写：
   - `status`：`draft`（文字初稿）或 `reviewed`（已审核）。
   - `title`、`subtitle`、`passage`（本篇对应经句）等。
3. 把每节下面的 `【待提供】` 换成正文。**八个小节标题保持不变**：
   `经典原文`、`现代语言解释`、`历史与思想背景`、`传统佛教义理`、`现代生活诠释`、`核心认识`、`提灯 · 观心手札`（旧写法 `观心手札` 也能识别）、`经典依据与延伸阅读`。
   少写了某一节时，构建日志会提醒。
4. 经典原文可以用 `>` 开头写成引文块，会显示为经文样式。
   - **原稿章节模式**：如果原稿有自己的章节结构（例如第01篇的七节），不必机械拆成八段。在 frontmatter 写 `sectionMap`，把原稿每个 `##` 标题对应到模块锚点（`original`、`plain`、`context`、`doctrine`、`life`、`insight`、`journal`、`sources`，或自定义如 `why`）。页面保留原稿标题与顺序，本篇目录按原稿生成，并以小字标注每节所属模块；观心手札表单插在对应 `journal` 的那一节。没有单独成节的模块会在构建日志中列出，供编辑审核。
5. 观心手札练习题写在文件顶部的 `journal.blocks` 里（参考 `01.md`～`07.md` 的写法；分组和小标题的写法见 `src/_data/journalPresets.js`）。不填时，页面会显示一个「自由书写」输入框。可复用的练习用 `journal.preset` 套用，例如第 05 篇的 `preset: wuyun`（照见五蕴）。
   - **参考文献链接**：正文里以 `http://` 或 `https://` 开头的完整网址会自动变成可点击链接，原文文字不变；也可以写成 `[文献名称](网址)`。没有核实过的网址不要补写。
6. 运行 `npm run build`。专题目录、上一篇/下一篇、进度点都会自动更新。

### 文章状态与搜索引擎收录（网站规范）

**有正文，不等于已经完成内容审核。** 文章是否公开收录，只由 `status` 决定，构建时自动执行：

| status | 网站阅读 | 搜索引擎收录 | sitemap.xml |
| --- | --- | --- | --- |
| `placeholder` | 显示「本节内容待提供」占位提示 | 不收录（`noindex`） | 不列入 |
| `draft` | 内部预览，页首显示「文字初稿 · 待审核」编辑说明 | 不收录（`noindex`） | 不列入 |
| `reviewed` | 正式公开阅读 | 可收录，并附结构化数据 | 列入 |

同一规则也适用于「全经导读」页（`src/heart-sutra/guide.njk`）：它目前仍是编辑初稿，已设 `noindex: true`，审核完成后删除这一行即可。

只有当一篇文章完成「经文准确、历史可考、义理有据、诠释清晰」四项审核后，才把 `status` 改为 `reviewed` 并重新构建。

## 五、观心手札与隐私

- 不需要注册，不向任何服务器发送内容。
- 草稿只在用户勾选时保存到当前浏览器的 localStorage，每篇文章各自一份。
- 取消勾选会立即删除本页草稿，并记住「不保存」的偏好。
- 支持复制、导出 TXT、打印空白模板、清空；总览页可以导出或清除本机全部手札。
- 「照见五蕴」练习的正式位置是第 05 篇；全经导读页保留练习预览，并附前往第 05 篇的链接。
- v0.4 原型中已写的「照见五蕴」草稿（旧 key `tideng-heart-reflection-v1`）会单次迁移：只有第 05 篇还没有新草稿时，才读取旧草稿并保存到新位置，旧 key 不会被主动删除。用户在第 05 篇点「清空记录」或关闭本地保存时，新旧两份会一起删除，避免残留。
- 每篇文章各自保存，互不共用。
- **「只在当前页面编辑」模式**（`journal.mode: page`）：第02、03、05篇按原稿采用此模式，不自动保存、不读取本机存储，只提供复制与清空，按钮文字与提示语取自原稿（写在 frontmatter 的 `journal.buttons`、`footer`、`note`）。读者以前保存的草稿不会被删除，仍可在「观心手札」页查看、导出或清除。
- **原稿自带练习**：在 `journal` 里逐字写入原稿步骤（`mode: page`）。`copyHead`（开头几行）与 `copyEmpty`（未填写时显示的文字）决定「复制」的格式，样式按创办人提供的第05篇示例。`alsoPreset` 可在原稿练习下方再附一个既有练习，例如第05篇在九步练习下方附「照见五蕴」（锚点 `#wuyun`，全经导读链接到这里）。
- **迁移的限制（已实测）**：浏览器的本地存储按「来源」隔离，旧草稿只有在同一浏览器、同一来源下才能自动带入。在 Chromium 中实测：旧版与新版都以本地文件（`file://`）打开时，迁移成功；旧版以本地文件打开、新版以网址打开时，无法读取。Safari、Firefox 对本地文件的隔离更严格，可能无法迁移。第 05 篇的手札下方已加入提示，请读者在旧版页面用「复制手札」或「下载 TXT」保存后粘贴。由于 v0.4 从未公开上线，实际受影响的只有曾在本机测试过原型的人。

## 六、部署

构建命令 `npm run build`，发布目录 `_site`。以下任一平台都可以免费托管：

- **Cloudflare Pages / Netlify / Vercel**：连接代码仓库后，填入上面的构建命令和发布目录即可。
- **GitHub Pages**：把 `_site` 的内容推送到 Pages 分支，或使用 GitHub Actions 构建。
- **任何普通主机**：把 `_site` 文件夹里的所有文件上传到网站根目录。

### 正式域名（SITE_URL）

正式部署前必须设置域名，然后重新构建。设置后会生成：每页的 canonical 链接、使用完整网址的 `sitemap.xml`（只收录有正文的页面）、`robots.txt` 中的 sitemap 地址、社交分享图片地址，以及 404 页的完整网址链接。

- 托管平台（Cloudflare Pages / Netlify / Vercel）：在项目的「环境变量」里添加 `SITE_URL`，值例如 `https://tideng.org`（结尾不要加 `/`）。
- 本机（macOS / Linux）：`SITE_URL=https://tideng.org npm run build`
- 本机（Windows PowerShell）：`$env:SITE_URL="https://tideng.org"; npm run build`
- 也可以直接把域名写进 `src/_data/site.js` 的 `url`。

未设置时，构建会显示提醒，并且**不生成** sitemap.xml 和 canonical 链接，以免产生无效的相对地址。本地预览不受影响。

### 404 页

未设置域名时，404 页使用相对链接，本地双击预览和子目录部署都能用；设置域名后改用完整网址，这样在任何层级的错误网址下都能正确返回首页。

## 七、设计约定

- 官方 Logo 不重新生成、不替换。`assets/img/` 中的 768 / 1200 像素版本只是同一张原图按比例缩小，用于加快手机加载。
- 配色沿用 v0.4：米白纸张 `#f7f4ec`、墨绿 `#293b38`、柔和金 `#a07a43`。金色比原型略深一点，让小字更容易看清。
- 无障碍：跳到正文链接、语义化地标、键盘焦点样式、减少动态效果偏好、表单标签与提示关联。

## 标识图片

- `src/assets/img/tideng-logo-official.*`：官方原图（含纸张背景），保持原样不动，作为备份；og:image 与 favicon 仍使用原图 jpg。
- `src/assets/img/tideng-logo-transparent*.png / .webp`：由官方原图去除纸张背景得到的透明版（未重绘、未改动图形与文字），用于首页主视觉、关于提灯与《心经》页面标识。
