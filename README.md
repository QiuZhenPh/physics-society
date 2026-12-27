# 物理求真学会 · 网站（星夜典藏版）

物理求真学会隶属于求真学会，在河南省实验中学开展活动。本目录是学会的静态展示网站，用于介绍学会理念、章程与展示会员笔记。会长：王新博。

整站为纯静态文件，无后端、无登录、无运行时外部依赖，可直接部署到 GitHub Pages / Cloudflare Pages。

> 本目录是**星夜典藏版**（深空墨蓝 + 香槟金 + 象牙白，衬线学术气质，首页含星野画布与求真轨道仪）。另有一份亮色平涂波普风版本作为备用，位于同级目录 `../physics-society-pop/`，两版互相独立、可分别部署。

## 页面

| 页面 | 路径 | 说明 |
| --- | --- | --- |
| 首页 | `index.html` | 星野 Hero 与求真轨道仪、学会简介与理念、精选笔记、活动预告 |
| 笔记馆 | `notes.html` | 按物理方向筛选、关键词搜索全部笔记 |
| 笔记展示页 | `note.html?note=<slug>` | **所有笔记共用的统一展示页**：最上方为笔记导读（无导读时不显示），其下横向选择栏切换「原文整理 / 原稿影像」；左侧栏随选择展示原文目录或影像目录，底部为笔记信息；原稿按行文顺序大图陈列，含灯箱 |
| 活动纪事 | `activities.html` | 下一场活动、活动档案位与影像位的预留区域 |
| 学会章程 | `charter.html` | 章程正式文本待公布，预留预计结构与文本状态位 |

设计上采用深空墨蓝底色、香槟金细线、象牙白文字与衬线标题；所有物理图形为手写 SVG，字体、KaTeX 与 Markdown 渲染器全部本地化。

## 目录结构

```text
physics-society/
├─ index.html                 首页
├─ notes.html                 笔记馆
├─ note.html                  统一笔记展示页（通过 ?note=slug 指定笔记）
├─ activities.html            活动纪事
├─ charter.html               学会章程（正式文本待公布）
├─ README.md
├─ assets/
│  ├─ css/                    样式（base / home / notes / activities / charter）
│  ├─ fonts/                  本地字体（Cormorant Garamond / JetBrains Mono，中文使用系统衬线/无衬线字体）
│  ├─ img/favicon.svg
│  ├─ js/
│  │  ├─ site.js              导航、移动菜单、滚动显现、星野画布、求真轨道仪
│  │  ├─ motifs.js            六套深色细线风格笔记图形
│  │  ├─ notes.js             笔记馆筛选、搜索、首页精选卡片
│  │  ├─ note.js              统一笔记展示页逻辑（含 Markdown/KaTeX 渲染与缺省容错）
│  │  └─ data-fallback.js     离线回退数据（由 scripts/build_fallback.mjs 生成）
│  └─ vendor/
│     ├─ katex/               本地 KaTeX（CSS、字体、JS）
│     └─ markdown-it/         本地 markdown-it 浏览器版
├─ notes/
│  ├─ index.json              全部笔记清单（笔记馆与展示页的数据源）
│  └─ <slug>/                 每份笔记一个独立目录
│     ├─ intro.json           介绍文件（可选）
│     ├─ note.md              识别整理的原文（可选）
│     └─ images/
│        ├─ 01.jpg            按行文顺序编号的原稿影像
│        ├─ 02.jpg
│        └─ ...
└─ scripts/
   ├─ rebuild_index.py        扫描 notes/ 重建清单（新增笔记时运行）
   └─ build_fallback.mjs      生成 data-fallback.js（供 file:// 本地预览）
```

## 当前笔记

