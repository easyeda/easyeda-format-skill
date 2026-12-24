#!/usr/bin/env node
/**
 * 组装 VitePress 文档源目录 site/docs（中英双语站点）。
 *
 * 约束：**只读取**仓库内容，绝不改动仓库里的任何源文件（skill_zh-cn/ 与 skill_en/
 * 下的 SKILL.md / README.md / package.json / validate*.js / documents|primitives|
 * examples|schemas 全部原样保留）。所有改写（链接、Schema 页面、目录页、侧边栏、
 * 首页）都只发生在 site/docs 这个生成目录里。
 *
 * 语言：
 *   root （English）  → site/docs/            来源 skill_en/
 *   zh-cn（简体中文） → site/docs/zh-cn/      来源 skill_zh-cn/
 *
 * 用法：node build-docs.mjs
 * 环境变量：
 *   BASE_PATH  部署子路径，例如 /easyeda-format-skill/（默认 /）
 */

import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const SITE_DIR = path.dirname(fileURLToPath(import.meta.url))
const REPO = path.resolve(SITE_DIR, '..')
const OUT = path.join(SITE_DIR, 'docs')
const BASE = normalizeBase(process.env.BASE_PATH)

/**
 * 站点图标：优先用随仓库提交的 site/public/favicon.png，缺失时退回脚本生成的 SVG。
 * site/public/ 是源文件目录，生成目录里的 public/ 由 writeFavicon() 负责。
 */
const FAVICON_PNG = path.join(SITE_DIR, 'public', 'favicon.png')
const FAVICON = fs.existsSync(FAVICON_PNG)
  ? { file: 'favicon.png', type: 'image/png' }
  : { file: 'favicon.svg', type: 'image/svg+xml' }

/** 整棵拷贝的 Markdown 目录（每个 skill 内部） */
const MD_TREES = ['documents', 'primitives', 'examples']
/** skill 顶层的 Markdown：只发布格式资料 */
const ROOT_MD = ['types-index.md']
/** 格式更新日志在生成目录里的页面名（两种语言同名，来源文件见 LOCALES[].formatLog） */
const FORMATLOG = 'FORMATLOG.md'
/** 不发布的页面：正文里指向它们的链接会被改写或剔除 */
const DROPPED = new Set(['README.md', 'SKILL.md', 'CHANGELOG.md'])

const stats = { md: 0, schemaPages: 0, indexPages: 0, rewritten: 0, stripped: 0 }

// ───────────────────────── 语言与文案 ─────────────────────────

const SCHEMA_GROUPS = [
  [/^e/, '枚举（e*）', 'Enums (e*)'],
  [/^tm-/, 'META 行（tm-*）', 'META rows (tm-*)'],
  [/^tp-/, '文档属性（tp-*）', 'Document properties (tp-*)'],
  [/^t-pcb-/, 'PCB（t-pcb-*）', 'PCB (t-pcb-*)'],
  [/^t-sch-/, '原理图（t-sch-*）', 'Schematic (t-sch-*)'],
  [/^t-panel-/, '面板（t-panel-*）', 'Panel (t-panel-*)'],
  [/^t-footprint-/, '封装（t-footprint-*）', 'Footprint (t-footprint-*)'],
  [/^td/, '3D / 仿真源（td*）', '3D / simulation sources (td*)'],
  [/^te/, '等长（te*）', 'Length matching (te*)'],
  [/^t(ng|mc|wc)-/, '仿真设置（tng/tmc/twc）', 'Simulation settings (tng/tmc/twc)'],
  [/^tb-/, '字体（tb-*）', 'Fonts (tb-*)'],
  [/^tr-/, '规则（tr-*）', 'Rules (tr-*)'],
  [/^ty-/, '坐标轴（ty-*）', 'Axes (ty-*)'],
  [/^t-/, '通用类型（t-*）', 'Common types (t-*)'],
  [/^./, '其他', 'Other']
]

