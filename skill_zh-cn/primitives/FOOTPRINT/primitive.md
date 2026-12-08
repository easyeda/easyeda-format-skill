# TPrimitive

> 返回 [FOOTPRINT 图元索引](../../documents/FOOTPRINT.md)

## 定义

图元配置

【外层数据id构造】id 是**数组串** `["PRIMITIVE", 名称]`，**层号是可选第三段**：
带层号时追加为 `["PRIMITIVE", 名称, 层号]`，不带层号时保持两段。
**写盘统一走「层号进 id」**（PCB 与 FOOTPRINT 同形，`encode/primitive.ts` 单点构造）；
但**存量 FOOTPRINT 文件**里还有「两段 id + 载荷带 layerId」的旧形态，
解析时两种都必须认，不能假定固定 2 段、也不能假定载荷一定没有 layerId。
- **第 1 段** `"PRIMITIVE"` —— 固定前缀；
- **第 2 段「名称」** —— **图元的配置名**（如 `"ALL"`，表示这条配置适用于所有图元），
  是一串标识文本，**不是任何行的 id**；
- **可选的第 3 段** —— 层号，与 [TLayerWire](./layer.md) 的 `layerId` 是同一套层编号。
（数组串是**键式 id**，见 [TKeyedElementId](../REFERENCE/t-keyed-element-id.md)。）

删除是**空载荷墓碑**：层号没有载荷可挂，只能留在 id 里。所以写与删必须同形，
否则就是两个 key、墓碑永远删不到目标行（PRO-159502）。

## 字段

| 字段 | 类型 | 必需 | 约束 | 说明 |
|------|------|------|------|------|
| display | `boolean` | ✓ | - | 是否显示 |
| pick | `boolean` |  | - | 是否可拾取 |
| transparency | `number` |  | - | 透明度 |
| color | `string` |  | pattern: ^$\|^#[0-9A-Fa-f]{6}$ | 颜色 |
| layerId | number \| [ELayerCode](../REFERENCE/e-layer-code.md) |  | - | 层 id。 ⚠️ **写盘时它在 id 的第三段，不在载荷里**：编码端 `encodePrimitive` 把层号推进外壳 id（id 变成 `["PRIMITIVE", 图元名, 层号]`）并从载荷里摘掉。 **例外是存量 FOOTPRINT 文件**——旧写法把层号留在载荷、id 只有两段； 解码端会把它读回本字段，所以读到这一步时两种来源的 `layerId` 都在。 **第几号是哪一层见 [ELayerCode](../REFERENCE/e-layer-code.md)**（`1` = 顶层、`47` = 孔层 …）。 |
| viewMode | [EPrimitiveViewMode](../REFERENCE/e-primitive-view-mode.md) |  | - | 取值范围：NORMAL（正常视图）、OUTLINE（轮廓视图） |

## JSON Schema

→ [查看 JSON Schema](../../schemas/t-primitive.json)

## 校验规则

| 规则 | 级别 | 说明 |
|------|------|------|
| required | ERROR | `display`: 必需字段 |
| pattern | ERROR | `color`: 匹配模式: ^$\|^#[0-9A-Fa-f]{6}$ |
| enum | ERROR | `viewMode`: 允许值: NORMAL, OUTLINE |

## 关联图元

_无关联图元_

## 示例

→ [查看示例](../../examples/FOOTPRINT/t-primitive.md)

