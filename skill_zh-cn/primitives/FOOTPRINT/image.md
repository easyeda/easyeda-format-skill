# TPcbImage

> 返回 [FOOTPRINT 图元索引](../../documents/FOOTPRINT.md)

## 定义

图片

与 `REGION` 极为类似，但它**没有逐顶点数据**——图元本身只有「起始点 + 宽高 + 旋转角度 +
是否镜像」，所以控制点（3.0 有 8 个：4 角 + 4 边中点）做的仍是**整图的缩放 / 翻转 / 旋转**，
不能自由改形态。在 DRC 视角下它按**无网络的矩形区域**参与碰撞（`PcbboxShape` 的 net 恒为空串）。

⚠️ 2.0 文档写「**没有控制点**」与「由起始点 / **结束点** / 旋转角度 / 是否镜像定义」，
这两句在 3.0 都已过时：本类型是 `startX` / `startY` + `width` / `height`，**没有结束点**。

id 由编辑器生成（随机生成的 16 个小写十六进制字符），形态见 [TElementId](../REFERENCE/t-element-id.md)。

## 字段

| 字段 | 类型 | 必需 | 约束 | 说明 |
|------|------|------|------|------|
| groupId | [TElementId](../REFERENCE/t-element-id.md) | ✓ | - | 分组编号：相同值的图元属于同一组；**未分组时的取值见下**。 ⚠️ **未分组写的是数字 `0`**（不是字符串 `"0"`）——真实数据里 `"groupId":0` 出现 5 千余次，而 `"groupId":"0"` **一次都没有**；FOOTPRINT 文档下该字段**恒为 0**。 成组时才是字符串（组合 id）；未分组的判定是「`groupId` 为空或 FOOTPRINT 文档」，此时写**数字 0**。 ⚠️ 上方的类型 `string` 比实际形态窄（装不下数字 0）——**放宽类型会波及 pro-* 仓的 消费方，需跨仓协调后再改**，故此处暂以说明为准。本文件各 `@example` 里的 `"groupId":"0"` 也是同一问题，同理按“说明为准”处理。 |
| locked | `boolean` | ✓ | - | 是否锁定：锁定后**不能拖拽、不能删除、不能用鼠标键盘调整大小、不能调整形状**。 实际是以**锁弹窗**（`ActionForLockedObjectsDialog`）拦截，用户可在弹窗里选 「解锁并继续」，所以不是硬禁止。 |
| layerId | number \| [ELayerCode](../REFERENCE/e-layer-code.md) | ✓ | - | 层编号。 **第几号是哪一层见 [ELayerCode](../REFERENCE/e-layer-code.md)** —— 那是层编号的枚举（`1` = 顶层、`47` = 孔层 …）， 里面逐条写了每个编号对应的**层类型字符串名**。 ⚠️ 类型写成 **`number \| ELayerCode`** 而不是单用枚举：实际数据里层号本来就是普通数字， 消费方大量按 `number` 传值，收紧成枚举会让那些构造点编译不过。 |
| partitionId | [TElementId](../REFERENCE/t-element-id.md) \| null |  | - | 所属分区编号，为null表示无分区：**值是 `PARTITION` 行的外壳 `id`**（图元 id，不是 uuid） |
| zIndex | `number \| null` |  | - | 同层叠放次序；**写盘不产出本键**，故标为可选。`null` 表示未设置。 |
| startX | `number` | ✓ | - | 左上 X（mil） |
| startY | `number` | ✓ | - | 左上 Y（mil） |
| width | `number` | ✓ | - | 宽（mil） |
| height | `number` | ✓ | - | 高（mil） |
| angle | `number` | ✓ | - | 旋转角度（角度制，**逆时针为正**），绕 起始 点 |
| mirror | `boolean` | ✓ | - | 原始图片是否水平镜像，镜像以原始图片 BBox 中点进行水平镜像 |
| path | [TPcbComplexPolygon](../REFERENCE/t-pcb-complex-polygon.md) | ✓ | - | 图片轮廓（**复杂多边形**，即 [TPcbComplexPolygon](../REFERENCE/t-pcb-complex-polygon.md)）：外层数组的每个元素是一条子路径， 每个元素本身又是一个单多边形（[TPcbSinglePolygon](../REFERENCE/t-pcb-single-polygon.md)）。 读法为 **【并列】**，且**所有子路径都会被解析**——**本类型与 BOARD / POUR 等不同**： 读取端把整个 `path` 数组交给多边形解析、**不执行** `path = path[0]`， 所以「首个子路径是外轮廓、其后每个子路径都是内洞」与「后续内洞当前不会被使用」 这两句**对本类型都不成立**。 注意：这里存储的是**原始数据**，整个生命周期不需要调整。 |
| specialColor | `string \| null` |  | pattern: ^$\|^#[0-9A-Fa-f]{6}$\|^#[0-9A-Fa-f]{8}$ | 特殊颜色（丝印色）。 ⚠️ **不是可以随便填的自由字段**，有前置条件：**只有在顶层/底层丝印层、且模型 带有丝印色、且不属于任何父图元时才写**，否则恒为 `null`（表示无特殊颜色）。 同款门禁还有 [TPcbString](./string.md) / [TPcbAttr](./attr.md) / [TPcbDimension](./dimension.md)； 而 [TPcbPoly](./poly.md) / [TPcbFill](./fill.md) 的 `specialColor` **没有**这条限制（直接取丝印色）。 |

## JSON Schema

→ [查看 JSON Schema](../../schemas/t-pcb-image.json)

## 校验规则

| 规则 | 级别 | 说明 |
|------|------|------|
| required | ERROR | `groupId`: 必需字段 |
| required | ERROR | `locked`: 必需字段 |
| required | ERROR | `layerId`: 必需字段 |
| required | ERROR | `startX`: 必需字段 |
| required | ERROR | `startY`: 必需字段 |
| required | ERROR | `width`: 必需字段 |
| required | ERROR | `height`: 必需字段 |
| required | ERROR | `angle`: 必需字段 |
| required | ERROR | `mirror`: 必需字段 |
| required | ERROR | `path`: 必需字段 |
| pattern | ERROR | `specialColor`: 匹配模式: ^$\|^#[0-9A-Fa-f]{6}$\|^#[0-9A-Fa-f]{8}$ |

## 关联图元

_无关联图元_

## 示例

→ [查看示例](../../examples/FOOTPRINT/t-pcb-image.md)