const ZH = {
  siteTitle: 'EasyEDA 格式文档',
  siteDesc:
    '嘉立创EDA专业版（EasyEDA Pro）文件格式在线文档：类型索引 / 文档层 / 图元层 / 示例层 / JSON Schema / 格式更新日志',
  homeH1: '嘉立创EDA格式文档',
  homeIntro: '嘉立创EDA专业版（EasyEDA Pro）文件格式在线文档，由仓库内容自动构建。',
  whatTitle: '这个站点是什么',
  what: [
    '本站点**只收录格式资料**：类型索引、文档层、图元层、示例层、JSON Schema 与格式更新日志。',
    'skill 的安装与使用说明、仓库 README、仓库更新日志不属于格式资料，不在本站展示。',
    '内容来自 GitHub 仓库 [easyeda/easyeda-format-skill](https://github.com/easyeda/easyeda-format-skill)（`main` 分支），每次推送后自动重新构建；skill 本体与发布包也在该仓库。'
  ],
  orderTitle: '建议的阅读顺序',
  orderIntro: '左侧导航按下面的顺序排列，可以从「开始」一路往下看：',
  basicsTitle: '格式速览：5 分钟入门',
  basics: (prefix) => [
    '先看懂一行数据、一份文档怎么组织，再记住几条最容易踩的规则；细节以各层页面为准。',
    '',
    '### 一行数据长什么样',
    '',
    '每行一条记录，由「外层 + `||` + 内层」组成，行尾是 `|` 加换行（LF，不能是 CRLF）：',
    '',
    '```json',
    '{"type":"DOCHEAD","ticket":1}||{"docType":"PCB","client":"1f0f511a4641034c","uuid":"81ace96648894616","updateTime":1777537222142,"version":"1777537222142"}|',
    '{"type":"CANVAS","ticket":1,"id":"CANVAS"}||{"originX":0,"originY":0,"unit":"mm","gridXSize":10,"gridYSize":10,"snapXSize":1,"snapYSize":1,"altSnapXSize":0.1,"altSnapYSize":0.1,"gridType":"NONE","multiGridType":"NONE","multiGridRatio":10,"highlightValue":0.5,"layerBrightness":"NORMAL"}|',
    '{"type":"VIA","ticket":2,"id":"c34473f1ef63f532"}||{"partitionId":"","groupId":"1","netName":"123","ruleName":"","centerX":450,"centerY":855,"holeDiameter":12.0078,"viaDiameter":24.0158,"viaType":"NORMAL","topSolderExpansion":null,"bottomSolderExpansion":null,"zIndex":-1,"locked":false,"unusedInnerLayers":[],"propagationDelay":0}|',
    '```',
    '',
    '- **外层** `{type, id, ticket}` 是最终一致性框架：`type` 是外层类型名，`id` 一般是 16 位十六进制随机串（单例行如 `META` / `CANVAS` 直接用类型名），`ticket` 是递增的逻辑时钟；DOCHEAD 行没有 `id`',
    '- **内层**（`||` 之后）是这种图元自己的字段，键名驼峰',
    '- **行尾** `|` + LF 结束一条记录',
    '',
    '### 文档的固定结构',
    '',
    '1. **DOCHEAD**（必需）：`docType` 决定这是哪种文档；`client` / `uuid` 推荐 16 位小写十六进制（校验不强制）',
    '2. **CANVAS**（画布）：只有含画布的文档类型才有 —— `SCH_PAGE` / `SYMBOL` / `SIMULATION` / `PCB` / `FOOTPRINT` / `PANEL` / `PANEL_LIB`；`FONT` / `BLOB` / `CONFIG` / `BOARD` / `DEVICE` / `SCH` / `SIMULATION_SCH` 不要加',
    '3. **其他图元行**：`ticket` 从 2 开始递增',
    '',
    '`docType` 共 20 种：`SCH_PAGE` `SCH` `PCB` `PANEL` `PANEL_LIB` `SYMBOL` `FOOTPRINT` `DEVICE` `BLOB` `INSTANCE` `CONFIG` `BOARD` `FONT` `VARIANT` `COMPONENT_GROUP` `COMPONENT_GROUP_DATA` `SIMULATION` `SIMULATION_SCH` `DOCHEAD` `EDIT_HEAD`',
    '',
    '### 增删改：只追加，靠最终一致性判优',
    '',
    '存储是只追加的日志：增、删、改都是再写一行，同一个 `id` 会有多行，由最终一致性框架决定哪行算数。',
    '',
    '- 判优键是「文档 + 归一化 id」，`type` 不参与比较',
    '- `ticket` 不同 → 保留 `ticket` 更大的那行；`ticket` 相同 → 比 DOCHEAD 的 `client`，保留字典序更大的那行（老 2.0 文档写的「小者保留」与实现相反）',
    '- 删一条原子：再写一行、内层置空 —— `{"type":"…","id":"…","ticket":N}||`',
    '- 删一个文档：写一行 `{"type":"DELETE_DOC","ticket":N}||{"isDelete":true}`',
    '- 两种删除的载荷不能互换：`DELETE_DOC` 发空串会被判成「未删除」，把已删文档「复活」；`META` 绝不能发空串（消费方直接取 `dataObj.title`，空串解析成 `null` 会抛异常并中止整批重放），删 META 走 `DELETE_DOC`；`INSTANCE_ATTR` 的空串正好表示「删掉这个属性」',
    '',
    '### 同名图元按文档域区分',
    '',
    '`LINE` 在原理图页是导线（有 `lineGroup` / `strokeColor`），在 PCB 是走线（有 `netName` / `layerId` / `width`）；`META` 也按文档类型由 `tm-*` 分别定义。查资料和校验都要先确定文档域。',
    '',
    "- 校验用 `<文档类型>_<图元名>`：`PCB_LINE`、`PANEL_POLY`、`BOARD_META`；或 `node validate.js LINE '{…}' --doc PCB`",
    '- 只用裸名会按 `SCH_PAGE > SCH > SYMBOL > PCB > 其他` 的优先级解析，跨文档类型时结果往往不是你要的',
    '',
    '命名约定：',
    '',
    '| 位置 | 规则 |',
    '|------|------|',
    '| 外层 `type` | 全大写，个别带下划线（如 `LAYER_PHYS`） |',
    '| 类型名 | `T*` 图元、`E*` 枚举、`TM*` META 行、`TP*` 文档属性 |',
    '| Schema 文件名 | `t-pcb-*` / `t-sch-*` / `t-panel-*` / `t-footprint-*` 各域图元，`e-*` 枚举，`tm-*` META，`tp-*` 文档属性 |',
    '',
    '### 单位、布尔与颜色',
    '',
    '- **PCB** 坐标与尺寸是 mil；**原理图**坐标是 0.01 inch（面板辅助线等同为 0.01 inch）。逐字段口径以图元页的字段表为准',
    '- CANVAS 的 `unit` 只影响显示，只能是小写 `mm` / `mil`；写成大写会让整条 CANVAS 被解码端丢弃，各尺寸字段始终是 mil',
    '- 布尔统一用 JSON 的 `true` / `false`',
    '- 颜色：`"#RRGGBB"`；`""` 表示不填充 / 透明；原理图侧 `null` 表示「用主题默认色」；PCB / 面板还支持 `rgb(...)`、`cmyk(...)`、`data:` 内嵌图片与 `blob:` 外部引用，PCB 的特殊颜色类字段支持 8 位 `#RRGGBBAA`（含透明度）',
    '',
    '### 容易踩的坑',
    '',
    '- 退化图元会被解码端**静默丢弃整条**（不报错、文档继续）：首尾重合或角度为 0 / ±360 的 PCB `ARC`、起终点相距不足约 0.1 mil 的 `LINE`、空文本、无法闭合的 `POUR` / `REGION` / `TEARDROP` / `SLOT` 等',
    '- 焊盘开孔通常只写在多层焊盘（`layerId` 12）上；板级槽孔没有独立图元，就是一条 `layerId` 为 12、`fillStyle` 为 `SOLID` 的 `FILL`',
    '- `yAxisDirection`（`up` / `down`）只在 eprj3 本地文件里出现，读盘时被剥离',
    `- V4 把一批字段从必填放宽为可选（\`groupId\`、\`locked\`、\`VIA.zIndex\` 等），生成数据时可以省略，清单见[格式更新日志](${prefix}/FORMATLOG)`,
    '',
    '### 校验',
    '',
    '仓库自带两个校验器（`validate.js` 需要 `npm install ajv ajv-formats`，`validate-source.js` 零依赖）：',
    '',
    '```bash',
    "node validate.js PCB_LINE '{\"netName\":\"+5V\", …}'   # 单条图元",
    'node validate-source.js <file> --json               # 整份源码文件，ok: true 才可交付',
    '```'
  ].join('\n'),
  order: [
    ['类型索引', 'types-index', '用中文名或类型名定位目标，查清它属于哪个文档领域'],
    ['文档层', 'documents/', '读该领域的图元索引与整体约定，知道一个文档由哪些图元行组成'],
    ['图元层', 'primitives/', '读具体图元的字段定义、约束、关联图元与读写盘规则'],
    ['示例层', 'examples/', '对照真实格式数据，确认字段写法与取值形态'],
    ['JSON Schema', 'schemas/', '需要字段级约束（必填、枚举、范围）时查这里，每页可复制原始 JSON'],
    ['格式更新日志', 'FORMATLOG', '了解各代格式变化与 V3 / V4 差异']
  ],
  scaleTitle: '内容规模',
  scaleHead: ['层级', '数量', '内容'],
  scaleDoc: '各文档领域的图元索引与领域约定',
  scaleDocUnit: (n, d) => `${n} 页 / ${d} 个领域`,
  scalePrim: '每种图元的字段定义、取值约束、关联图元与读写盘规则',
  scalePrimUnit: (n) => `${n} 页`,
  scaleExam: '真实格式数据示例',
  scaleExamUnit: (n) => `${n} 页`,
  scaleSchema: '字段级约束（类型 / 枚举 / 必填 / 取值范围），每页附原始 JSON',
  scaleSchemaUnit: (n) => `${n} 份`,
  tipsTitle: '查找技巧',
  tips: (prefix) => [
    '顶部搜索框支持中文关键词（如「过孔」「吸附范围」「槽孔」）与类型名（如 `TVia`、`ESnapScope`）',
    '每个页面右侧的「本页目录」可快速跳到字段表',
    `目录索引页（[文档层](${prefix}/documents/)、[图元层](${prefix}/primitives/)、[示例层](${prefix}/examples/)、[Schema](${prefix}/schemas/)）按领域列出全部页面`
  ],
  nav: ['首页', '类型索引', '文档层', '图元层', '示例层', 'Schema', '格式更新日志'],
  sideStart: '开始',
  sideHome: '站点介绍',
  sideTypeIndex: '类型索引',
  sideFormatLog: '格式更新日志',
  sideOverview: '总览',
  treeLabel: { documents: '文档层', primitives: '图元层', examples: '示例层', schemas: 'JSON Schema' },
  dirIndexCount: (n) => `共 ${n} 个页面。`,
  dirOverviewTitle: (label) => `${label}总览`,
  dirIndexTop: '顶层',
  schemaIndexNote: 'Schema 注册索引（原始 JSON）：[index.json](./index.json)',
  rawFileNote: (base) => `> 原始文件：[${base}](./${base})`,
  outlineLabel: '本页目录',
  footerMessage: '由仓库内容自动构建',
  searchTranslations: {
    button: { buttonText: '搜索', buttonAriaLabel: '搜索' },
    modal: {
      noResultsText: '无法找到相关结果',
      resetButtonTitle: '清除查询条件',
      footer: { selectText: '选择', navigateText: '切换', closeText: '关闭' }
    }
  }
}

