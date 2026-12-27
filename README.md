# 物理求真学会 · 网站

物理求真学会隶属于求真学会，在河南省实验中学开展活动，会长：王新博。学会以写文章为日常，理念是「求真，也求新」。

本仓库是学会的静态展示网站：介绍学会，收录会员的手写笔记（原稿影像与整理原文），并预留活动纪事与学会章程。整站为纯静态文件，无后端、无登录、无运行时外部依赖，当前托管于 Cloudflare Pages，也可直接部署到 GitHub Pages 或 Cloudflare Pages。

## 网站地址

| 地址 | 说明 |
| --- | --- |
| https://qzxh.pages.dev | **推荐优先使用** |
| https://qzph.pages.dev | **推荐优先使用**；`qzph` 由“求真（QiuZhen）”与“物理（Physics）”组合而成 |
| https://www.qzph.workers.dev | 备用地址，注意 `www.` 不可省略；开发者说明该地址在国内环境可能无法正常使用 |
| https://github.com/QiuZhenPh/physics-society | GitHub 仓库地址 |

推荐访问第一个或第二个地址；如果访问不稳定，再尝试第三个。

## 开发者留言

> 以下内容整理自开发者在群内发布的说明与补充，属于**开发者留言**，不是学会正式文本；网站现状与规划请以学会和会长后续审阅为准。

- 网站地址：`qzph.pages.dev`（`qzph` 是“求真 QiuZhen”与“物理 Physics”的组合）。由于站点在境外，网站可能不稳定；另有 `www.qzph.workers.dev`（`www` 不可省略），该地址在国内环境无法正常使用；现在也可以使用 `qzxh.pages.dev`。
- 仓库：`github.com/QiuZhenPh/physics-society`。
- 性质：这是一个以 AI 辅助编写、保存到 GitHub 并挂到 Cloudflare 的静态网页。
- 目的：以存放和展示笔记为第一目的，美观的形式其次；目前仍难以确保实际使用价值。
- 途径：希望以尽可能低的成本、最高的热情来实现，主要通过 AI 辅助编写网页代码，把笔记和代码保存到 GitHub 仓库，再利用 Cloudflare 的免费静态网页托管呈现。
- 上传笔记：要上传笔记，可以先发到群里，由开发者定期整理；如果愿意提供 GitHub 账号，也可以把该账号加为仓库的协作者自行上传；也可以提交 Issue（除此之外目前没有更好的方式）。
- 内容说明：由于时间、精力和前端能力有限，网页由大量 AI 辅助编写，难免存在疏漏，欢迎大家指出。网页中几乎所有文字内容都由 AI 代写，与学会的精神理念或实际情况有较大偏差；所有介绍内容仅作格式占位使用，之后会经会长审阅并按其指示修改，请勿参考。
- 待补充内容：活动纪事因尚未完成第一次学会学术分享，章程因尚未从会长处拿到正式文本，目前均待补充。
- 现阶段：网站仍处于建设初期，网页十分简陋，但发展前景不可估量；欢迎大家指出网页结构设计上的问题与漏洞，帮助进一步改进。
- 其他信息可以参考本仓库的 README。

## 网站内容

| 页面 | 路径 | 说明 |
| --- | --- | --- |
| 首页 | `index.html` | 学会简介、理念、笔记数据与精选笔记、活动预告 |
| 笔记馆 | `notes.html` | 按物理方向筛选、关键词搜索全部笔记 |
| 笔记展示页 | `note.html?note=<slug>` | 每份笔记的统一阅读页，通过地址中的 `slug` 指定笔记 |
| 活动纪事 | `activities.html` | 下一场活动、活动档案与影像位 |
| 学会章程 | `charter.html` | 章程正式文本待公布 |

### 笔记展示页怎么读

- 最上方是**笔记导读**（简介、亮点、摘要）；没有导读内容时整块不显示。
- 横向选择栏切换**「原文整理」/「原稿影像」**，原文整理在前。
- 左侧纵向栏随模式切换：原文模式显示**原文目录**，影像模式显示**影像目录**；栏最下方固定显示**笔记信息**（编号、作者、分类、手稿页数、原文状态）。
- 原稿影像按行文顺序大图陈列，点击可放大查看、切换上一页/下一页。
- 没有原文整理的笔记只显示「原稿影像」；没有导读、没有影像的笔记也能正常展示，不会报错。

## 如何添加笔记

**只需要原稿影像也可以添加。** `intro.json`（介绍）和 `note.md`（文字整理）都是可选的。

会员在 GitHub 网页端上传即可，**不需要在本地安装 Python，也不需要手动修改 `notes/index.json`**：提交到 `main` 分支后，GitHub Actions 会自动扫描 `notes/` 并重建笔记清单，稍等片刻刷新页面就能看到。

> 需要仓库的写权限。如果还不能直接提交，请联系管理员把你的 GitHub 账号添加为 Collaborator（Write 权限）；也可以 Fork 本仓库后提交 Pull Request。如果不方便直接上传，也可以把笔记发在群里由开发者代为整理，或提交 Issue。

### 1. 准备原稿影像

