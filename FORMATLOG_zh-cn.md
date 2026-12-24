# 嘉立创EDA专业版格式更新日志

本文件总结嘉立创EDA专业版文件格式(V3+)的变化.

---

## 2026-12-24

V4 校验放宽与颜色编码扩展：id 强校验改推荐、一批字段允许 null、PCB 特殊颜色支持 8 位色。

### id 类字段的强校验放宽为推荐

- `DOCHEAD.client`、`LINE.lineGroup`、表格单元格 `id`（含 `TTableCell` 与 `TSchTable.tableCell[]`）、`CONFIG` 的 `defaultSheet` 等，原先用 16 位十六进制 pattern 在 Schema 里强校验，现 pattern 已移除
- `client` 的新口径：「字符串，不限制长度 / 字符集；**推荐** 16 个随机小写十六进制字符」
- `lineGroup` 的新口径：推荐形态 `TElementId`（16 个小写十六进制字符）但**不强校验**；可为空串或 `null`，指向不存在的 id 时 `LINE` 回落默认样式
- 全库行文统一为「随机生成的 16 个小写十六进制字符（`[0-9a-f]`）」；生成数据时仍按推荐形态写

### 一批字段放宽为可空（`null` 表示未设置）

- 19 个 Schema 的一批字段 `type` 由 `"string"` / `"boolean"` / `"number"` 放宽为 `["string","null"]` 等形式；`required` 均未变
- 原理图侧：`ATTR` 的 `value` / `keyVisible` / `valueVisible`、图形类的 `rotation`（`null` 按 `0` 处理）、`CIRCLE` / `ELLIPSE` / `RECT` / `TEXT` 及 `FONT_STYLE` 相关字段
- PCB / 面板侧：`PAD`、`ATTR`、`IMAGE`、`STRING`、`DIMENSION`、`FILL`、`POLY`、`SHELL_ENTITY`、`PANELIZE` / `PANELIZE_STAMP`、`LAYER_PHYS`、`PAD_NET`、`TM_PCB_COMPONENT` 等类型的一批字段
- 枚举同步追加 `null` 取值：文字对齐 `align`（九宫格方位，含 `FONT_STYLE.align` 与各文字图元的 `text.align`）和 `SHELL_ENTITY.entityBelong`，`null` 表示未设置 / 按默认处理

### PCB 特殊颜色支持 8 位十六进制（含透明度）

- `specialColor` 族字段（`NET` / `ATTR` / `DIMENSION` / `FILL` / `IMAGE` / `POLY` / `STRING` / `TM_PCB_COMPONENT`）的 pattern 由 `^$|^#RRGGBB$` 扩为 `^$|^#RRGGBB$|^#RRGGBBAA$`
- `#RRGGBBAA` 的末两位是透明度（alpha）；字段本身可空，`null` 表示无特殊颜色

### D3 属性颜色支持颜色名

- `D3_ATTRIBUTE` 的 `boardColor` / `sprayColor` pattern 由 `^$|^#RRGGBB$` 扩为 `^$|^#RRGGBB$|^[A-Za-z]+$`，可直接写颜色名（如面板画布的 `white`）

### 面板侧颜色 pattern 锚定修正

- `AUXLINE.color`、`PANEL_CANVAS.coverColor` / `backgroundColor`、`PANEL_POLY` / `PANEL_STRING` 的 `strokeColor` / `fillColor` 原先的 pattern 写作 `^(A)|(B)|(C)|$`，顶层交替的 `|$` 分支使其**匹配任何字符串**、校验形同虚设
- 现统一改写为正确锚定的 `^$|^A$|^B$|^C$` 形式；允许的取值集合不变（空串 / `#RRGGBB` / `rgb(...)` / `cmyk(...)`），但校验真正生效，生成数据时别再依赖「乱写也能过」

### 校验器同步

- `validate.js` / `validate-source.js` 随上述 Schema 与文案同步更新

---

## 2026-12-04

V4 细节补充：吸附范围、退化图元与字段可缺省。

### 吸附范围 snapScope

- `TPreference`（PCB / FOOTPRINT 的 `PREFERENCE` 行）新增可选字段 `snapScope`
- 取值：
  - `ALL_LAYERS`：任意可见层上的对象都可作为吸附目标
  - `CURRENT_LAYER`：只吸附当前激活层上的对象
- 盘上写的就是**成员值字符串本身**，不是 `0` / `1` 数字编号
- 缺省按 `ALL_LAYERS` 处理，与编辑器默认值一致
- 该枚举独立为 `ESnapScope`

### 退化图元与闭合约束