const EN = {
  siteTitle: 'EasyEDA Format Docs',
  siteDesc:
    'Online reference for the EasyEDA Pro(JLCEDA Pro) file format: type index / document layer / primitive layer / examples / JSON Schema / format update log',
  homeH1: 'EasyEDA Format Reference',
  homeIntro: 'Online documentation of the EasyEDA Pro(JLCEDA Pro) file format, built automatically from the repository.',
  whatTitle: 'What this site is',
  what: [
    'This site **only contains format material**: the type index, document layer, primitive layer, examples, JSON Schema and the format update log.',
    'Skill installation and usage notes, the repository README and the repository changelog are not format material and are not published here.',
    'The content comes from the GitHub repository [easyeda/easyeda-format-skill](https://github.com/easyeda/easyeda-format-skill) (`main` branch) and is rebuilt on every push; the skill itself and the release archives live in the same repository.'
  ],
  orderTitle: 'Suggested reading order',
  orderIntro: 'The sidebar follows the order below — start at "Start" and read downwards:',
  basicsTitle: 'Format at a glance: a 5-minute primer',
  basics: (prefix) => [
    'First see what one row looks like and how a document is organized, then keep a few easy-to-trip rules in mind; the layer pages hold the details.',
    '',
    '### What one row looks like',
    '',
    'Every row is one record made of "outer + `||` + inner" and ends with `|` plus a line feed (LF, never CRLF):',
    '',
    '```json',
    '{"type":"DOCHEAD","ticket":1}||{"docType":"PCB","client":"1f0f511a4641034c","uuid":"81ace96648894616","updateTime":1777537222142,"version":"1777537222142"}|',
    '{"type":"CANVAS","ticket":1,"id":"CANVAS"}||{"originX":0,"originY":0,"unit":"mm","gridXSize":10,"gridYSize":10,"snapXSize":1,"snapYSize":1,"altSnapXSize":0.1,"altSnapYSize":0.1,"gridType":"NONE","multiGridType":"NONE","multiGridRatio":10,"highlightValue":0.5,"layerBrightness":"NORMAL"}|',
    '{"type":"VIA","ticket":2,"id":"c34473f1ef63f532"}||{"partitionId":"","groupId":"1","netName":"123","ruleName":"","centerX":450,"centerY":855,"holeDiameter":12.0078,"viaDiameter":24.0158,"viaType":"NORMAL","topSolderExpansion":null,"bottomSolderExpansion":null,"zIndex":-1,"locked":false,"unusedInnerLayers":[],"propagationDelay":0}|',
    '```',
    '',
    '- **Outer** `{type, id, ticket}` is the eventual-consistency frame: `type` is the outer type name, `id` is usually a 16-character hex string (singleton rows such as `META` / `CANVAS` use the type name itself), `ticket` is an increasing logical clock; a DOCHEAD row has no `id`',
    '- **Inner** (after `||`) holds the fields of that primitive, with camelCase keys',
    '- **Row end**: `|` + LF terminates the record',
    '',
    '### Fixed shape of a document',
    '',
    '1. **DOCHEAD** (required): `docType` says which document this is; `client` / `uuid` are recommended to be 16 lowercase hex characters (not hard-enforced)',
    '2. **CANVAS**: only for document types that have a canvas — `SCH_PAGE` / `SYMBOL` / `SIMULATION` / `PCB` / `FOOTPRINT` / `PANEL` / `PANEL_LIB`; never add one to `FONT` / `BLOB` / `CONFIG` / `BOARD` / `DEVICE` / `SCH` / `SIMULATION_SCH`',
    '3. **Primitive rows**: `ticket` starts at 2 and increases',
    '',
    'There are 20 `docType` values: `SCH_PAGE` `SCH` `PCB` `PANEL` `PANEL_LIB` `SYMBOL` `FOOTPRINT` `DEVICE` `BLOB` `INSTANCE` `CONFIG` `BOARD` `FONT` `VARIANT` `COMPONENT_GROUP` `COMPONENT_GROUP_DATA` `SIMULATION` `SIMULATION_SCH` `DOCHEAD` `EDIT_HEAD`',
    '',
    '### Add, change, delete: append-only, resolved by eventual consistency',
    '',
    'Storage is an append-only log: adding, deleting and changing all mean writing one more row, so a single `id` can have several rows and the eventual-consistency frame decides which one counts.',
    '',
    '- The comparison key is "document + normalized id"; `type` takes no part in it',
    '- Different `ticket` → the larger `ticket` wins; same `ticket` → compare the DOCHEAD `client` and the lexicographically larger one wins (the old 2.0 doc says "smaller wins", which is the opposite of the implementation)',
    '- Delete one atom: write another row with an empty inner payload — `{"type":"…","id":"…","ticket":N}||`',
    '- Delete a document: write `{"type":"DELETE_DOC","ticket":N}||{"isDelete":true}`',
    '- The two payloads are not interchangeable: an empty string for `DELETE_DOC` is read as "not deleted" and resurrects the document; `META` must never be deleted with an empty string (consumers read `dataObj.title` directly, an empty string parses to `null`, throws and aborts the whole replay) — delete META with `DELETE_DOC`; an empty string is exactly the right payload for `INSTANCE_ATTR` ("remove this attribute")',
    '',
    '### Same outer name, different schema per domain',
    '',
    '`LINE` is a wire on a schematic page (`lineGroup` / `strokeColor`) and a track on a PCB (`netName` / `layerId` / `width`); `META` is likewise defined per document type by the `tm-*` schemas. Pin the domain before reading the docs or validating.',
    '',
    "- Validate with `<docType>_<primitive>`: `PCB_LINE`, `PANEL_POLY`, `BOARD_META`; or `node validate.js LINE '{…}' --doc PCB`",
    '- A bare name resolves in the order `SCH_PAGE > SCH > SYMBOL > PCB > others`, which is rarely what you want across domains',
    '',
    'Naming conventions:',
    '',
    '| Where | Rule |',
    '|------|------|',
    '| Outer `type` | all caps, a few with underscores (e.g. `LAYER_PHYS`) |',
    '| Type names | `T*` primitives, `E*` enums, `TM*` META rows, `TP*` document properties |',
    '| Schema file names | `t-pcb-*` / `t-sch-*` / `t-panel-*` / `t-footprint-*` per-domain primitives, `e-*` enums, `tm-*` META, `tp-*` document properties |',
    '',
    '### Units, booleans and colors',
    '',
    '- **PCB** coordinates and sizes are in mil; **schematic** coordinates are in 0.01 inch (panel auxiliary lines too). Check the field table on the primitive page for the exact unit of each field',
    '- The CANVAS `unit` only affects display and must be lowercase `mm` / `mil`; an uppercase value makes the decoder drop the whole CANVAS row, and the size fields are always mil',
    '- Booleans are JSON `true` / `false`',
    '- Colors: `"#RRGGBB"`; `""` means no fill / transparent; on the schematic side `null` means "use the theme default"; PCB / panel also accept `rgb(...)`, `cmyk(...)`, inline `data:` images and `blob:` references, and PCB special-color fields accept 8-digit `#RRGGBBAA` (with alpha)',
    '',
    '### Common pitfalls',
    '',
    '- Degenerate primitives are **silently dropped as a whole** (no error, the document continues): a PCB `ARC` whose ends coincide or whose angle is 0 / ±360, a `LINE` shorter than about 0.1 mil, empty text, a `POUR` / `REGION` / `TEARDROP` / `SLOT` that cannot close',
    '- Pad holes are normally written only on multi-layer pads (`layerId` 12); board-level slots have no primitive of their own — they are a `FILL` with `layerId` 12 and `fillStyle` `SOLID`',
    '- `yAxisDirection` (`up` / `down`) appears only in eprj3 local files and is stripped on read',
    `- V4 relaxed a set of fields from required to optional (\`groupId\`, \`locked\`, \`VIA.zIndex\`, …), so generated data may omit them — see the [format update log](${prefix}/FORMATLOG)`,
    '',
    '### Validation',
    '',
    'The repository ships two validators (`validate.js` needs `npm install ajv ajv-formats`; `validate-source.js` has no dependencies):',
    '',
    '```bash',
    "node validate.js PCB_LINE '{\"netName\":\"+5V\", …}'   # one primitive row",
    'node validate-source.js <file> --json               # a whole source file; deliver only when ok: true',
    '```'
  ].join('\n'),
  order: [
    ['Type Index', 'types-index', 'Locate a type by name and find out which document domain it belongs to'],
    ['Documents', 'documents/', 'Read the primitive index and the conventions of a domain to see which primitive rows a document is made of'],
    ['Primitives', 'primitives/', 'Read field definitions, constraints, related primitives and read/write rules of a primitive'],
    ['Examples', 'examples/', 'Compare against real format data to confirm field spelling and value shapes'],
    ['JSON Schema', 'schemas/', 'Look here for field-level constraints (required, enum, range); every page can copy the raw JSON'],
    ['Format Update Log', 'FORMATLOG', 'Learn how the format evolved across generations and how V3 and V4 differ']
  ],
  scaleTitle: 'Content scope',
  scaleHead: ['Layer', 'Count', 'Content'],
  scaleDoc: 'Primitive indexes and domain conventions for every document domain',
  scaleDocUnit: (n, d) => `${n} pages / ${d} domains`,
  scalePrim: 'Field definitions, value constraints, related primitives and read/write rules for each primitive',
  scalePrimUnit: (n) => `${n} pages`,
  scaleExam: 'Real format data examples',
  scaleExamUnit: (n) => `${n} pages`,
  scaleSchema: 'Field-level constraints (type / enum / required / range), each page with its raw JSON',
  scaleSchemaUnit: (n) => `${n} files`,
  tipsTitle: 'Search tips',
  tips: (prefix) => [
    'The search box accepts Chinese keywords (e.g. 过孔, 吸附范围, 槽孔) as well as type names (e.g. `TVia`, `ESnapScope`)',
    'The "On this page" outline on the right jumps straight to a field table',
    `Directory index pages ([Documents](${prefix}/documents/), [Primitives](${prefix}/primitives/), [Examples](${prefix}/examples/), [Schema](${prefix}/schemas/)) list every page by domain`
  ],
  nav: ['Home', 'Type Index', 'Documents', 'Primitives', 'Examples', 'Schema', 'Format Log'],
  sideStart: 'Start',
  sideHome: 'Introduction',
  sideTypeIndex: 'Type Index',
  sideFormatLog: 'Format Update Log',
  sideOverview: 'Overview',
  treeLabel: { documents: 'Documents', primitives: 'Primitives', examples: 'Examples', schemas: 'JSON Schema' },
  dirIndexCount: (n) => `${n} pages in total.`,
  dirOverviewTitle: (label) => `${label} Overview`,
  dirIndexTop: 'Top level',
  schemaIndexNote: 'Schema registry index (raw JSON): [index.json](./index.json)',
  rawFileNote: (base) => `> Raw file: [${base}](./${base})`,
  outlineLabel: 'On this page',
  footerMessage: 'Automatically built from the repository',
  searchTranslations: undefined
}

