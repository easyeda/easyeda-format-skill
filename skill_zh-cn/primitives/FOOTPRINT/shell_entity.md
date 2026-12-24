# TPcbShellEntity

> 返回 [FOOTPRINT 图元索引](../../documents/FOOTPRINT.md)

## 定义

外壳实体区域

3D 外壳域里的**实体 / 挖槽区域**，一行一条（`type:"SHELL_ENTITY"`）：在外壳上
**增加实体**（如结构加强）或**挖出槽口**（让位、开孔），两者由 `type` 区分。

它是不是落在**侧面**，取决于有没有绑定侧面基准线：`refs` 里引用了 [TPcbCrease](./crease.md)
的就是**侧面挖槽**，没绑定的则按垂直方向作用于**顶面 / 底面**。

⚠️ 它**取代了已废弃的** [TPcbShellCut](./shellcut.md)（外壳挖槽区域），后者只保留解析兼容。

id 由编辑器生成（随机生成的 16 个小写十六进制字符），形态见 [TElementId](../REFERENCE/t-element-id.md)。

## 字段

| 字段 | 类型 | 必需 | 约束 | 说明 |
|------|------|------|------|------|
| groupId | [TElementId](../REFERENCE/t-element-id.md) | ✓ | - | 分组编号：相同值的图元属于同一组；**未分组时的取值见下**。 ⚠️ **未分组写的是数字 `0`**（不是字符串 `"0"`）——真实数据里 `"groupId":0` 出现 5 千余次，而 `"groupId":"0"` **一次都没有**；FOOTPRINT 文档下该字段**恒为 0**。 成组时才是字符串（组合 id）；未分组的判定是「`groupId` 为空或 FOOTPRINT 文档」，此时写**数字 0**。 ⚠️ 上方的类型 `string` 比实际形态窄（装不下数字 0）——**放宽类型会波及 pro-* 仓的 消费方，需跨仓协调后再改**，故此处暂以说明为准。本文件各 `@example` 里的 `"groupId":"0"` 也是同一问题，同理按“说明为准”处理。 |
| locked | `boolean` | ✓ | - | 是否锁定：锁定后**不能拖拽、不能删除、不能用鼠标键盘调整大小、不能调整形状**。 实际是以**锁弹窗**（`ActionForLockedObjectsDialog`）拦截，用户可在弹窗里选 「解锁并继续」，所以不是硬禁止。 |
| layerId | number \| [ELayerCode](../REFERENCE/e-layer-code.md) | ✓ | - | 层编号。 **第几号是哪一层见 [ELayerCode](../REFERENCE/e-layer-code.md)** —— 那是层编号的枚举（`1` = 顶层、`47` = 孔层 …）， 里面逐条写了每个编号对应的**层类型字符串名**。 ⚠️ 类型写成 **`number \| ELayerCode`** 而不是单用枚举：实际数据里层号本来就是普通数字， 消费方大量按 `number` 传值，收紧成枚举会让那些构造点编译不过。 |
| partitionId | [TElementId](../REFERENCE/t-element-id.md) \| null |  | - | 所属分区编号，为null表示无分区：**值是 `PARTITION` 行的外壳 `id`**（图元 id，不是 uuid） |
| zIndex | `number \| null` |  | - | 同层叠放次序；**写盘不产出本键**，故标为可选。`null` 表示未设置。 |
| type | [EEntityType](../REFERENCE/e-entity-type.md) | ✓ | - | 取值范围：SLOT（挖槽）、ENTITY（实体） |
| entityBelong | [EEntityBelong](../REFERENCE/e-entity-belong.md) \| null |  | - | 实体归属。`null` 表示该类型不适用（`type` 为 `SLOT` 时）。 取值范围：AUTO（自动）、UPPER_SHELLS（上壳）、LOWER_SHELLS（下壳） |
| slotOptions | [ESlotOption](../REFERENCE/e-slot-option.md)[] \| null |  | - | 挖槽选项。`null` 表示该类型不适用（`type` 为 `ENTITY` 时）。 内部的位标志 `Outline=4` / `ScrewPillar=8` / `Entity=16` 会被映射成这三个字符串。 |
| depth | `number` | ✓ | - | 深度 |
| strokeWidth | `number` | ✓ | - | 线宽（mil） |
| path | [TPcbComplexPolygon](../REFERENCE/t-pcb-complex-polygon.md) | ✓ | - | 3D 实体轮廓（**复杂多边形**，即 [TPcbComplexPolygon](../REFERENCE/t-pcb-complex-polygon.md)）：外层数组的每个元素是一条子路径， 每个元素本身又是一个单多边形（[TPcbSinglePolygon](../REFERENCE/t-pcb-single-polygon.md)）。 读法为 **【外轮廓 + 内洞】**，且**只取首个子路径** （读取时只取首个子路径，后续内洞当前不会被使用）。 |
| refs | [TElementId](../REFERENCE/t-element-id.md)[] \| null |  | - | **正向**关联的图元编号：记录的是「本图元引用了哪些图元」（如引用的基准线 id 放在首位）。 【联动增删·解引用不删对方】被引用的图元被删除时，本图元**保留**， 只把引用字段清空并重新上传（不是连带删除）。 `null` 表示无引用。 |

## JSON Schema

→ [查看 JSON Schema](../../schemas/t-pcb-shell-entity.json)

## 校验规则

| 规则 | 级别 | 说明 |
|------|------|------|
| required | ERROR | `groupId`: 必需字段 |
| required | ERROR | `locked`: 必需字段 |
| required | ERROR | `layerId`: 必需字段 |
| required | ERROR | `type`: 必需字段 |
| required | ERROR | `depth`: 必需字段 |
| required | ERROR | `strokeWidth`: 必需字段 |
| required | ERROR | `path`: 必需字段 |
| enum | ERROR | `type`: 允许值: SLOT, ENTITY |
| enum | ERROR | `entityBelong`: 允许值: AUTO, UPPER_SHELLS, LOWER_SHELLS, null |

## 关联图元

_无关联图元_

## 示例

→ [查看示例](../../examples/FOOTPRINT/t-pcb-shell-entity.md)