| 编号 | 目录 | 标题 | 作者 | 方向 | 手稿 |
| --- | --- | --- | --- | --- | --- |
| NO.01 | `elasticity-continuum-mechanics` | 弹性体力学问题 | 晶晶 | 力学 | 6 页 |
| NO.02 | `coaxial-skin-effect` | 同轴电缆的趋肤效应与衰减常数 | Zero | 电磁学 | 3 页 |
| NO.03 | `optics-phase-function` | 光学——关于相位函数 | Xx | 光学 | 1 页 |
| NO.04 | `charged-line-equipotential` | 均匀带电直线的电势与共焦椭圆等势线 | Xx | 电磁学 | 1 页 |
| NO.05 | `boltzmann-entropy-chemical-equilibrium` | 玻尔兹曼熵的统计推导、理想气体热力学量与化学平衡 | 杨双赫 | 热学与统计物理 | 3 页 |
| NO.06 | `variational-principle-relativity` | 电磁场变分原理、相对论作用量与一维运动的反演问题 | 王新博（会长） | 理论物理 | 5 页 |

---

## 如何添加一份新笔记

**只有原稿影像也可以添加。** `intro.json`（介绍）和 `note.md`（文字原文）都是可选的：没有它们时，展示页会正常显示原稿大图，并在简介与原文位置给出友好占位，不会报错。

### 方式一：推荐（添加影像后运行一条命令）

#### 1. 准备原稿影像

- 把每页影像**调正方向**，按行文顺序重命名为 `01.jpg`、`02.jpg`、`03.jpg`……（两位数、连续编号）。
- 同一页重复拍摄的照片只保留最清晰的一张；不要放入重复页。
- 推荐 JPG，长边不超过 1800 px；也支持 `.jpeg` / `.png` / `.webp`（展示页统一按文件名顺序排列）。
- 建议先在本地查看一遍：文字方向正常、页码顺序与行文顺序一致。

#### 2. 新建笔记目录并放入影像

在 `notes/` 下新建一个英文短名目录（建议小写字母、数字、连字符，不要用中文或空格），把影像放进它的 `images/` 子目录：

```text
notes/
└─ my-new-note/              ← 目录名就是该笔记的 slug
   └─ images/
      ├─ 01.jpg
      └─ 02.jpg
```

此时不创建 `intro.json` 和 `note.md` 也可以。

#### 3. 重建清单

在仓库根目录执行：

```bash
python scripts/rebuild_index.py
```

脚本只依赖 Python 3 标准库。它会：

- 扫描 `notes/` 下所有笔记目录；
- 为没有指定编号的笔记自动顺延分配下一个 `NO.xx`；
- 统计 `images/` 中的影像并生成 `notes/index.json`；
- 如果本机有 Node.js，还会自动执行 `scripts/build_fallback.mjs` 更新 `assets/js/data-fallback.js`（用于 `file://` 直接打开时的离线预览；没有 Node 也不影响线上访问）。

执行后会看到类似输出：

```text
notes/index.json 已重建：7 篇笔记，21 页手稿
  NO.01  elasticity-continuum-mechanics  [intro / md / 6 images]
  ...
  NO.07  my-new-note  [2 images]
```

#### 4. 提交并推送

把新增目录以及更新后的 `notes/index.json`（以及 `assets/js/data-fallback.js`，如果有变化）一起提交即可。重新部署后，笔记馆会出现新卡片，展示页地址为：

```text
note.html?note=my-new-note
```

对于只有影像的笔记：

- 笔记馆卡片标题暂显示为目录名（slug），作者显示为“待补充”，分类显示为“未分类”；
- 卡片会出现在「全部」与自动生成的「未分类」筛选下；
- 详情页会按顺序大图展示所有原稿，并提示“暂无单独简介 / 仅手稿原件”。

### 方式二：手工编辑 `notes/index.json`（无法运行脚本时）

例如在 GitHub 网页端上传了 `notes/my-new-note/images/01.jpg`、`02.jpg` 后，打开 `notes/index.json`，在 `"notes": [ ... ]` 数组末尾追加一项（注意上一项结尾要有逗号）：