/** 站点语言：root（English，/）与 zh-cn（简体中文，/zh-cn/） */
const LOCALES = [
  {
    key: 'root',
    dir: '',
    lang: 'en-US',
    label: 'English',
    src: 'skill_en',
    formatLog: 'FORMATLOG_en.md',
    t: EN,
    groupIdx: 2
  },
  {
    key: 'zh-cn',
    dir: 'zh-cn',
    lang: 'zh-CN',
    label: '简体中文',
    src: 'skill_zh-cn',
    formatLog: 'FORMATLOG_zh-cn.md',
    t: ZH,
    groupIdx: 1
  }
]

// ───────────────────────── 工具函数 ─────────────────────────

function normalizeBase(v) {
  if (!v) return '/'
  let b = String(v).trim()
  if (!b.startsWith('/')) b = '/' + b
  if (!b.endsWith('/')) b += '/'
  return b
}

/** 仓库内相对路径（posix 分隔） */
const rel = (abs) => path.relative(REPO, abs).split(path.sep).join('/')
const abs = (r) => path.join(REPO, r.split('/').join(path.sep))
const outAbs = (r) => path.join(OUT, r.split('/').join(path.sep))

/** skill 目录内的相对路径（posix） */
const srcAbs = (locale, r) => path.join(REPO, locale.src, r.split('/').join(path.sep))
/** 生成目录内带语言前缀的相对路径（posix） */
const outRel = (locale, r) => (locale.dir ? path.posix.join(locale.dir, r) : r)

