# TAuxLine

> Back to [PANEL_LIB Primitive Index](../../documents/PANEL_LIB.md)

## Definition

Auxiliary line.

The atomic type takes the actual value in the data stream (`EPanelDataType.AUX_LINE`'s value is "AUXLINE"; the underscore in the enum member name does not enter the data stream).

⚠️ The parser **does not read** the `layer` field this type inherits from `TPanelBase`: although the writer still writes it, auxiliary lines always land on the auxiliary layer (**ASSIST = 8**), so after decoding it is not restored to the value written in the payload.

The row shell's `id` is the panel form of [TElementId](../REFERENCE/t-element-id.md) (`e` + 16 lowercase hex digits, 17 characters in total).

## Fields

| Field | Type | Required | Constraints | Description |
|------|------|------|------|------|
| groupId | [TElementId](../REFERENCE/t-element-id.md) | ✓ | - | Group id: **write `"0"` when not in a group** (only data produced by the 2.0→3.0 conversion leg may be an **empty string**). In the 3.0 format it is the id of the owning group, and is always `"0"` when there is no group; in the 2.0 positional format it is a numeric index (non-zero marks a group; records with the same group marker form one group), so data converted from it uses the form `e<number>`. |
| layer | number \| [EPanelLayer](../REFERENCE/e-panel-layer.md) | ✓ | min: -1 | Layer: **see [EPanelLayer](../REFERENCE/e-panel-layer.md) for the layer each number denotes** (`1` print layer, `3` board-outline layer, `99` fits all …). Auxiliary lines always land on the "auxiliary drawing layer"; `99` is a **virtual layer**, and anything belonging to it is always exported. |
| locked | `boolean` | ✓ | - | Whether locked: once locked, it **cannot be dragged, deleted, resized with mouse/keyboard, or reshaped**, and hitting it pops a lock warning. ⚠️ **Known exception**: the `Ctrl` + drag anchor-point reshape path has no lock check (it can only be triggered after enabling the "locked primitives are also selectable" filter option). |
| zIndex | `number \| null` | ✓ | default: null | Stacking order: larger is higher. When duplicate values are detected, all are renumbered by primitive order (index+1); without duplicates they are kept as-is. **The default is `null`** (not 0); readers treat `null` as 0. ⚠️ `null` conflicts with "minimum 0", so this field **has no lower bound** and only keeps the default tag. |
| visible | `boolean` | ✓ | - | Whether visible |
| cover | `number \| null` | ✓ | - | Whether the cover layer is applied: a 0/1 boolean switch (Cover in the properties panel), unrelated to opacity. For opacity see transScope/transPrint/transWhite; for cover color see [TPanelCanvas](./canvas.md)'s `coverColor`. `null` means unset and the default cover setting applies. |
| name | `string` | ✓ | - | Name |
| x | `number` | ✓ | - | X (0.01 inch) |
| y | `number` | ✓ | - | Y (0.01 inch) |
| rotation | `number` | ✓ | min: 0, max: 360 | Rotation angle (in degrees, ⚠️ **clockwise is positive**) ⚠️ The panel has **two opposite directions**: this field and `TPanelDimension.rotation` are **clockwise**, while the `rotation` of `POLY` / `STRING` is **counter-clockwise**. Do not read them by the same convention. In addition this field **doubles as the type discriminator**: `0` / `180` / `360` = horizontal, `90` / `270` = vertical. |
| strokeWidth | `number` | ✓ | min: 0 | Stroke width (reserved, not a canvas dimension) Unit: **0.01 inch** |
| strokeStyle | [EStrokeStyle](../REFERENCE/e-stroke-style.md) \| null | ✓ | default: null | Line style: null means default Allowed values: SOLID (Solid line), SHORT_DASH (Short dash), DOT (Dotted line), DOT_DASH (Dot-dash line) |
| color | `string` | ✓ | pattern: ^$\|^#[0-9A-Fa-f]{6}$\|^rgb\(\d{1,3},\d{1,3},\d{1,3}\)$\|^cmyk\(\d{1,3},\d{1,3},\d{1,3},\d{1,3}\)$ | Color |
| length | `number` | ✓ | min: 0 | Length: also serves as the **point/line discriminator** — `0` for an auxiliary point, `100` for an auxiliary line (hard-coded by primitive type) |

## JSON Schema

→ [View JSON Schema](../../schemas/t-aux-line.json)

## Validation Rules

| Rule | Level | Description |
|------|------|------|
| required | ERROR | `groupId`: required field |
| required | ERROR | `layer`: required field |
| required | ERROR | `locked`: required field |
| required | ERROR | `zIndex`: required field |
| required | ERROR | `visible`: required field |
| required | ERROR | `cover`: required field |
| required | ERROR | `name`: required field |
| required | ERROR | `x`: required field |
| required | ERROR | `y`: required field |
| required | ERROR | `rotation`: required field |
| required | ERROR | `strokeWidth`: required field |
| required | ERROR | `strokeStyle`: required field |
| required | ERROR | `color`: required field |
| required | ERROR | `length`: required field |
| minimum | ERROR | `layer`: minimum: -1 |
| minimum | ERROR | `rotation`: minimum: 0 |
| maximum | ERROR | `rotation`: maximum: 360 |
| minimum | ERROR | `strokeWidth`: minimum: 0 |
| enum | ERROR | `strokeStyle`: allowed values: SOLID, SHORT_DASH, DOT, DOT_DASH, null |
| pattern | ERROR | `color`: pattern: ^$\|^#[0-9A-Fa-f]{6}$\|^rgb\(\d{1,3},\d{1,3},\d{1,3}\)$\|^cmyk\(\d{1,3},\d{1,3},\d{1,3},\d{1,3}\)$ |
| minimum | ERROR | `length`: minimum: 0 |

## Related Primitives

_No related primitives_

## Examples

→ [View example](../../examples/PANEL_LIB/t-aux-line.md)