- V4 解码端对几何退化的处理是**静默丢弃整条记录**（不报错、不中断文档），资料层现已逐类写清
- PCB `ARC` 丢弃条件：
  - 首尾重合（想用一条弧表示整圆）
  - `angle` 缺省 / 非有限数，或距 0、距 360 不足 `0.01°`
  - 由两点式算出的半径 ≤ 0 或 > `1e6`
  - 圆心非有限
  - 关键字段缺失
  - 任一坐标绝对值 > `1e15`
- PCB `LINE` 丢弃条件：起终点相距不足约 `0.1` mil，或 `width ≤ 0`
- 文字丢弃条件：PCB `STRING.text` 或原理图 `TEXT.value` 为空串
- `POLY` 的 `ARC` / `CARC` 指令更宽容：`angle` 为 0 / ±360 时只跳过该弧段，整条 `POLY` 保留
- 要求闭合的图元（`POUR` / `REGION` / `TEARDROP` / `PROHIBITAREA` / `SLOT` / `FPC_STIFFENER` / `D3_*`）：
  - `path` 首尾相距超过约 `0.1` mil 或形状无法闭合时，整条丢弃
- 普通层 `POLY` 不要求闭合（落在板框层 `SHEETFRAME` 时除外）

### 字段可缺省与 PRIMITIVE 层号编码

- 依据真实导出语料，V4 把一批**解码端本就允许缺省**的字段从必填放宽为可选，生成数据时可以不写：
  - 原理图侧：`groupId`（未成组时写盘端根本不产出该键）、`locked`（存量导出系统性缺失）、`strikeout`、`startShape` / `endShape`
  - PCB / 面板侧：`VIA.zIndex`（编码端无对应分支）、`unusedInnerLayers`、`propagationDelay`、`IMAGE` / `REGION` / `SHELL_ENTITY` 的 `zIndex`、`CANVAS.altSnapXSize` / `altSnapYSize` / `multiGridRatio`、`PREFERENCE` 的若干布线选项、`PANELIZE` 的镜像 / 旋转 / v 割字段与 `panelizeVersion`、`PANELIZE_SIDE.borderRadius`、`PANEL_CANVAS.backgroundColor`、`PANEL_STRING.italic` / `underline`
- 图元配置 `PRIMITIVE` 的外层 id：
  - 写盘统一把层号放进 id（`["PRIMITIVE", 名称, 层号]`），并从载荷移除 `layerId`
  - 存量 FOOTPRINT 文件仍有「两段 id + 载荷 `layerId`」的旧形态，读盘必须两种都认
  - 删除墓碑必须与写入同形

---

## 2026-10-22

V4 细节补充：统计仿真、孔与槽孔、多部件。

### 仿真设置 NG_SETTING 扩展

- 仿真设置行由 5 个字段扩为 7 个
- 在 AC / DC / TR 三类基础分析之外，新增两类统计分析：
  - **蒙特卡洛**（`mcSetting`）
  - **最坏情况**（`wcSetting`）
- 统计分析载荷包含：
  - 容差列表 `toleranceList`：参数类型 `device` / `model`、容差类别 `percent` / `absolute`、分布 `gaussian` / `uniform`
  - 基础分析 `baseAnalysis`：`transient` / `ac` / `dc`
  - 输出变量
  - 预期范围 / 相位
- `currentSetting` 的取值由 3 个扩为 5 个（新增 `MONTE CARLO` / `WORST CASE`）
- `trSetting` 新增 `calcDcBiasPoint`
- AC / DC / TR 各增可选 `compatMode`（`hsa` / `lta` / `psa` / `ltpsa`）
- 仿真域整体为 V4 新增，V3 无对应文档类型

### 孔定义与槽孔

- V4 把焊盘开孔抽象为 `THoleDef`：**不是图元、不占行**，只是焊盘 `hole` 字段的结构
- `holeType` 取 `ROUND` / `RECT` / `SLOT` / `ROUND_RECT`
- `width` / `height` 单位为 mil：
  - `SLOT` 时 `width` 是槽长、`height` 是孔径
  - `ROUND` 时两者都是孔直径
  - 宽高同为 0 表示无孔
  - 圆角矩形另有 `cornerRadius`
- 焊盘的孔**通常只写在多层焊盘**（`layerId` 为 12）上
- 是否金属化只看同级的 `plated`（`true` = PTH，`false` = NPTH）；过孔没有该字段、恒为金属化
- 板级**槽孔 / 板框挖空**没有独立图元：
  - 它就是一条 `layerId` 为 12、`fillStyle` 为 `SOLID` 的 `FILL`，读回时按层号判定
  - 封装内的无焊盘定位孔同样按多层 `FILL` 落盘

