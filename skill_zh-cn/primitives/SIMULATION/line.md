# TSchLine

> 返回 [SIMULATION 图元索引](../../documents/SIMULATION.md)

## 定义

单线段

**原理图族里的一根单线段**，一行一条（`type:"LINE"`）——⚠️ **它不是独立图元**：
导线 / 总线都是「组 + 若干线段」的结构，线段靠 `lineGroup` 挂在某个 [TWire](./wire.md) / [TBus](./bus.md) 上，
脱离组单独存在就是悬空引用。

线段只有起止两点、不能拐弯：一条折线形的导线由多条 `LINE` 按同组顺序拼接而成，
样式（描边 / 填充）来自 `TLineStyle`。

【联动增删·必须成组操作】与所属组**同生命周期**：新增 WIRE / BUS 时要一并写出它的 LINE，
删除时要一并删除；同组的 [TSchAttr](./attr.md)（承载 NET 名等）也属同一生命周期，要一起增删。

本行的 `id` 由编辑器生成（随机生成的 16 个小写十六进制字符，文档内唯一）；`lineGroup` 指向所属
WIRE / BUS 的 `id`。图元 id 的几类形态与判别见 [TElementId](../REFERENCE/t-element-id.md)。

## 字段

| 字段 | 类型 | 必需 | 约束 | 说明 |
|------|------|------|------|------|
| lineGroup | `string` | ✓ | - | 所属导线组 / 总线组的 **id**：本线段挂在哪一条 `WIRE` / `BUS` 记录上。 ## 必填，且必须指向**同一文档里真实存在**的组行 值必须等于同一文档中某条 `{"type":"WIRE"}` / `{"type":"BUS"}` 行的 `id` （**推荐**形态见 [TElementId](../REFERENCE/t-element-id.md)：16 个随机小写十六进制字符；不强制校验；不能借用别的图元 id，不能为空串或 `null`）。 **指向不存在的组 = 本条 LINE 被静默丢弃**：解码时找不到宿主组就直接跳过， 不报错、也不补建组，画布上表现为「这条线凭空消失」。 ## 组 id 就是「导线身份」：分错组＝改电路 编辑器**只按这个值把 LINE 归组成导线**，网络的连通关系、NET 名、结点（junction） 全都挂在组这一层（结点本身不落盘，是编辑器按导线端点的重合关系实时推导的），所以： - **新增一条新导线，必须用新生成的组 id**，并连同它的 `WIRE` / `BUS` 行一起写出； 复用一条已有导线的组 id，等于**把新线段并进那条导线**（两条网络被并成一条）； - 两条**互相独立**的导线必须是**两个不同的组 id**；把它们的线段指到同一个组 id， 同样等于**合并导线**——网络被并短，结点按新几何重算，消退/新增的结点都会出现； - 同一条导线的所有线段必须**共用同一个组 id**；拆成多个 id 等于**把导线截断**， 连通性断开、原本的结点消失； - 已存在的线段**不要改写它的 `lineGroup`**，除非确实要合并 / 拆分导线。 组、成员 LINE、成员 [TSchAttr](./attr.md)（NET 名等，经 `parentId` 指向组）**同生命周期**， 一起增、一起删。 ⚠️ [TSchAttr](./attr.md) 上**没有**本字段：同一组的属性用 `parentId` 指向组 id， 两条引用路径必须指向同一个组。 |
| startX | `number` | ✓ | - | 起点坐标 X（0.01 inch） |
| startY | `number` | ✓ | - | 起点坐标 Y（0.01 inch） |
| endX | `number` | ✓ | - | 结束坐标 X（0.01 inch） |
| endY | `number` | ✓ | - | 结束坐标 Y（0.01 inch） |
| yAxisDirection | [TYAxisDirection](../REFERENCE/ty-axis-direction.md) |  | - | Y 轴方向标记：**仅 eprj3 本地文件格式会带**，读盘时被剥离。 取值：`up` = **笛卡尔坐标系（Y 向上）**，本行坐标已按它写出（本地文件固定用它），`down` = **屏幕坐标系（Y 向下）**（编辑器内部与云端的常态） ——**字段缺失等价于它**，两者是同一件事；两套坐标系下同一个形状的 y **互为相反数**。完整语义见 [TYAxisDirection](../REFERENCE/ty-axis-direction.md)。 本类型（`LINE`）翻转的字段是 **`startY` 与 `endY`**（`startX`/`endX` 不动）。 |
| strokeColor | `string \| null` | ✓ | - | 描边颜色：`"#RRGGBB"` 十六进制色值；**null 表示采用主题默认色** 注：本文件各示例中的该字段**一律为 null**，非空色的具体串格式未在示例中出现； 可参照同文件 `TSchPin.color` 的 `@pattern ^$\|^#[0-9A-Fa-f]{6}$`。 |
| strokeStyle | [EStrokeStyle](../REFERENCE/e-stroke-style.md) \| null | ✓ | default: null | 样式, null 为默认 取值范围：SOLID（实线）、SHORT_DASH（短划线）、DOT（点线）、DOT_DASH（点划线） |
| fillColor | `string \| null` | ✓ | - | 填充颜色：`"#RRGGBB"` 十六进制色值；`""` 表示不填充（填充会自动闭合起始点与结束点）； null 表示采用主题默认 |
| strokeWidth | `number \| null` | ✓ | default: null | 宽度：null 表示采用主题默认线宽 单位：**0.01 inch** |
| fillStyle | [ESchFillStyle](../REFERENCE/e-sch-fill-style.md) \| null | ✓ | default: null | 填充样式, null 为默认 取值范围：NONE（无填充）、SOLID（实心填充）、GRID（网格）、HORIZONTAL_LINE（横线）、VERTICAL_LINE（竖线）、RHOMBIC（菱形网格）、LEFT_SLASH_LINE（左斜线）、RIGHT_SLASH_LINE（右斜线） |

## JSON Schema

→ [查看 JSON Schema](../../schemas/t-sch-line.json)

## 校验规则

| 规则 | 级别 | 说明 |
|------|------|------|
| required | ERROR | `lineGroup`: 必需字段 |
| required | ERROR | `startX`: 必需字段 |
| required | ERROR | `startY`: 必需字段 |
| required | ERROR | `endX`: 必需字段 |
| required | ERROR | `endY`: 必需字段 |
| required | ERROR | `strokeColor`: 必需字段 |
| required | ERROR | `strokeStyle`: 必需字段 |
| required | ERROR | `fillColor`: 必需字段 |
| required | ERROR | `strokeWidth`: 必需字段 |
| required | ERROR | `fillStyle`: 必需字段 |
| enum | ERROR | `yAxisDirection`: 允许值: up, down |
| enum | ERROR | `strokeStyle`: 允许值: SOLID, SHORT_DASH, DOT, DOT_DASH, null |
| enum | ERROR | `fillStyle`: 允许值: NONE, SOLID, GRID, HORIZONTAL_LINE, VERTICAL_LINE, RHOMBIC, LEFT_SLASH_LINE, RIGHT_SLASH_LINE, null |

## 关联图元

_无关联图元_

## 示例

→ [查看示例](../../examples/SIMULATION/t-sch-line.md)

