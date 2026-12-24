# TPanelPoly

> Back to [PANEL_LIB Primitive Index](../../documents/PANEL_LIB.md)

## Definition

Panel polygon.

The **area shape** in the panel family (PANEL / PANEL_LIB), one per line (`type:"POLY"`).
Shapes laid out by layer on the panel (board outline, cutouts / holes, lighting, bulges, etc.) are all expressed by it;
which layer it belongs to is decided by `layer` (see `TPanelBase` for layer values).

The outline is a **complex polygon** `ploys`: **the first ring is the outer contour and subsequent rings are inner holes**, so one primitive can draw a shape with holes;
stroke and fill can be toggled by `displayStroke` / `displayFill`; besides solid colors, fill also supports **embedded images** and **external references**.

⚠️ This type **has no `x` / `y`**; position, rotation and scaling all live in `matrix`; `rotation` is only the control-point angle.

The row shell's `id` is the **panel form** of [TElementId](../REFERENCE/t-element-id.md): `e` prefix + 16 lowercase hex digits, 17 characters in total.

## Fields

| Field | Type | Required | Constraints | Description |
|------|------|------|------|------|
| groupId | [TElementId](../REFERENCE/t-element-id.md) | ✓ | - | Group id: **write `"0"` when not in a group** (only data produced by the 2.0→3.0 conversion leg may be an **empty string**). In the 3.0 format it is the id of the owning group, and is always `"0"` when there is no group; in the 2.0 positional format it is a numeric index (non-zero marks a group; records with the same group marker form one group), so data converted from it uses the form `e<number>`. |
| layer | number \| [EPanelLayer](../REFERENCE/e-panel-layer.md) | ✓ | min: -1 | Layer: **see [EPanelLayer](../REFERENCE/e-panel-layer.md) for the layer each number denotes** (`1` print layer, `3` board-outline layer, `99` fits all …). Auxiliary lines always land on the "auxiliary drawing layer"; `99` is a **virtual layer**, and anything belonging to it is always exported. |
| locked | `boolean` | ✓ | - | Whether locked: once locked, it **cannot be dragged, deleted, resized with mouse/keyboard, or reshaped**, and hitting it pops a lock warning. ⚠️ **Known exception**: the `Ctrl` + drag anchor-point reshape path has no lock check (it can only be triggered after enabling the "locked primitives are also selectable" filter option). |
| zIndex | `number \| null` | ✓ | default: null | Stacking order: larger is higher. When duplicate values are detected, all are renumbered by primitive order (index+1); without duplicates they are kept as-is. **The default is `null`** (not 0); readers treat `null` as 0. ⚠️ `null` conflicts with "minimum 0", so this field **has no lower bound** and only keeps the default tag. |
| valid | `boolean` | ✓ | - | Whether enabled |
| visible | `boolean` | ✓ | - | Whether visible |
| cover | `number \| null` | ✓ | - | Whether the cover layer is applied: a 0/1 boolean switch (Cover in the properties panel), unrelated to opacity. For opacity see transScope/transPrint/transWhite; for cover color see [TPanelCanvas](./canvas.md)'s `coverColor`. `null` means unset and the default cover setting applies. |
| name | `string` | ✓ | - | Name |
| rotation | `number` | ✓ | min: 0, max: 360 | Control-point rotation angle (in degrees, **counter-clockwise is positive**) |
| strokeWidth | `number` | ✓ | min: 0 | Stroke width Unit: **0.01 inch** |
| strokeStyle | [EStrokeStyle](../REFERENCE/e-stroke-style.md) \| null | ✓ | default: null | Line style: null means default Allowed values: SOLID (Solid line), SHORT_DASH (Short dash), DOT (Dotted line), DOT_DASH (Dot-dash line) |
| strokeColor | `string` | ✓ | pattern: ^$\|^#[0-9A-Fa-f]{6}$\|^rgb\(\d{1,3},\d{1,3},\d{1,3}\)$\|^cmyk\(\d{1,3},\d{1,3},\d{1,3},\d{1,3}\)$ | Stroke color |
| fillColor | `string` | ✓ | pattern: ^$\|^#[0-9A-Fa-f]{6}$\|^rgb\(\d{1,3},\d{1,3},\d{1,3}\)$\|^cmyk\(\d{1,3},\d{1,3},\d{1,3},\d{1,3}\)$\|^data:\|^blob: | Fill: 1. no-fill mode: "" 2. color mode: #FF00FF 3. embedded image mode: data,base64,xxxxaaa134234 4. external image reference mode: blob:hashid |
| opacity | `number` | ✓ | min: 0, max: 1 | Opacity: 0 - 1 |
| autoClose | `boolean` | ✓ | - | Whether to automatically close the start and end endpoints |
| ploys | [TPanelComplexPolygon](../REFERENCE/t-panel-complex-polygon.md) | ✓ | - | Complex polygon path: each element of the outer array is a sub-path (a single one is [TPanelSinglePolygon](../REFERENCE/t-panel-single-polygon.md), the whole is [TPanelComplexPolygon](../REFERENCE/t-panel-complex-polygon.md)); **the first ring is the outer contour and subsequent rings are inner holes**. |
| displayFill | `boolean` | ✓ | - | Whether to display the fill: **required**, always written on save (what is written is the **primitive's own value**; the user can toggle it in the properties panel — the writer does not assign a constant) |
| displayStroke | `boolean` | ✓ | - | Whether to display the stroke: **required**, always written on save (same as displayFill: the value follows the primitive and the user can toggle it) |
| matrix | `number[] \| null` | ✓ | - | Transform matrix: a 6-element affine `[a, b, c, d, e, f]`, in the **Y-axis mirrored space** (when written it is conjugated by Y mirror: `MIRROR_Y · matrix · MIRROR_Y`); `[1, 0, 0, 0, 1, 0]` is the identity matrix. ⚠️ **POLY has no `x` / `y` field, so the primitive's position can only be carried by this matrix**: the position is the matrix's **translation components (5th / 6th element)**; to write pure translation use `[1, 0, x, 0, 1, y]` (note it will be Y-mirror conjugated as described above). Rotation / scaling likewise live in the matrix; `rotation` is the **control-point angle**, not the primitive's position. `null` means no transform (identity matrix). |
| transScope | [EPanelTransScope](../REFERENCE/e-panel-trans-scope.md) |  | - | Allowed values: PRINT (Print), COVER (Cover), PRINT&COVER (Print + cover) |
| transPrint | `number \| null` |  | - | Custom print-layer opacity (optional): 0.3 by default when selected by the control scope, 0 when not selected; range 0~1. `null` means unset (the default applies) |
| transWhite | `number \| null` |  | - | Custom cover-layer opacity (optional): 0.3 by default when selected by the control scope, 0 when not selected; range 0~1. `null` means unset (the default applies) |

## JSON Schema

→ [View JSON Schema](../../schemas/t-panel-poly.json)

## Validation Rules

| Rule | Level | Description |
|------|------|------|
| required | ERROR | `groupId`: required field |
| required | ERROR | `layer`: required field |
| required | ERROR | `locked`: required field |
| required | ERROR | `zIndex`: required field |
| required | ERROR | `valid`: required field |
| required | ERROR | `visible`: required field |
| required | ERROR | `cover`: required field |
| required | ERROR | `name`: required field |
| required | ERROR | `rotation`: required field |
| required | ERROR | `strokeWidth`: required field |
| required | ERROR | `strokeStyle`: required field |
| required | ERROR | `strokeColor`: required field |
| required | ERROR | `fillColor`: required field |
| required | ERROR | `opacity`: required field |
| required | ERROR | `autoClose`: required field |
| required | ERROR | `ploys`: required field |
| required | ERROR | `displayFill`: required field |
| required | ERROR | `displayStroke`: required field |
| required | ERROR | `matrix`: required field |
| minimum | ERROR | `layer`: minimum: -1 |
| minimum | ERROR | `rotation`: minimum: 0 |
| maximum | ERROR | `rotation`: maximum: 360 |
| minimum | ERROR | `strokeWidth`: minimum: 0 |
| enum | ERROR | `strokeStyle`: allowed values: SOLID, SHORT_DASH, DOT, DOT_DASH, null |
| pattern | ERROR | `strokeColor`: pattern: ^$\|^#[0-9A-Fa-f]{6}$\|^rgb\(\d{1,3},\d{1,3},\d{1,3}\)$\|^cmyk\(\d{1,3},\d{1,3},\d{1,3},\d{1,3}\)$ |
| pattern | ERROR | `fillColor`: pattern: ^$\|^#[0-9A-Fa-f]{6}$\|^rgb\(\d{1,3},\d{1,3},\d{1,3}\)$\|^cmyk\(\d{1,3},\d{1,3},\d{1,3},\d{1,3}\)$\|^data:\|^blob: |
| minimum | ERROR | `opacity`: minimum: 0 |
| maximum | ERROR | `opacity`: maximum: 1 |
| enum | ERROR | `transScope`: allowed values: PRINT, COVER, PRINT&COVER |

## Related Primitives

_No related primitives_

## Examples

→ [View example](../../examples/PANEL_LIB/t-panel-poly.md)

