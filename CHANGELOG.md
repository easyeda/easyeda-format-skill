# 更新日志

本项目所有显著变更记录在此文件中。

格式参考 [Keep a Changelog](https://keepachangelog.com/zh-CN/1.1.0/)，版本号遵循 [语义化版本 2.0.0](https://semver.org/lang/zh-CN/)。

## [2.1.1] - 2026-12-08

### 修复

- 修复站点改成中英双语后顶部搜索框消失的问题：VitePress 的本地搜索插件与 `__VP_LOCAL_SEARCH__` 开关只识别根级 `themeConfig.search`，原先只写在 `locales.*.themeConfig` 里，搜索组件不渲染、索引也不生成；现在生成的配置补上根级 `themeConfig.search`（各语言的搜索选项与中文界面文案仍由 `locales.*.themeConfig.search` 提供）

## [2.1.0] - 2026-12-08

### 变更

- 在线文档站点默认语言改为英文：根路径 `/` 为 English（来源 `skill_en/`），简体中文移到 `/zh-cn/`（来源 `skill_zh-cn/`）；生成目录相应变为 `site/docs/`（英文）与 `site/docs/zh-cn/`（中文），原始 Schema JSON 分别在 `public/schemas/` 与 `public/zh-cn/schemas/`
- `site/build-docs.mjs` 的语言表调整为 `root` = English、`zh-cn` = 简体中文，站点标题 / 描述与首页「查找技巧」里的目录索引链接都按语言前缀生成，不再硬编码路径
- 仓库根 `README.md` 改为英文在前、中文在后：顶部提供 `English` / `简体中文` 跳转链接，中文段落内可跳回英文；仓库结构、安装、使用、许可证各节两种语言各写一遍
- 左侧导航的 JSON Schema 折叠分组标题去掉括号及括号内容（如「枚举（e*）（12）」→「枚举」），不再显示命名前缀提示与条目数量

## [2.0.0] - 2026-12-08

### 新增

- 仓库拆分为中英两个 skill 目录：`skill_zh-cn/`（简体中文）与 `skill_en/`（English），各自是完整可安装的技能（`SKILL.md`、`README.md`、`types-index.md`、`documents/`、`primitives/`、`examples/`、`schemas/`、`validate.js`、`validate-source.js`、`package.json`、`LICENSE`）
- 发布包改为两个语言版本：`easyeda-format-skill_zh-cn.zip` 与 `easyeda-format-skill_en.zip`，压缩包内顶层目录统一为技能名 `easyeda-format/`；另把英文包复制为 `easyeda-format-skill.zip`，旧的固定下载链接 `releases/latest/download/easyeda-format-skill.zip` 继续可用
- 在线文档站点支持中英切换：中文在 `/`（来源 `skill_zh-cn/`）、英文在 `/en/`（来源 `skill_en/`），导航栏自动生成语言切换菜单，两种语言各有独立的导航、侧边栏、首页、目录索引与界面文案

### 变更

- 站点脚本从 `site` 分支移回 `main` 的 `site/` 维护（`site` 分支删除），`.gitignore` 只忽略 `site/node_modules`、`site/docs`、`site/dist`；`.github/workflows/docs.yml` 不再从 `site` 分支取脚本
- 仓库根 `README.md` 重写：说明各目录作用，并改为引导用户下载 Release 产物安装（不再建议把整个仓库 clone 进技能目录）
- `site/build-docs.mjs` 改为按语言读取 `skill_zh-cn/` 与 `skill_en/`，仓库根的 `FORMATLOG.md`（中英双语）两种语言都发布；skill 内的 `README.md` / `SKILL.md` / `CHANGELOG.md` 仍不发布
- 代码块自动换行（`white-space: pre-wrap`）与站点图标 / 左上角 logo（`site/public/favicon.png`）随站点脚本一并回到 `main`

## [1.7.2] - 2026-12-05

### 变更

- GitHub Release 标题由 `EasyEDA Format Skill v2026-12-04` 改为仅日期 `2026-12-04`（tag 仍为 `v2026-12-04`）

## [1.7.1] - 2026-12-05

### 变更

- README（中英双语）在简介后补充在线文档站点地址 <https://easyeda.github.io/easyeda-format-skill/>

## [1.7.0] - 2026-12-05

### 新增

- 站点脚本迁移到独立分支 `site`（孤儿分支，只含 `site/`）：`main` 不再包含站点文件，`.gitignore` 忽略整个 `site/`，clone `main` 安装 skill 的用户不会在技能目录里看到站点脚本
- `.github/workflows/docs.yml` 在构建前从 `site` 分支取出 `site/`（`git fetch --depth=1 origin site` + `git checkout FETCH_HEAD -- site/`）

### 变更

- 在线文档站点只展示格式资料：仓库 `README.md`、`SKILL.md`、`CHANGELOG.md` 不再生成页面；首页改为脚本生成的「站点介绍 + 说明 + 建议阅读顺序」普通文档页（保留左侧导航）
- 侧边栏改为全站统一的一条，顺序即阅读顺序：开始（站点介绍 / 类型索引 / 格式更新日志）→ 文档层 → 图元层 → 示例层 → JSON Schema；顶部导航同步去掉「更新日志」
- 站点副本中剔除 `documents/*.md` 里指向 `SKILL.md` 的整行返回链接（共 30 处），行内链接改指向站点首页

## [1.6.1] - 2026-12-05

### 变更

- Release 版本号改为只取日期：`v<FORMATLOG.md 最新条目日期>`（如 `v2026-12-04`），去掉 commit 短 sha；同一天多次推送时把 tag 强制移到最新 commit，并刷新 Release 说明与 zip 产物

## [1.6.0] - 2026-12-05

### 新增

- 新增在线文档站点：`.github/workflows/docs.yml` 在每次推送 `main` 时用 VitePress 构建并发布到 GitHub Pages；构建脚本与依赖全部隔离在 `site/`，只读取仓库内容，不影响 skill 本体
- `site/build-docs.mjs` 为 `schemas/*.json` 各生成一个可读页面（语法高亮 + 原始 JSON 链接），生成目录索引页，改写 `.json` / 目录链接，并配置分域侧边栏与中文本地搜索
- 新增 `.github/workflows/release.yml`：每次推送 `main` 自动打包 skill（仅必需文件，排除 `site/`、`.github/`、`node_modules/`）并创建 GitHub Release，tag 取 `FORMATLOG.md` 最新条目日期 + commit 短 sha；产物文件名固定为 `easyeda-format-skill.zip`，因此 `releases/latest/download/easyeda-format-skill.zip` 是稳定的最新下载链接

### 变更

- README 安装方式三改为「下载发布包（无需 git）」，中英双语同步，并给出上述固定下载链接

## [1.5.0] - 2026-12-04

### 新增

- 新增整文件校验器 `validate-source.js`（零依赖 CJS，随 skill 提供）：对**完整的** eprj3 源码文本（多行原子 / 多个 DOCHEAD 段，后缀不限）校验行结构、JSON、文档头、必填字段、跨原子引用（`lineGroup → WIRE/BUS`、`groupId → GROUP`、`PAD_NET → COMPONENT` 等）与成组关系；支持 `--doc` / `--json` / `--no-schema` / `--lenient` / `--quiet` / `--max-problems` / `--fail-on-warning`。SKILL.md 与 README 增加「整文件必须 `ok: true`」的流程与检查项
- 新增 `ESnapScope` 吸附范围枚举（`ALL_LAYERS` / `CURRENT_LAYER`），用于 `TPreference.snapScope`（PCB / FOOTPRINT），缺省按 `ALL_LAYERS` 处理；补齐 `schemas/e-snap-scope.json`、`primitives/REFERENCE/e-snap-scope.md`、`examples/REFERENCE/e-snap-scope.md`，并同步 `documents/REFERENCE.md`、`types-index.md`、`validate.js` 映射与 `TPreference`
- `schemas/index.json` 由类型名清单扩充为完整 Schema 注册索引（199 项，含 `name` / `file` / `docTypes` / `primitiveType`）

### 修复

- 依据真实导出语料放宽一批字段的必填约束（解码端本就允许缺省）：
  - 原理图三域（SCH_PAGE / SYMBOL / SIMULATION）：基类 `groupId`；`TEXT` / `OBJ` / `CIRCLE` / `ATTR` 的 `locked`；`TSchAttr.strikeout`、`TSchPoly.startShape` / `endShape`；`tm-sch-component` 的 `groupId` / `locked`
  - PCB / FOOTPRINT：`VIA` 的 `zIndex` / `unusedInnerLayers` / `propagationDelay`；`IMAGE` / `REGION` / `SHELL_ENTITY` 的 `zIndex`；`PAD` / `PAD_NET` 的 `propagationDelay`；`CANVAS` 的 `altSnapXSize` / `altSnapYSize` / `multiGridRatio`；`PREFERENCE` 的 `pushVia` / `currentPathOptimization4BePushed` / `removeCircuitsContainingVias` / `removeAntenna`；`PANELIZE` 的镜像 / 旋转 / v 割字段与 `panelizeVersion`；`PANELIZE_SIDE.borderRadius`
  - 面板：`PANEL_CANVAS.backgroundColor`、`PANEL_STRING.italic` / `underline`
- 补全退化图元的读盘丢弃规则：PCB `ARC`（首尾重合、角度退化、半径异常、字段缺失或坐标越界）、`LINE`（零长或 `width ≤ 0`）、`STRING` 的 `text` 为空串；SCH `TEXT` 的 `value` 为空串——均整条丢弃且不报错。`POLY` 的 `ARC` / `CARC` 指令遇退化角度只跳过该弧段；要求闭合的 `POUR` / `REGION` / `TEARDROP` / `PROHIBITAREA` / `SLOT` / `FPC_STIFFENER` / `D3_*` 首尾不相接时整条丢弃
- 澄清 `PRIMITIVE` 的层号编码：写盘统一为 `["PRIMITIVE", 名称, 层号]` 且载荷不再带 `layerId`；存量 FOOTPRINT 的「两段 id + 载荷 layerId」旧形态读盘仍需兼容，删除墓碑必须与写入同形

### 变更

- 品牌与文案统一去掉「Pro」：包名 `easyeda-pro-format-skill` → `easyeda-format-skill`，README / SKILL.md / package.json 描述统一为 EasyEDA（技能名 `easyeda-format-skill` 不变）
- 全部 Schema 描述统一为 LF 行尾（清除 `\r\n`），并据此全量刷新 primitives / examples 的字段表与校验规则表

## [1.4.0] - 2026-10-22

### 新增

- REFERENCE 域新增 `THoleDef`（孔定义，`null` 表示无孔）：`holeType`（`ROUND` / `RECT` / `SLOT` / `ROUND_RECT`）、`width` / `height`（mil；`SLOT` 时 `width` 为槽长、`height` 为孔径，`ROUND` 时两者均为直径）、`cornerRadius`；同步补齐 `primitives/`、`examples/`、`types-index.md`、`documents/REFERENCE.md` 与 `validate.js` 映射
- 仿真设置 `NG_SETTING` 新增蒙特卡洛 `mcSetting` 与最坏情况 `wcSetting`（容差列表、基础分析、输出变量、预期范围 / 相位）；`currentSetting` 枚举扩为 `AC` / `DC` / `TR` / `MONTE CARLO` / `WORST CASE`；`trSetting` 新增 `calcDcBiasPoint`，AC / DC / TR 各增可选 `compatMode`
- 新增并注册到 `schemas/index.json`、`validate.js` 的相关类型：`TMCSetting`、`TWCSetting`、`TStatBaseAnalysis`、`TToleranceItem`、`TToleranceType`、`TToleranceDistribution`、`TExpectedRange`、`TExpectedPhase`、`TAcAnalysisType`、`TCompatMode`、`TCurrentSetting`

### 修复

- 修正层类型中文含义：`TOP_SOLDER_MASK` / `BOT_SOLDER_MASK` 为**阻焊**，`TOP_PASTE_MASK` / `BOT_PASTE_MASK` 为**助焊**（此前两者互换）
- PCB / FOOTPRINT `FILL` 补充槽孔语义：`layerId` 为 12（多层）的 FILL 即槽孔（Slot Region），盘上**没有**独立 `SLOT` 图元；无焊盘定位孔同样落为多层 FILL

### 变更

- 焊盘 `hole` 字段改链接到 `THoleDef`；`plated` 明确为区分 PTH / NPTH 的**唯一**字段（过孔无此字段、恒金属化）
- `fontFamily` 补充内置字体说明：`default` / `default2` / `Serif` / `Sans Serif` 只存字体名、不存字形路径，无需关联 FONT 文档（PCB 图元与尺寸标注同步）
- 属性键语义补充：`Unique ID` 为物理器件实例标识（多部件各元件须共用）；`Reuse Block` / `Group ID` / `Channel ID` 释义
- 原理图属性 `value` 新增 `~` 上划线（低电平 / 低有效）标记规则
- `PART` 新增多部件（多 PART）语义：`partId` 选取部件、`Multi-Part Group` 归组、位号显示为 `{位号}.{序号}`、同器件各元件共用 `Unique ID`
- 同步刷新 SCH_PAGE / SIMULATION / SYMBOL 三域的 `ng_setting`、`part` 文档与示例
- `package.json` 包名统一为 `easyeda-pro-format-skill`

## [1.3.0] - 2026-09-22

### 新增

- `validate.js` 支持 `--doc <docType>` 显式指定文档类型，支持整行格式（`{外层}||{内层}|`）直接校验；输出新增 `type` / `schema` 字段
- `validate.js` 新增一批 Schema 映射：`t-doc-uuid` 家族、`t-element-id` 家族、`e-layer-code` / `e-layer-type` / `e-panel-layer`、`t-layer-wire` 等

### 变更

- SKILL.md 重写核心章节：行终止符（LF）规则；最终一致性判优（判优键为「文档 + 归一化 id」，`type` 不参与；平票时 `client` 字典序大者胜，修正老文档的相反描述）；删除语义细节（`META` 不可空串删除、`DELETE_DOC` 载荷不可互换）；新增类型名与文档类型前缀对照表（`PCB_LINE` 前缀 / `--doc` / 裸名优先级）
- 修正 DOCHEAD 规则：外层仅 `type` + `ticket`（无 id），`client` / `uuid` 限定 16 位小写十六进制；CANVAS 仅存在于含画布的文档类型
- 全量刷新资料层：documents（15）、primitives（186）、examples（186）、schemas（136）及 types-index.md

## [1.2.1] - 2026-09-22

### 新增

- 新增 `format-updatelog.md`：中英双语的格式更新日志，首条为嘉立创EDA Pro V3（2025.10.21 规范）与 V4 格式的对比总结（文档头、docType、坐标单位、布尔/颜色编码、图元类型等 10 个主题）；后续格式大变更将补充新条目

## [1.2.0] - 2026-09-21

### 变更

- 完善双语 README 与 SKILL.md 的流程及格式说明（`bee647f`）
- 新增 Schema：`tmc-setting.json`、`twc-setting.json`，大幅扩充 `tng-setting.json`
- 更新 `types-index.md` 类型索引与 `validate.js` 类型映射
- 补充各领域文档层与图元层的详细描述，修正示例数据，新增 `t-pcb-x-nets-group` 等示例

## [1.1.0] - 2026-09-18

### 新增

- 新增 FONT 文档域：`documents/FONT.md` 与示例 `examples/FONT/tm-font.md`（`12a027e`）
- 扩充 SIMULATION、CONFIG 领域文档与示例（`e-setting-type` 等）
- 新增 `ty-axis-direction` 等 Schema

### 变更

- 全面刷新 `types-index.md`（中文名 → 类型名 → 文档路径索引）
- 大幅扩展 `validate.js` 校验逻辑
- 更新多个 JSON Schema（`t-sch-table`、`t-table-cell`、`tm-sch-component` 等）
- 修正 PCB / FOOTPRINT / SYMBOL 等领域大量示例数据的格式

## [1.0.1] - 2026-09-09

### 修复（`b2170ff`）

- 去重 7 个 Schema 中导致 Ajv 元校验失败的 `enum` / `required` 重复项：`t-panelize`、`e-panelize-version`、`version`、`ascii`、`tp-panel`、`tp-panel-lib`、`tp-simulation`
- `validate.js` 为 `ajv.compile()` 增加异常保护：Schema 非法时返回结构化错误而非崩溃
- `validate.js` 的 `TYPE_MAP` 补充缺失图元类型别名：`AUXLINE`、`FONT`、`PCB_*` / `PANEL_*` 域前缀、各文档类型的 META 行
- README 校验脚本示例恢复为与 SKILL.md 一致的用法

## [1.0.0] - 2026-09-09

### 首次发布（`b8b0efe`、`1ab893a`）

- 收录技能全量内容：`SKILL.md`、`types-index.md`、`documents/`（13 个领域）、`primitives/`、`examples/`、`schemas/`（252 个 JSON Schema）
- `validate.js` 格式验证脚本（基于 ajv），附 `package.json` 与 `.gitignore`
- 双语 README（简体中文 / English），MIT 许可证
