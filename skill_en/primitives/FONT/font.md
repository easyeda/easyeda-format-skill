# TMFont

> Back to [FONT Primitive Index](../../documents/FONT.md)

## Definition

Font cache

[Outer data id construction] The id **must** be an **8-slot JSON array**, none may be missing:
`[text, fontFamily, fontSize, thickness, bold?1:0, italic?1:0, reverse?1:0, expansion]`
(see `getFontId`); among them, **the 4th slot `thickness` is written as 10 at generation**.
The id looks like `["CN1","FangSong",59.05512,10,0,0,0,0]` (8 slots in a row).
⚠️ Readers **must not depend on this slot always being 10**: other values exist in legacy / heterogeneous data
(the same real-device FONT document has `8`, e.g. `["+","default",3.937,8,0,0,0,0]`).

[On-disk form] The write side **writes only the three fields `width` / `height` / `path`**;
the other 8 are **font-key slots**, filled by reverse-parsing from the id on read
(`parseFontId(id)` + `Object.assign(itemObj, data)`).

[Length units are inconsistent; read field by field] This type's fields use **different units**:
- `width` / `height` — **mil** (internal value ×10 when written);
- `fontSize` — **internal unit / 0.01 inch convention** (1 unit = 10 mil = 0.254 mm).
**Relation to text elements**: `= 1/10 of that text element's format `fontSize` (STRING/ATTR/DIMENSION, mil)`.
The write side passes the internal render value (px) through to slot 3 as-is, while text elements multiply the internal value ×10 into the format when written,
so slot 3 = text element format fontSize ÷ 10 (both sides are self-consistent; reading back gives this value too, so do not convert again).
- `path` — **carried over as-is**, no conversion.

[Row data shell] Each record is one line, of the form `{"type":..., "id":..., "ticket":...}||{...}`:
the first half is the common shell (`type` takes the type value in the data stream, `ticket` is the logical clock), and the second half is the content describing this type;
the shell may also carry optional keys such as `client` / `firstTicket` / `pend` / `num` (**real-device FONT rows do carry `client`**);
readers should **just pass them through**. **The line terminator is `|` plus a newline (LF, not CRLF)**: `||` separates shell/payload,
and the trailing `|`+newline ends the record.

## Fields

| Field | Type | Required | Constraints | Description |
|------|------|------|------|------|
| text | `string` |  | - | Cached text content (**font-key slot 1** of 8): goes into the id when written; the on-disk payload does not contain this field, it is filled by reverse-parsing the id on read |
| fontFamily | `string` |  | - | Font name (**font-key slot 2** of 8), e.g. `"FangSong"`, `"default"` |
| fontSize | `number` |  | - | Font size (**font-key slot 3** of 8; **internal unit / 0.01 inch convention**, different from width/height) |
| thickness | `number` |  | - | Stroke thickness (**font-key slot 4** of 8): this slot is written as 10 at generation; ⚠️ **readers must not depend on this slot always being 10** — other values exist in legacy / heterogeneous data (real devices have `8`) |
| bold | `boolean` |  | - | Whether bold (**font-key slot 5** of 8; written as `bold?1:0`) |
| italic | `boolean` |  | - | Whether italic (**font-key slot 6** of 8; written as `italic?1:0`) |
| reverse | `boolean` |  | - | Whether reverse-expand (**font-key slot 7** of 8; written as `reverse?1:0`) |
| expansion | `number` |  | - | Reverse-expand size (**font-key slot 8** of 8): negative values allowed. ⚠️ **The convention differs from `width` / `height` of this type**: this slot uses **internal units** (1 unit = 10 mil = 0.01 inch); neither write nor read leg does ×10 / ÷10, the same convention as slot 3 `fontSize` — **do not read it as mil**. |
| width | `number` | ✓ | min: 0 | Glyph bounding-box width (**unit is mil** — internal value ×10 when written, a different convention from `path`) |
| height | `number` | ✓ | min: 0 | Glyph bounding-box height (**unit is mil**, same as width) |
| path | [TPcbComplexPolygon](../REFERENCE/t-pcb-complex-polygon.md) | ✓ | - | Glyph outline (**complex polygon** [TPcbComplexPolygon](../REFERENCE/t-pcb-complex-polygon.md), i.e. an array of several **single polygons** [TPcbSinglePolygon](../REFERENCE/t-pcb-single-polygon.md)): the outer array is all outline rings of the **entire text run**, **not split per character** — a character with an inner hole itself occupies multiple elements; the first ring is the outer contour and subsequent rings are inner holes. This field is a **font cache**: the parser can directly reconstruct the text outline from it without loading font files. ## Under what state the glyph is cached **For cross-device consistency**, what is stored here is the glyph's **raw outline in its own coordinate system**: **no translation / rotation / mirror / scaling, and no alignment offset** (alignment is applied via the font-size origin in the element matrix, while position / rotation / mirror are stored separately on the text element itself), so it is **not refreshed with translation / rotation / mirror (including moving top-level down)**. This is guaranteed by this type's **id structure**: none of the 8 font-key slots carries any transform component (see the id construction above). ⚠️ **But the font size is not normalized**: `fontSize` is exactly the id's 3rd slot, and the path is the **actual size** (internal units) at that font size; the same text at different font sizes each has its own cache. (The 2.0 panel's `FONT_CACHE` record **has no font-size slot**, which is why that side needs to "fix at font size 1"; do not understand this type by that convention.) ⚠️ **`width` / `height` are not computed from the path**: they are the glyph bounding box written to disk along with the payload (mil). So **do not assume the path coordinates fall within `[0, width] × [0, height]`**. Only when the payload lacks width/height is it patched with the **polyline's real bbox** as a fallback (not by a 0..width formula). |

## JSON Schema

→ [View JSON Schema](../../schemas/tm-font.json)

## Validation Rules

| Rule | Level | Description |
|------|------|------|
| required | ERROR | `width`: required field |
| required | ERROR | `height`: required field |
| required | ERROR | `path`: required field |
| minimum | ERROR | `width`: minimum: 0 |
| minimum | ERROR | `height`: minimum: 0 |

## Related Primitives

_No related primitives_

## Examples

→ [View example](../../examples/FONT/tm-font.md)