function walk(start, root, filter) {
  const out = []
  const visit = (dir) => {
    for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
      const p = path.join(dir, e.name)
      if (e.isDirectory()) visit(p)
      else if (!filter || filter(p)) out.push(path.relative(root, p).split(path.sep).join('/'))
    }
  }
  if (fs.existsSync(start)) visit(start)
  return out.sort()
}

/** 列出 skill 目录里的文件（相对 skill 根） */
function listSkillFiles(locale, relDir, filter) {
  return walk(srcAbs(locale, relDir), srcAbs(locale, ''), filter)
}

/** 列出生成目录里某语言下的文件（相对该语言根） */
function listOutFiles(locale, relDir, filter) {
  const root = path.join(OUT, locale.dir)
  return walk(path.join(root, relDir), root, filter)
}

function writeOut(r, content) {
  const target = outAbs(r)
  fs.mkdirSync(path.dirname(target), { recursive: true })
  fs.writeFileSync(target, content)
}

// ───────────────────────── Markdown 变换 ─────────────────────────

/** 拆出 YAML frontmatter（VitePress 会自己解析，这里只用于跳过转义） */
function splitFrontmatter(text) {
  if (!text.startsWith('---')) return { fm: '', body: text }
  const end = text.indexOf('\n---', 3)
  if (end === -1) return { fm: '', body: text }
  const lineEnd = text.indexOf('\n', end + 1)
  if (lineEnd === -1) return { fm: '', body: text }
  return { fm: text.slice(0, lineEnd + 1), body: text.slice(lineEnd + 1) }
}

/**
 * VitePress 把 Markdown 编译成 Vue 模板，正文里的 `{{ }}` 与 `<tag>` 会被当成
 * 插值 / 组件。这里在**代码块与行内代码之外**把它们转成实体，避免构建报错。
 * 代码块（``` / ~~~）与行内代码（`...`）内部保持原样。
 */
function escapeVue(text) {
  const lines = text.split('\n')
  let inFence = false
  let fenceChar = ''
  return lines
    .map((line) => {
      const m = line.match(/^\s{0,3}(`{3,}|~{3,})/)
      if (m) {
        const ch = m[1][0]
        if (!inFence) {
          inFence = true
          fenceChar = ch
        } else if (ch === fenceChar) {
          inFence = false
        }
        return line
      }
      if (inFence) return line
      return line
        .split(/(`+[^`]*`+)/)
        .map((seg) => {
          if (seg.startsWith('`')) return seg
          return seg
            .replace(/<\/?[A-Za-z][A-Za-z0-9_-]*[^<>]*>/g, (s) =>
              s.replace(/</g, '&lt;').replace(/>/g, '&gt;')
            )
            .replace(/\{\{/g, '&#123;&#123;')
            .replace(/\}\}/g, '&#125;&#125;')
        })
        .join('')
    })
    .join('\n')
}

/**
 * 剔除「返回 SKILL.md 入口文档」这类只指向未发布页面的整行链接。
 * 只作用于生成目录里的副本，仓库源文件不动。
 */
const DROPPED_BACKLINK =
  /^\s*(?:>\s*|[-*]\s+)?(?:\*\*)?(?:返回|回到|Back to|back to)?\s*\[[^\]]*\]\((?:\.{1,2}\/)*(?:SKILL|README|CHANGELOG)\.md\)\s*(?:入口文档|entry document)?\s*$/

function stripDroppedLinks(text) {
  const lines = text.split('\n')
  const out = []
  let removed = 0
  for (let i = 0; i < lines.length; i++) {
    if (DROPPED_BACKLINK.test(lines[i])) {
      removed++
      if (lines[i + 1] === '') i++ // 顺带吃掉紧随其后的空行，避免留下多余空行
      continue
    }
    out.push(lines[i])
  }
  return { text: out.join('\n'), removed }
}

/**
 * 链接改写。目录结构在 site/docs 中原样镜像，所以相对路径只需改「目标形态」：
 *   x.json  → x.md      （每个 Schema 生成一个可读页面）
 *   dir/    → dir/index.md（每个目录生成一个索引页）
 *   指向未发布页面（README / SKILL / CHANGELOG）的链接 → 该语言的站点首页
 * 绝对路径 / 外链 / 纯锚点一律不动。
 */