### 层类型命名更正

- `e-layer-type` 的中文含义此前记反，V4 资料已更正：
  - `TOP_SOLDER_MASK` / `BOT_SOLDER_MASK` 是**阻焊**（solder mask）
  - `TOP_PASTE_MASK` / `BOT_PASTE_MASK` 是**助焊**（paste / 锡膏层）
- 生成数据时按英文枚举名取值，不要按中文推测

### 多部件与属性语义

- 多部件符号：
  - SYMBOL 文档里每个 `PART` 行即一个部件，`title` 是部件名，行 id 就是 `partId`
  - 图页上多部件器件落成多条 `COMPONENT` 行，指向同一 SYMBOL、共用位号，各以 `partId` 选部件
  - 各 `COMPONENT` 须共用同一 `Unique ID`
  - 多部件符号由编辑器自动补 `ATTR.key = "Multi-Part Group"` 归组
  - 位号显示为 `{位号}.{多部件序号}`（序号 = `partId` 在 PART 行中的 1 起序号）
- 原理图属性 `value` 中的 `~` 是**上划线 / 低有效**标记：
  - 前置 `~` 到行尾全部上划线
  - 成对 `~…~` 只覆盖中间文字
  - 原文保留在 `value` 内
- PCB 的 `fontFamily` 中 `default` / `default2` / `Serif` / `Sans Serif` 是编辑器内置字体：
  - 只存名字、不存字形路径
  - 不要去找 FONT 文档或 `path`

---

## 2026-09-22

V3（lceda-pro-file-format-v3，2025.10.21 规范）→ V4 对比，V4 条目建立于 2026-09-22。

### 总体架构：基本不变

- 两者同构：工程数据以日志式增量存储
- 每行格式为 `{ "type": "...", "id": "...", "ticket": N }||{ 内层 key-value }|`：
  - `||` 分隔外层（最终一致性框架）与内层（图元原子数据）
  - 行尾带 `|`
  - 键名驼峰
- 平票规则：
  - V3 规范写的是 DOCHEAD 的 `client` **小者保留**
  - V4 文档已明确判优细节并**修正了方向**：判优键是「文档 + 归一化 id」（`type` 不参与比较），ticket 大者胜，平票时 `client` **字典序大者胜**
  - 老 2.0 文档「小者保留」的写法与实现相反，不可照抄

### 文档头 DOCHEAD 与编辑头

- V3 的 DOCHEAD 只有 `docType` / `uuid` / `client` 字段
- V4 增加 `updateTime`（毫秒时间戳）与 `version`（通常与 updateTime 相同）
- 外层写法：
  - V3 示例的 DOCHEAD 行仅 `{ "type": "DOCHEAD" }`（连 ticket 也不带）
  - V4 为 `{ "type":"DOCHEAD","ticket":1 }`（无 id，ticket 由写入方决定）
  - V4 限定 `client` / `uuid` 均为 **16 位小写十六进制**
- V4 新增 **EDIT_HEAD** 编辑头（`uuid` / `username` / `nickname` / `updateTime`），记录文档最后编辑者信息；V3 无对应结构

### 文档类型 docType 扩充

- V3 的 docType 为 11 种：`PROJECT_CONFIG`、`BOARD`、`SCH`、`SCH_PAGE`、`PCB`、`PANEL`、`SYMBOL`、`FOOTPRINT`、`DEVICE`、`BLOB`、`INSTANCE`（变体 / 分组另见 VARIANT、COMPONENT_GROUP）
- V4 的 `t-doc-head` 枚举扩至 **20 种**：
  - `PROJECT_CONFIG` 更名为 `CONFIG`
  - 新增 `EDIT_HEAD`、`PANEL_LIB`（面板库）、`FONT`（字体）、`VARIANT`、`COMPONENT_GROUP` / `COMPONENT_GROUP_DATA`（元件分组及属性）、`SIMULATION`（仿真页）、`SIMULATION_SCH`（仿真原理图）

### 画布 CANVAS

- 两者均为 DOCHEAD 之后的独立 CANVAS 行，字段大体一致：
  - 原理图仅 `originX` / `originY`
  - PCB 含 `unit`、网格 / 栅格 / Alt 栅格尺寸、`gridType`、`multiGridType` / `multiGridRatio` 等
- 差别：
  - V3 的 CANVAS 外层**省略 id**（单例行）；V4 固定写 `"id":"CANVAS"`、`ticket:1`
  - V4 明确 PCB 画布字段全集，并包含 `highlightValue`、`layerBrightness`
  - V4 的 `unit` 仅接受小写字面量 `mm` / `mil`（大写会导致整条 CANVAS 被解码端丢弃）