- 把每页影像**调正方向**，按行文顺序命名为 `01.jpg`、`02.jpg`、`03.jpg`……（两位数字，连续编号）。
- 同一页重复拍摄的照片只保留最清晰的一张。
- 推荐 JPG，长边不超过 1800 px；也支持 `.jpeg` / `.png` / `.webp`。
- 展示页按文件名顺序排列图片，请确认文字方向正常、页码与行文顺序一致。

### 2. 在 GitHub 网页端新建笔记目录

1. 打开仓库的 `notes/` 目录，点击 **Add file → Create new file**。
2. 在文件名输入框中填写 `notes/my-new-note/images/.gitkeep`（把 `my-new-note` 换成你的笔记目录名），点击 **Commit changes**。这一步只是先把目录建出来。
3. 进入刚建好的 `notes/my-new-note/images/` 目录，点击 **Add file → Upload files**，把 `01.jpg`、`02.jpg`……拖进去，点击 **Commit changes**。
4. 如果不再需要 `.gitkeep`，可以在网页端删除它；保留也不影响网站。

> 一次要上传很多张图片，或者想直接拖入整个文件夹，可以在仓库首页按键盘上的 `.` 打开 github.dev（网页版 VS Code），在左侧文件树里新建文件夹、拖入图片，再到左侧「源代码管理」提交。效果与网页端上传相同。

### 3. 可选：添加介绍文件 `intro.json`

在 `notes/<目录名>/` 下新建 `intro.json`，例如：

```json
{
  "no": "07",
  "title": "笔记标题",
  "subtitle": "一句话副标题",
  "author": "作者名",
  "category": "力学",
  "excerpt": "显示在笔记馆卡片上的摘要。",
  "overview": "第一段介绍。\n\n第二段介绍。",
  "highlights": ["亮点一", "亮点二", "亮点三"],
  "keywords": ["关键词一", "关键词二", "关键词三"],
  "featured": false
}
```

| 字段 | 说明 |
| --- | --- |
| `no` | 可选，两位编号（如 `"07"`）。不写则自动顺延分配下一个未使用的编号；编号决定排序与展示的 `NO.xx` |
| `title` | 笔记标题；不写时暂显示目录名 |
| `subtitle` | 一句话副标题，可留空 |
| `author` | 作者；不写时显示“待补充” |
| `authorBadge` | 可选的身份标记，如 `"会长"`；普通笔记留空或删除该字段 |
| `category` | 推荐使用 `力学`、`电磁学`、`光学`、`热学与统计物理`、`理论物理`；不写则归入“未分类” |
| `excerpt` | 卡片摘要；有 `excerpt` 时会作为导读显示 |
| `overview` | 笔记导读正文，`\n\n` 分段 |
| `highlights` | 导读亮点，建议 3 条 |
| `keywords` | 关键词数组，用于搜索与卡片标签 |
| `featured` | 设为 `true` 会优先出现在首页精选区（首页最多展示 3 篇） |

只放影像、暂时不写 `intro.json` 时，笔记馆卡片会先显示目录名、作者“待补充”、分类“未分类”，之后随时可以再补。

### 4. 可选：添加原文整理 `note.md`

在 `notes/<目录名>/` 下新建 `note.md`，使用 Markdown 书写，公式用 LaTeX：

- 行内公式：`$E=mc^2$`
- 独立公式块：

  ```markdown
  $$
  \oint \vec E\cdot \mathrm d\vec S=\frac{Q}{\varepsilon_0}
  $$
  ```

- 标题使用 `##` / `###`，会自动生成左侧原文目录。
- 开头可以用 `>` 写整理说明（会显示为“整理说明”提示框）。
- 不需要 `_讲解.md`；展示页只展示原文整理与原稿影像。

### 5. 等待自动更新

提交后打开仓库的 **Actions** 页面，可以看到「Run Python on Upload」工作流正在运行。完成后它会自动提交更新后的 `notes/index.json` 与 `assets/js/data-fallback.js`，刷新线上笔记馆即可看到新笔记。

### 删除笔记

- 删除整个 `notes/<目录名>/` 文件夹并提交（网页端需逐个删除文件，或按 `.` 打开 github.dev 直接删除整个文件夹）。
- Actions 会重新扫描 `notes/`，被删除的笔记会从清单、笔记馆列表、首页精选与离线回退数据中一并移除，旧链接会显示“没有找到这份笔记”。
- **不要只删除 `notes/index.json` 里的条目**：只要目录还在，下一次重建时它会被重新扫描回来。
- 只删除目录里的图片、保留目录，会留下一篇没有影像的笔记；要彻底删除请删整个目录。

### 缺少文件时的表现

| 缺少内容 | 页面表现 |
| --- | --- |
| 没有 `intro.json`，或其中没有 `overview` / `highlights` / `excerpt` | 不显示“笔记导读”整块与标题，直接从横向选择栏开始 |
| 没有 `note.md` | 不显示“原文整理”标签与面板，默认直接展示“原稿影像”及其影像目录 |
| 没有任何影像 | “原稿影像”区显示“原稿影像整理中”占位 |
| 某一页影像文件缺失或加载失败 | 该页显示“第 N 页影像暂缺 / 待补充”占位，不出现裂图；放大查看会自动跳过该页 |
| 目录不存在 / `slug` 写错 | 展示友好的“没有找到这份笔记”页面，并提供返回笔记馆按钮 |