function rewriteLinks(text, relPath, locale) {
  let count = 0
  let dropped = 0
  const dir = path.posix.dirname(relPath)
  const home = path.posix.join(locale.dir, 'index.md')
  const homeLink = dir === '.' ? home : path.posix.relative(dir, home)
  const out = text.replace(/\]\(([^)\s]+)((?:\s+"[^"]*")?)\)/g, (all, target, title = '') => {
    if (/^(https?:|mailto:|tel:|#|\/)/i.test(target)) return all
    const cut = target.search(/[?#]/)
    const p = cut === -1 ? target : target.slice(0, cut)
    const suffix = cut === -1 ? '' : target.slice(cut)
    if (!p) return all

    // 指向未发布页面的行内链接：改成该语言的首页，保住可点性
    const resolved = path.posix.normalize(path.posix.join(dir, p))
    if (DROPPED.has(resolved)) {
      dropped++
      return `](${homeLink}${title})`
    }

    let np = p
    if (/\.md$/i.test(p)) {
      np = p.replace(/README\.md$/i, 'index.md')
    } else if (/\.json$/i.test(p)) {
      np = p.replace(/\.json$/i, '.md')
    } else if (p.endsWith('/')) {
      np = p + 'index.md'
    }
    if (np !== p) count++
    return `](${np}${suffix}${title})`
  })
  return { text: out, count: count + dropped }
}

function transformMarkdown(src, relPath, locale) {
  const normalized = src.replace(/\r\n/g, '\n')
  const { fm, body } = splitFrontmatter(normalized)
  const stripped = stripDroppedLinks(body)
  const escaped = escapeVue(stripped.text)
  const { text, count } = rewriteLinks(escaped, relPath, locale)
  stats.stripped += stripped.removed
  return { text: fm + text, count }
}

// ───────────────────────── 标题提取 ─────────────────────────

/** 取页面标题：优先 `# 标题`，兼容 `#Title`（无空格）写法，兜底文件名 */
function titleOfText(txt, relPath) {
  const { body } = splitFrontmatter(txt.replace(/\r\n/g, '\n'))
  const m = body.match(/^#\s+(.+)$/m) || body.match(/^#([A-Za-z][^\s]*)[ \t]*(.*)$/m)
  if (!m) return fallbackTitle(relPath)
  const raw = (m[2] ? `${m[1]} ${m[2]}` : m[1]).trim()
  const cleaned = raw
    .replace(/`/g, '')
    .replace(/\*\*/g, '')
    .replace(/\s*案例$/, '')
    .replace(/\s*Examples$/, '')
    .trim()
  return cleaned || fallbackTitle(relPath)
}

function titleOfSource(locale, relPath) {
  let txt = ''
  try {
    txt = fs.readFileSync(srcAbs(locale, relPath), 'utf8')
  } catch {
    return fallbackTitle(relPath)
  }
  return titleOfText(txt, relPath)
}

function fallbackTitle(relPath) {
  return path.basename(relPath, '.md')
}

// ───────────────────────── 1. 拷贝 Markdown ─────────────────────────

function copyMarkdown(locale) {
  const files = [...ROOT_MD, ...MD_TREES.flatMap((d) => listSkillFiles(locale, d, (p) => p.endsWith('.md')))]
  for (const f of files) {
    const src = fs.readFileSync(srcAbs(locale, f), 'utf8')
    const { text, count } = transformMarkdown(src, f, locale)
    stats.rewritten += count
    writeOut(outRel(locale, f), text)
    stats.md++
  }
  // 格式更新日志：仓库根按语言分文件（FORMATLOG_en.md / FORMATLOG_zh-cn.md），
  // 各语言取自己那份，生成目录里统一叫 FORMATLOG.md，链接保持 /FORMATLOG.html
  const formatLog = abs(locale.formatLog)
  if (!fs.existsSync(formatLog)) {
    console.error(`[build-docs] 缺少格式更新日志 ${locale.formatLog}（${locale.key} 语言）`)
    process.exit(1)
  }
  const { text, count } = transformMarkdown(fs.readFileSync(formatLog, 'utf8'), FORMATLOG, locale)
  stats.rewritten += count
  writeOut(outRel(locale, FORMATLOG), text)
  stats.md++
}

// ───────────────────────── 2. Schema 页面 ─────────────────────────

function fenceFor(content) {
  let longest = 2
  for (const m of content.matchAll(/`+/g)) longest = Math.max(longest, m[0].length)
  return '`'.repeat(longest + 1)
}

function buildSchemaPages(locale) {
  const jsonFiles = listSkillFiles(locale, 'schemas', (p) => p.endsWith('.json'))
  const nameByFile = new Map()
  try {
    const index = JSON.parse(fs.readFileSync(srcAbs(locale, 'schemas/index.json'), 'utf8'))
    for (const e of index.entries ?? []) {
      if (e && e.file && e.name) nameByFile.set(`${e.file}.json`, e.name)
    }
  } catch {
    /* index.json 缺失时退化为文件名标题 */
  }

  const titles = new Map()
  for (const f of jsonFiles) {
    const base = path.basename(f)
    // schemas/index.json 是 Schema 注册索引，不是类型 Schema；
    // 它的页面位置与目录索引页 schemas/index.md 冲突，交给目录索引页承载。
    if (base === 'index.json') continue
    const title = nameByFile.get(base) ?? base.replace(/\.json$/, '')
    let pretty
    try {
      pretty = JSON.stringify(JSON.parse(fs.readFileSync(srcAbs(locale, f), 'utf8')), null, 2)
    } catch (e) {
      pretty = `// 无法解析为 JSON：${e.message}\n` + fs.readFileSync(srcAbs(locale, f), 'utf8')
    }
    const fence = fenceFor(pretty)
    const md =
      `---\ntitle: ${title}\n---\n\n` +
      `# ${title}\n\n` +
      `${locale.t.rawFileNote(base)}\n\n` +
      `${fence}json\n${pretty}\n${fence}\n`
    const page = `schemas/${base.replace(/\.json$/, '.md')}`
    writeOut(outRel(locale, page), md)
    titles.set(page, title)
    stats.schemaPages++
  }
  return titles
}

// ───────────────────────── 3. 目录索引页 ─────────────────────────

function buildDirIndexes(locale, titleMap) {
  const t = locale.t
  for (const dir of ['documents', 'primitives', 'examples', 'schemas']) {
    const files = listOutFiles(locale, dir, (p) => p.endsWith('.md')).filter((f) => f !== `${dir}/index.md`)
    const bySub = new Map()
    for (const f of files) {
      const parts = f.split('/')
      const sub = parts.length > 2 ? parts[1] : ''
      if (!bySub.has(sub)) bySub.set(sub, [])
      bySub.get(sub).push(f)
    }
    let md = `# ${t.treeLabel[dir]} / ${dir}\n\n${t.dirIndexCount(files.length)}\n`
    if (dir === 'schemas') {
      md += `\n${t.schemaIndexNote}\n`
    }
    for (const [sub, list] of [...bySub.entries()].sort((a, b) => a[0].localeCompare(b[0]))) {
      md += sub ? `\n## ${sub}\n\n` : `\n## ${t.dirIndexTop}\n\n`
      for (const f of list) {
        const title = titleMap.get(f) ?? fallbackTitle(f)
        const link = './' + f.slice(dir.length + 1)
        md += `- [${title}](${link})\n`
      }
    }
    writeOut(outRel(locale, `${dir}/index.md`), md)
    titleMap.set(`${dir}/index.md`, t.dirOverviewTitle(t.treeLabel[dir]))
    stats.indexPages++
  }
}

// ───────────────────────── 4. 站点首页 ─────────────────────────

/** 站点首页：介绍 + 说明 + 阅读顺序（skill 的 README 不发布，首页由脚本生成） */
function buildHome(locale) {
  const t = locale.t
  const prefix = locale.dir ? `/${locale.dir}` : ''
  const count = (dir) =>
    listOutFiles(locale, dir, (p) => p.endsWith('.md')).filter((f) => f !== `${dir}/index.md`).length
  const domains = new Set(
    listOutFiles(locale, 'primitives', (p) => p.endsWith('.md'))
      .map((f) => f.split('/')[1])
      // 顶层 index.md 是目录索引页，不是领域
      .filter((d) => d && d !== 'index.md')
  ).size
  const nDoc = count('documents')
  const nPrim = count('primitives')
  const nExam = count('examples')
  const nSchema = count('schemas')

  const order = t.order
    .map(([name, link, desc], i) => `${i + 1}. **[${name}](${prefix}/${link})** —— ${desc}`)
    .join('\n')

  const md = `# ${t.homeH1}

${t.homeIntro}

## ${t.whatTitle}

${t.what.join('\n\n')}

## ${t.basicsTitle}

${t.basics(prefix)}

## ${t.orderTitle}

${t.orderIntro}

${order}

## ${t.scaleTitle}

| ${t.scaleHead.join(' | ')} |
|------|------|------|
| ${t.treeLabel.documents} | ${t.scaleDocUnit(nDoc, domains)} | ${t.scaleDoc} |
| ${t.treeLabel.primitives} | ${t.scalePrimUnit(nPrim)} | ${t.scalePrim} |
| ${t.treeLabel.examples} | ${t.scaleExamUnit(nExam)} | ${t.scaleExam} |
| ${t.treeLabel.schemas} | ${t.scaleSchemaUnit(nSchema)} | ${t.scaleSchema} |

## ${t.tipsTitle}

${t.tips(prefix).map((line) => `- ${line}`).join('\n')}
`
  writeOut(outRel(locale, 'index.md'), md)
  titleMapSet(locale, 'index.md', t.sideHome)
}

/** 记录生成页面的标题（供侧边栏使用） */
const globalTitleMaps = new Map()
function titleMapSet(locale, relPath, title) {
  if (!globalTitleMaps.has(locale.key)) globalTitleMaps.set(locale.key, new Map())
  globalTitleMaps.get(locale.key).set(relPath, title)
}

// ───────────────────────── 5. VitePress 配置 ─────────────────────────

const linkOf = (locale, relPath) => {
  const noExt = relPath.replace(/\.md$/, '')
  const prefix = locale.dir ? `/${locale.dir}` : ''
  if (noExt === 'index') return `${prefix}/`
  return noExt.endsWith('/index') ? `${prefix}/${noExt.slice(0, -'index'.length)}` : `${prefix}/${noExt}`
}

function groupItems(locale, files, titleMap) {
  return files.map((f) => ({ text: titleMap.get(f) ?? fallbackTitle(f), link: linkOf(locale, f) }))
}

/** 侧边栏 Schema 分组标题：去掉括号及其内容（如「枚举（e*）（12）」→「枚举」） */
function stripParens(label) {
  return label
    .replace(/（[^（）]*）/g, '')
    .replace(/\([^()]*\)/g, '')
    .replace(/\s+/g, ' ')
    .trim()
}

function buildSidebar(locale, titleMap) {
  const t = locale.t
  const treeItems = (tree) => {
    const files = listOutFiles(locale, tree, (p) => p.endsWith('.md')).filter((f) => f !== `${tree}/index.md`)
    const byDomain = new Map()
    for (const f of files) {
      const domain = f.split('/')[1]
      if (!byDomain.has(domain)) byDomain.set(domain, [])
      byDomain.get(domain).push(f)
    }
    return [
      { text: t.sideOverview, link: linkOf(locale, `${tree}/index.md`) },
      ...[...byDomain.entries()]
        .sort((a, b) => a[0].localeCompare(b[0]))
        .map(([domain, list]) => ({
          text: domain,
          collapsed: true,
          items: groupItems(locale, list, titleMap)
        }))
    ]
  }

  const docFiles = listOutFiles(locale, 'documents', (p) => p.endsWith('.md')).filter(
    (f) => f !== 'documents/index.md'
  )

  const schemaFiles = listOutFiles(locale, 'schemas', (p) => p.endsWith('.md')).filter(
    (f) => f !== 'schemas/index.md'
  )
  const buckets = new Map(SCHEMA_GROUPS.map(([, zh, en]) => [locale.groupIdx === 1 ? zh : en, []]))
  for (const f of schemaFiles) {
    const base = path.basename(f)
    const hit = SCHEMA_GROUPS.find(([re]) => re.test(base))
    buckets.get(hit[locale.groupIdx]).push(f)
  }

  // 全站共用一条侧边栏：介绍 → 类型索引 → 格式更新日志 → 文档层 → 图元层 → 示例层 → Schema
  return [
    {
      text: t.sideStart,
      items: [
        { text: t.sideHome, link: linkOf(locale, 'index.md') },
        { text: t.sideTypeIndex, link: linkOf(locale, 'types-index.md') },
        { text: t.sideFormatLog, link: linkOf(locale, FORMATLOG) }
      ]
    },
    {
      text: t.treeLabel.documents,
      // collapsed: false —— 可折叠但默认展开（省略 collapsed 则完全不可折叠）
      collapsed: false,
      items: [
        { text: t.sideOverview, link: linkOf(locale, 'documents/index.md') },
        ...groupItems(locale, docFiles, titleMap)
      ]
    },
    { text: t.treeLabel.primitives, collapsed: true, items: treeItems('primitives') },
    { text: t.treeLabel.examples, collapsed: true, items: treeItems('examples') },
    {
      text: t.treeLabel.schemas,
      collapsed: true,
      items: [
        { text: t.sideOverview, link: linkOf(locale, 'schemas/index.md') },
        ...[...buckets.entries()]
          .filter(([, list]) => list.length)
          .map(([label, list]) => ({
            text: stripParens(label),
            collapsed: true,
            items: groupItems(locale, list, titleMap)
          }))
      ]
    }
  ]
}

function buildNav(locale) {
  const t = locale.t
  const links = [
    linkOf(locale, 'index.md'),
    linkOf(locale, 'types-index.md'),
    linkOf(locale, 'documents/index.md'),
    linkOf(locale, 'primitives/index.md'),
    linkOf(locale, 'examples/index.md'),
    linkOf(locale, 'schemas/index.md'),
    linkOf(locale, FORMATLOG)
  ]
  return t.nav.map((text, i) => ({ text, link: links[i] }))
}

function writeConfig() {
  const localeConfigs = LOCALES.map((locale) => {
    const t = locale.t
    const titleMap = globalTitleMaps.get(locale.key) ?? new Map()
    const sidebar = buildSidebar(locale, titleMap)
    const nav = buildNav(locale)
    const search = t.searchTranslations
      ? { provider: 'local', options: { miniSearch: MINI_SEARCH, translations: t.searchTranslations } }
      : { provider: 'local', options: { miniSearch: MINI_SEARCH } }
    return {
      label: locale.label,
      lang: locale.lang,
      title: t.siteTitle,
      description: t.siteDesc,
      themeConfig: {
        // 左上角 logo：与 favicon 同一张图（VitePress 会自动加上 base）
        logo: '/' + FAVICON.file,
        nav,
        sidebar,
        outline: { level: [2, 3], label: t.outlineLabel },
        search,
        footer: { message: t.footerMessage, copyright: 'Apache-2.0' }
      }
    }
  })

  const locales = {}
  for (let i = 0; i < LOCALES.length; i++) locales[LOCALES[i].key] = localeConfigs[i]

  const config = `// 由 site/build-docs.mjs 生成，请勿手改。
import { defineConfig } from 'vitepress'

const BASE = ${JSON.stringify(BASE)}
const LOCALES = ${JSON.stringify(locales, null, 2)}
const MINI_SEARCH = ${JSON.stringify(MINI_SEARCH, null, 2)}

/**
 * 中英混合分词：中文按「单字 + 相邻双字」切分，拉丁字母 / 数字按整词切分。
 * VitePress 默认分词对中文几乎无效（整句会变成一个 token），这里换成可用实现。
 */
function tokenize(text: string): string[] {
  const out: string[] = []
  const re = /[\\u3400-\\u4dbf\\u4e00-\\u9fff\\uf900-\\ufaff]+|[A-Za-z0-9_]+/g
  let m: RegExpExecArray | null
  while ((m = re.exec(text)) !== null) {
    const t = m[0]
    if (/^[\\u3400-\\u4dbf\\u4e00-\\u9fff\\uf900-\\ufaff]+$/.test(t)) {
      for (let i = 0; i < t.length; i++) {
        out.push(t[i])
        if (i + 1 < t.length) out.push(t.slice(i, i + 2))
      }
    } else {
      out.push(t.toLowerCase())
    }
  }
  return out
}

for (const locale of Object.values(LOCALES) as any[]) {
  locale.themeConfig.search.options.miniSearch.options.tokenize = tokenize
}

/**
 * 根级 themeConfig 只用来开启本地搜索：VitePress 的 localSearchPlugin 与
 * __VP_LOCAL_SEARCH__ 开关都只看根级 themeConfig.search.provider，
 * 写在 locales.*.themeConfig 里不会生效（导航栏搜索框会整个消失）。
 * 各语言自己的搜索选项（中文界面文案等）仍由 locales.*.themeConfig.search 提供，
 * 客户端按语言浅合并，locale 的 search 整体覆盖这里的。
 */
const ROOT_THEME_CONFIG = {
  search: { provider: 'local', options: { miniSearch: MINI_SEARCH } }
}
ROOT_THEME_CONFIG.search.options.miniSearch.options.tokenize = tokenize

export default defineConfig({
  base: BASE,
  title: ${JSON.stringify(LOCALES[0].t.siteTitle)},
  description: ${JSON.stringify(LOCALES[0].t.siteDesc)},
  ignoreDeadLinks: [(url) => !/\\.md(\\?|#|$)/.test(url)],
  head: [['link', { rel: 'icon', type: ${JSON.stringify(FAVICON.type)}, href: BASE + ${JSON.stringify(FAVICON.file)} }]],
  themeConfig: ROOT_THEME_CONFIG,
  locales: LOCALES
})
`
  writeOut('.vitepress/config.mts', config)
}

const MINI_SEARCH = {
  options: { tokenize: null },
  searchOptions: {
    fuzzy: 0.2,
    prefix: true,
    boost: { title: 4, text: 2, titles: 1 }
  }
}

// ───────────────────────── 6. 主题样式覆盖 ─────────────────────────

/**
 * 布局：左侧导航与右侧「本页目录」贴边，中间内容区随窗口自适应铺满。
 * VitePress 默认在 ≥1440px 时把整页居中限宽 1440px、正文限宽 688px，
 * 宽屏上导航会离开边缘、内容区偏窄，这里全部放开。
 * 用 !important 是因为主题的 scoped 样式带 [data-v-*]，特异性更高。
 */
function writeTheme() {
  writeOut(
    '.vitepress/theme/index.js',
    `// 由 site/build-docs.mjs 生成，请勿手改。
import DefaultTheme from 'vitepress/theme'
import './custom.css'

export default DefaultTheme
`
  )
  writeOut(
    '.vitepress/theme/custom.css',
    `/* 由 site/build-docs.mjs 生成，请勿手改。 */

/* 整页铺满：默认 1440px 居中会把侧边栏和右侧目录挤到中间 */
:root {
  --vp-layout-max-width: 100% !important;
}

/* 正文不再限制 688px，随窗口自适应 */
.VPDoc .content-container,
.VPDoc.has-aside .content-container {
  max-width: none !important;
}

/* 收窄正文左右留白，把空间让给内容 */
@media (min-width: 960px) {
  .VPDoc {
    padding: 48px 16px 0 !important;
  }

  .VPDoc .content {
    padding: 0 16px 128px !important;
  }
}

/* 右侧「本页目录」贴近右边缘 */
.VPDoc .aside {
  padding-left: 24px !important;
  padding-right: 8px !important;
}

/* 代码块自动换行：站内代码块都是 JSON / 格式数据，长行不再需要横向滚动。
   主题默认 white-space: pre + code 宽度 fit-content，这里改成 pre-wrap 并让 code 跟随容器宽度。
   无语言标注的代码块外层是 <div class="language-">，同样能被 [class*='language-'] 命中。 */
.vp-doc [class*='language-'] pre,
.vp-doc [class*='language-'] code {
  white-space: pre-wrap !important;
  overflow-wrap: anywhere !important;
  word-break: normal !important;
}

.vp-doc [class*='language-'] code {
  width: auto !important;
  max-width: 100% !important;
}
`
  )
}

/** 站点图标：site/public/favicon.png 存在就拷贝，否则生成 SVG（蓝底白色 E） */
function writeFavicon() {
  fs.mkdirSync(outAbs('public'), { recursive: true })
  if (fs.existsSync(FAVICON_PNG)) {
    fs.copyFileSync(FAVICON_PNG, outAbs('public/favicon.png'))
    return
  }
  fs.writeFileSync(
    outAbs('public/favicon.svg'),
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" role="img" aria-label="EasyEDA 格式资料">
  <rect width="64" height="64" rx="14" fill="#1f6feb" />
  <path d="M18 16h28v7H26v7h17v7H26v7h20v7H18z" fill="#ffffff" />
</svg>
`
  )
}

// ───────────────────────── 7. 原始资源 ─────────────────────────

function copyRawAssets() {
  for (const locale of LOCALES) {
    for (const f of listSkillFiles(locale, 'schemas', (p) => p.endsWith('.json'))) {
      const target = outAbs(`public/${outRel(locale, f)}`)
      fs.mkdirSync(path.dirname(target), { recursive: true })
      fs.copyFileSync(srcAbs(locale, f), target)
    }
  }
  const license = abs('LICENSE')
  if (fs.existsSync(license)) {
    fs.mkdirSync(outAbs('public'), { recursive: true })
    fs.copyFileSync(license, outAbs('public/LICENSE'))
  }
}

// ───────────────────────── 主流程 ─────────────────────────

fs.rmSync(OUT, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 })
fs.mkdirSync(OUT, { recursive: true })

for (const locale of LOCALES) {
  if (!fs.existsSync(srcAbs(locale, ''))) {
    console.error(`[build-docs] 缺少内容目录 ${locale.src}/（${locale.key} 语言）`)
    process.exit(1)
  }
  copyMarkdown(locale)

  const titleMap = new Map()
  for (const tree of MD_TREES) {
    for (const f of listSkillFiles(locale, tree, (p) => p.endsWith('.md'))) titleMap.set(f, titleOfSource(locale, f))
  }
  for (const f of ROOT_MD) titleMap.set(f, titleOfSource(locale, f))
  for (const [k, v] of buildSchemaPages(locale)) titleMap.set(k, v)
  globalTitleMaps.set(locale.key, titleMap)
  buildDirIndexes(locale, titleMap)
  buildHome(locale)
}

writeConfig()
writeTheme()
writeFavicon()
copyRawAssets()

console.log(
  `[build-docs] base=${BASE} locales=${LOCALES.map((l) => l.key).join(',')} markdown=${stats.md} ` +
    `schemaPages=${stats.schemaPages} indexPages=${stats.indexPages} linksRewritten=${stats.rewritten} ` +
    `backlinksStripped=${stats.stripped} -> ${rel(OUT)}`
)