### 坐标单位与 Y 轴方向

- V3 规定**全局统一 0.01 inch**（PCB 与原理图相同，canvas 的 `unit` 仅是显示单位）
- V4 的 **PCB 坐标改为 mil**：网格 / 栅格尺寸写盘时 ×10、读盘 ÷10
- 原理图沿用 0.01 inch 量级（V4 文档未重述，示例坐标量级与 API 单位一致）
- V4（eprj3 本地工程格式）新增 **`yAxisDirection`** 标记（`up` / `down`）：
  - 本地文件固定 Y 轴向上写出
  - 按图元类型给出逐字段翻转对照表
  - `rotation`、`isMirror`、`zIndex` 及幅值字段不翻转
  - V3 无此机制

### 布尔与颜色编码

- 布尔：
  - V3 规范约定用 `1` / `0`（其自身示例存在 `true` / `false` 混用）
  - V4 统一为 JSON 布尔 `true` / `false`（Schema 以 `type: boolean` 强约束）
- 颜色：
  - V3 仅 `"#RRGGBB"`，透明用 `""`
  - V4 在原理图侧引入 **`null` 表示主题默认色**（`""` 仍表示不填充）
  - V4 在 PCB / 面板侧扩展支持 `rgb(r,g,b)`、`cmyk(...)`、`data:` base64 内嵌图片与 `blob:` 外部引用

### 原子类型与删除机制

- 删除机制一致：
  - 原子删除：内层置为空串 `||""`
  - 文档删除：追加 `DELETE_DOC` 标记行（`{ "isDelete": true }`）
  - 日志保留记录，克隆工程可清除
- V4 进一步明确的易错点：
  - `META` **绝不能**用空串删除（消费方直接取 `dataObj.title`，空串解析为 null 会抛异常并中止整批重放），删 META 走 `DELETE_DOC`
  - `INSTANCE_ATTR` 的空串即「删除该属性」的正确载荷
  - `DELETE_DOC` 的载荷必须是 `isDelete` 对象（发空串会被判成未删除而「复活」文档）
- V4 把 `DELETE_DOC` 及更多控制行纳入 **`e-atom-type` 枚举体系**：
  - V3 已有：`META` / `META_CREATE` / `META_MODIFY` / `INSTANCE_ATTR`
  - V4 新增：`META_SORT`、`META_Z_INDEX`、`VARIANT_GROUPED`、`GROUP_INDEX`、`GROUP_DATA`、`ELE_PLACEHOLDER`、`META_PLACEHOLDER` 等，元数据控制面明显扩展

### 图元类型差异

- 外层 type 命名风格一致（全大写，个别含下划线）
- 主要差异：
  - V3 PCB 圆弧分 `ARC`（两点）与 `CARC`（圆心）两种外层类型；V4 统一为 `ARC`，以 `arcType` 字段（`DOT` 两点 / `CENT` 中心）区分
  - V3 PCB 数据类型中的 `ITEM_ORDER`、`CONNECT`、`PROP`、`REUSE_BLOCK` 未出现在 V4 的 `e-pcb-data-type` 枚举中（移除、更名或内嵌，V4 文档未说明）
  - V4 新增 `X_NET` / `X_NET_GROUP`（xNet 信号逻辑等长）、`D3_ATTRIBUTE`（3D 属性）等外层类型
  - 尺寸标注类型两者一致（`LENGTH` / `RADIUS` / `ANGLE`）

### 新增文档域：仿真与面板库

- V4 新增 **SIMULATION**（仿真页）与 **SIMULATION_SCH**（仿真原理图）两个文档域：
  - 复用原理图图元体系（BUS、WIRE、PART、SCH 图形图元等均有对应示例）
  - 新增 `tdc-source-data`（仿真源数据）图元
- 同时补齐 **PANEL_LIB**（面板库）域及其图元 / 示例
- META 行在 V4 按文档类型由 `tm-*` Schema 家族（`tm-sheet`、`tm-pcb`、`tm-schematic`、`tm-simulation` 等）分别定义，外层 type 仍为 `META`

### 校验工具提示

- 本仓库 `validate.js` 已按 V4 类型全集建立校验映射
- 因 LINE / POLY / ARC / META 等外层名在不同文档域指向不同 Schema，校验时可用：
  - 域前缀别名：`PCB_LINE`、`PANEL_POLY`、`PCB_META` 等
  - 小写 kebab Schema 名：`t-pcb-line`