```json
{
  "no": "07",
  "slug": "my-new-note",
  "title": "待补充：笔记标题",
  "author": "待补充",
  "category": "未分类",
  "excerpt": "",
  "keywords": [],
  "pages": 2,
  "images": ["images/01.jpg", "images/02.jpg"],
  "hasIntro": false,
  "hasMarkdown": false,
  "featured": false
}
```

字段说明：

| 字段 | 说明 |
| --- | --- |
| `no` | 两位编号，决定排序与展示的 `NO.xx`；不要与已有笔记重复 |
| `slug` | 必须与 `notes/` 下的目录名完全一致 |
| `title` | 笔记标题；只放影像时可先写“待补充” |
| `author` | 作者；可写“待补充” |
| `category` | 建议使用现有方向之一：`力学`、`电磁学`、`光学`、`热学与统计物理`、`理论物理`；留空或写 `未分类` 也可以，会自动归入「未分类」筛选 |
| `excerpt` | 卡片摘要，可留空 |
| `keywords` | 关键词数组，可留空 |
| `pages` | 手稿页数，等于 `images` 的条目数 |
| `images` | 相对笔记目录的影像路径数组，按行文顺序排列，如 `["images/01.jpg", "images/02.jpg"]` |
| `hasIntro` | 是否存在 `intro.json`；没有就写 `false` |
| `hasMarkdown` | 是否存在 `note.md`；没有就写 `false` |
| `featured` | 是否在首页精选区优先展示（首页最多取 3 篇） |

手工编辑时请保持 JSON 合法（双引号、逗号、无尾随逗号）。保存后线上即可生效；本地 `file://` 直接打开时使用的是 `assets/js/data-fallback.js`，如需同步离线预览，可在本地运行 `node scripts/build_fallback.mjs`（或在本地起一个静态服务器预览）。

---

## 可选：补充介绍与文字原文

以后有时间再补充也可以，不会影响已有手稿的展示。

### 添加介绍文件 `intro.json`

在笔记目录下新建 `notes/<slug>/intro.json`：

```json
{
  "no": "07",
  "slug": "my-new-note",
  "title": "笔记标题",
  "subtitle": "一句话副标题",
  "author": "作者名",
  "authorBadge": "",
  "category": "力学",
  "excerpt": "显示在笔记馆卡片上的摘要。",
  "overview": "第一段介绍。\n\n第二段介绍。",
  "highlights": ["亮点一", "亮点二", "亮点三"],
  "keywords": ["关键词一", "关键词二", "关键词三"],
  "pages": 2,
  "featured": false
}
```

- `no` 写在这里可以固定编号；不写则脚本自动顺延。
- `authorBadge` 可写“会长”等身份标记，普通笔记留空或删除该字段。
- `overview` 中的 `\n\n` 会分成段落；`highlights` 建议 3 条，展示为三张小卡片。
- 如果希望出现在首页精选区，把 `featured` 设为 `true`（首页最多展示 3 篇）。
- 添加或修改后运行 `python scripts/rebuild_index.py`，脚本会把介绍信息同步进 `notes/index.json` 并设置 `hasIntro: true`。
- 如果手工维护 `notes/index.json`，请同时把标题、作者、分类、摘要、`hasIntro` 等同步到清单中（笔记馆卡片读取的是清单，详情页才会额外读取 `intro.json`）。

### 添加原文整理 `note.md`

在笔记目录下新建 `notes/<slug>/note.md`，使用 Markdown 书写，公式用 LaTeX：

- 行内公式：`$E=mc^2$`
- 独立公式块：

  ```markdown
  $$
  \oint \vec E\cdot \mathrm d\vec S=\frac{Q}{\varepsilon_0}
  $$
  ```

- 标题使用 `##` / `###`；开头可用 `>` 写整理说明（会显示为“整理说明”提示框）。
- 不需要 `_讲解.md`；本页只展示原文整理与原稿影像。
- 添加后运行 `python scripts/rebuild_index.py`（自动设 `hasMarkdown: true`），或手工把清单中的 `hasMarkdown` 改为 `true`。

