# TPanelString

> Back to [PANEL_LIB Primitive Index](../../documents/PANEL_LIB.md)

## Definition

Panel text.

The **text primitive** in the panel family (PANEL / PANEL_LIB), one per line (`type:"STRING"`).
The content is in `value`; font family / font size / bold-italic / underline / alignment are all in its own fields;
text color uses `strokeColor` (this type has no separate fill-color field).

⚠️ Like [TPanelPoly](./poly.md), it **has no `x` / `y`**; the position is only in the `matrix` translation components; `rotation` is the control-point angle.

`path` is a **cache of the glyph outlines**: the text is pre-expanded into paths so the parser can **render without loading fonts**.
Note it is a font outline, not a user-drawn shape, and the outline rings **are not split per glyph** (a character with inner holes itself occupies multiple elements).

The row shell's `id` follows the same convention as [TPanelPoly](./poly.md), also the panel form of [TElementId](../REFERENCE/t-element-id.md) (`e` + 16 lowercase hex digits, 17 characters in total).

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
| value | `string` | ✓ | - | Content |
| fontFamily | `string` | ✓ | - | Font name |
| fontSize | `number` | ✓ | min: 0 | Font size Unit: **0.01 inch** |
| fontWeight | `number` | ✓ | - | Font weight: a boolean expressed as a number (0 regular / 1 bold); parsed as truthy/falsy |
| italic | `boolean` |  | - | Whether italic |
| underline | `boolean` |  | - | Whether underlined |
| strikeout | `boolean` | ✓ | - | Whether strikethrough Note: currently unused — the 3.0 editor always writes false, and the parser does not merge this value into the text data even though it reads it |
| align | [EAlign](../REFERENCE/e-align.md) | ✓ | - | Allowed values: LEFT_BOTTOM (Left bottom), CENTER_BOTTOM (Center bottom), RIGHT_BOTTOM (Right bottom), LEFT_MIDDLE (Left middle), CENTER_MIDDLE (Center middle), RIGHT_MIDDLE (Right middle), LEFT_TOP (Left top), CENTER_TOP (Center top), RIGHT_TOP (Right top) |
| strokeColor | `string` | ✓ | pattern: ^$\|^#[0-9A-Fa-f]{6}$\|^rgb\(\d{1,3},\d{1,3},\d{1,3}\)$\|^cmyk\(\d{1,3},\d{1,3},\d{1,3},\d{1,3}\)$ | Color |
| opacity | `number` | ✓ | min: 0, max: 1 | Opacity: 0 - 1 |
| matrix | `number[] \| null` | ✓ | - | Transform matrix: same convention as [TPanelPoly](./poly.md)'s `matrix` ⚠️ **STRING likewise has no `x` / `y`, and the primitive's position is only in this matrix's translation components (5th / 6th element)** — to write pure translation use `[1, 0, x, 0, 1, y]` (it will be Y-mirror conjugated); rotation / scaling are also in the matrix. `null` means no transform (identity matrix). |
| strokes | `boolean` | ✓ | - | Whether to transform the stroke |
| path | [TPanelComplexPolygon](../REFERENCE/t-panel-complex-polygon.md) | ✓ | - | Glyph outline cache: pre-expands the text's glyph outlines into paths so the parser can render without loading fonts. Note this is a **cache of font outlines**, not a user-drawn shape; each element of the outer array is **one outline ring of the glyph outline** (a single one is [TPanelSinglePolygon](../REFERENCE/t-panel-single-polygon.md), the whole is [TPanelComplexPolygon](../REFERENCE/t-panel-complex-polygon.md)), and it is **not split per glyph** — a character with inner holes itself occupies multiple elements. |
| transScope | [EPanelTransScope](../REFERENCE/e-panel-trans-scope.md) |  | - | Allowed values: PRINT (Print), COVER (Cover), PRINT&COVER (Print + cover) |
| transPrint | `number \| null` |  | - | Custom print-layer opacity (optional): 0.3 by default when selected by the control scope, 0 when not selected; range 0~1. `null` means unset (the default applies) |
| transWhite | `number \| null` |  | - | Custom cover-layer opacity (optional): 0.3 by default when selected by the control scope, 0 when not selected; range 0~1. `null` means unset (the default applies) |

## JSON Schema

→ [View JSON Schema](../../schemas/t-panel-string.json)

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
| required | ERROR | `value`: required field |
| required | ERROR | `fontFamily`: required field |
| required | ERROR | `fontSize`: required field |
| required | ERROR | `fontWeight`: required field |
| required | ERROR | `strikeout`: required field |
| required | ERROR | `align`: required field |
| required | ERROR | `strokeColor`: required field |
| required | ERROR | `opacity`: required field |
| required | ERROR | `matrix`: required field |
| required | ERROR | `strokes`: required field |
| required | ERROR | `path`: required field |
| minimum | ERROR | `layer`: minimum: -1 |
| minimum | ERROR | `rotation`: minimum: 0 |
| maximum | ERROR | `rotation`: maximum: 360 |
| minimum | ERROR | `fontSize`: minimum: 0 |
| enum | ERROR | `align`: allowed values: LEFT_BOTTOM, CENTER_BOTTOM, RIGHT_BOTTOM, LEFT_MIDDLE, CENTER_MIDDLE, RIGHT_MIDDLE, LEFT_TOP, CENTER_TOP, RIGHT_TOP |
| pattern | ERROR | `strokeColor`: pattern: ^$\|^#[0-9A-Fa-f]{6}$\|^rgb\(\d{1,3},\d{1,3},\d{1,3}\)$\|^cmyk\(\d{1,3},\d{1,3},\d{1,3},\d{1,3}\)$ |
| minimum | ERROR | `opacity`: minimum: 0 |
| maximum | ERROR | `opacity`: maximum: 1 |
| enum | ERROR | `transScope`: allowed values: PRINT, COVER, PRINT&COVER |

## Related Primitives

_No related primitives_

## Examples

→ [View example](../../examples/PANEL_LIB/t-panel-string.md)