### 注意事项

- 笔记目录名（`slug`）请使用英文小写、数字与连字符（如 `optics-phase-function`），不要用中文或空格；它同时是网页地址的一部分，发布后尽量不要改名。
- 原稿影像请务必在放入仓库前**调正方向并按行文顺序编号**；脚本只按文件名排序，不会自动旋转图片。
- 编号 `no` 请保持唯一；不写 `no` 会自动分配下一个可用编号。
- **不要手动编辑 `notes/index.json`**：它由 `scripts/rebuild_index.py` 自动生成，手动改动会在下一次 Actions 运行时被覆盖。
- `assets/js/data-fallback.js` 同样由脚本生成，用于 `file://` 本地预览回退，不需要手动修改。

## 自动重建与 GitHub Actions

仓库已配置 `.github/workflows/run-on-upload.yml`：

- 每次推送到 `main` 分支时自动运行 `python scripts/rebuild_index.py`；
- 脚本扫描 `notes/` 下所有笔记目录，生成新的 `notes/index.json`，并调用 `scripts/build_fallback.mjs` 更新 `assets/js/data-fallback.js`；
- 工作流会自动把更新后的文件提交回仓库（提交信息带 `[skip ci]`，不会循环触发）。

如果是复制或 Fork 出来的新仓库，请确认：

1. `Settings → Actions → General → Workflow permissions` 选择 **Read and write permissions**；
2. 如果使用 GitHub Pages 的 **Deploy from a branch** 方式部署，机器人提交后会自动重新发布；如果 Pages 的 Source 选择的是 **GitHub Actions**，需要把重建脚本与 Pages 部署放在同一个工作流里，否则机器人提交不会触发另一个工作流。

## 目录结构

```text
physics-society/
├─ index.html                 首页
├─ notes.html                 笔记馆
├─ note.html                  统一笔记展示页（通过 ?note=slug 指定笔记）
├─ activities.html            活动纪事
├─ charter.html               学会章程（正式文本待公布）
├─ README.md
├─ .github/workflows/
│  └─ run-on-upload.yml       上传后自动重建笔记清单
├─ assets/
│  ├─ css/                    样式
│  ├─ fonts/                  本地字体
│  ├─ img/favicon.svg
│  ├─ js/
│  │  ├─ site.js              导航、移动菜单、滚动显现、星野画布、求真轨道仪
│  │  ├─ motifs.js            笔记卡片图形（新笔记自动使用默认图形）
│  │  ├─ notes.js             笔记馆筛选、搜索、首页精选、数据统计
│  │  ├─ note.js              笔记展示页逻辑（含 Markdown/KaTeX 渲染与缺省容错）
│  │  └─ data-fallback.js     离线回退数据（由 scripts/build_fallback.mjs 生成）
│  └─ vendor/                 本地 KaTeX 与 markdown-it
├─ notes/
│  ├─ index.json              自动生成的笔记清单（不要手改）
│  └─ <slug>/                 每份笔记一个独立目录
│     ├─ intro.json           介绍与元信息（可选）
│     ├─ note.md              整理后的文字原文（可选）
│     └─ images/
│        ├─ 01.jpg            按行文顺序编号的原稿影像
│        └─ ...
└─ scripts/
   ├─ rebuild_index.py        扫描 notes/ 重建清单
   └─ build_fallback.mjs      生成 data-fallback.js
```

## 本地预览（可选）

会员日常上传不需要这一步；只有想在本机检查效果时才需要。

```bash
python -m http.server 8000
```

然后打开 `http://localhost:8000/`，行为与线上一致。

- 如果本地新增或修改了笔记，可以先运行 `python scripts/rebuild_index.py`（只依赖 Python 3 标准库）再预览；本机有 Node.js 时会顺带更新 `assets/js/data-fallback.js`。
- 直接双击 `index.html` 以 `file://` 打开也能阅读，但读取的是 `assets/js/data-fallback.js` 中的离线回退数据；本地新增笔记后未运行脚本时，离线预览不会包含最新改动。

## 部署

- **GitHub Pages**：`Settings → Pages → Build and deployment`，Source 选择 `Deploy from a branch`，分支选 `main`、目录选 `/ (root)`。
- **Cloudflare Pages**：连接本仓库，Framework preset 选 `None`，Build command 留空，Build output directory 填 `/`。
- 整站均为相对路径，放在 GitHub Pages 的子路径下也能正常访问。

## 其他内容维护

- 活动预告、活动档案与影像占位在 `activities.html` 中，目前主题、时间、地点、分享人均为“待定”；首页的活动预告片段在 `index.html` 的 `#activities` 区块。
- 学会章程目前为待公布占位，位于 `charter.html`；正式文本确定后替换对应内容即可。
- 联系方式、投稿渠道等尚未确定的信息在页面中统一标为“待补充”，可在各页面页脚搜索“待补充”替换。