### 缺少文件时的表现

| 缺少内容 | 页面表现 |
| --- | --- |
| 没有 `intro.json` 或其中没有 `overview` / `highlights` / `excerpt` | 不显示“笔记导读”整块与标题，直接从横向选择栏开始；有 `excerpt` 时会以摘要作为导读显示 |
| 没有 `note.md` | 不显示“原文整理”标签与面板，默认直接展示“原稿影像”及其影像目录；如同时没有影像则显示“原稿影像整理中”占位 |
| 没有任何影像 | “原稿影像”区显示“这份笔记的原稿影像还在整理中，稍后会补充到这里。” |
| 某一页影像文件缺失或加载失败 | 该页显示“第 N 页影像暂缺 / 待补充”占位，不出现裂图；灯箱自动跳过该页 |
| `slug` 不存在 | 展示友好的“没有找到这份笔记”页面，并提供返回笔记馆按钮 |

---

## 本地预览

### 推荐：起一个本地静态服务器

在仓库根目录执行：

```bash
python -m http.server 8000
```

然后打开 `http://localhost:8000/`。这种方式与线上行为一致（实时读取 `notes/` 下的文件）。

### 直接双击 `index.html`

页面内置了 `assets/js/data-fallback.js` 离线回退数据，直接 `file://` 打开首页、笔记馆和笔记展示页也能正常阅读。注意：如果之后新增或修改了笔记但没有运行 `scripts/rebuild_index.py` / `scripts/build_fallback.mjs`，`file://` 预览不会包含最新改动；线上（HTTP）不受影响。

## 部署到 GitHub / Cloudflare Pages

1. 把整个 `physics-society/` 目录（或仅静态运行所需的 `index.html`、`notes.html`、`note.html`、`activities.html`、`assets/`、`notes/`）推到 GitHub 仓库。
2. 在 Cloudflare Pages 中连接该仓库：
   - Framework preset：`None`
   - Build command：留空
   - Build output directory：`/`
3. 无需任何构建步骤，保存后即可访问。所有资源与链接均为相对路径，放在 GitHub Pages 的子路径下也能正常工作。
4. `scripts/` 只是维护脚本，页面运行不依赖它；不部署也不影响网站。

## 更新活动纪事与待填信息

- 活动预告、活动档案位与影像占位目前都在 `activities.html` 中，主题/时间/地点/分享人均为“待定”；首页的活动预告片段在 `index.html` 的 `#activities` 区块。活动确定后直接替换对应文字与占位块，需要放照片时在 `assets/` 下新建图片目录并替换占位元素即可。
- 学会章程目前为待公布占位，位于 `charter.html` 的 `.charter-doc` 中；正式章程文本确定后，替换 `.charter-doc__placeholder` 与预计结构列表，并同步更新侧栏状态与修订记录即可。
- 联系方式、投稿渠道等尚未确定的信息在页面中统一标为“待补充”，可在 `index.html`、`notes.html`、`note.html`、`activities.html`、`charter.html` 的页脚中搜索“待补充”统一替换。

## 注意事项

- 笔记目录名（slug）请使用英文小写、数字与连字符；它同时用于 URL 与目录名，改名后请同步修改 `notes/index.json` 中的 `slug` 与 `images` 路径（或直接运行脚本重建）。
- 原稿影像请务必在放入仓库前**调正方向并按行文顺序编号**；脚本只按文件名排序，不会自动旋转图片。
- 笔记编号 `no` 请保持唯一；如需固定编号，把 `no` 写进该笔记的 `intro.json`。
- 如果修改了 `notes/` 下的文件，记得运行一次 `python scripts/rebuild_index.py`，并把 `notes/index.json` 与 `assets/js/data-fallback.js` 一起提交。
- 联系方式：待补充。
