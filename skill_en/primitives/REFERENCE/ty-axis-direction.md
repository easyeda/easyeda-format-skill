# TYAxisDirection

> Back to [REFERENCE Type Index](../../documents/REFERENCE.md)

## Definition

Y-axis direction flag in atom data (**used only by the eprj3 local file format**).
---
## ⚠️ First, be clear: this is a flag between **two coordinate systems**
| Value | Which coordinate system | Direction of increasing y | Used by |
| ---- | ---- | ---- | ---- |
| `down` | **Screen coordinate system** (graphics convention) | **Downward** — origin at top-left, larger y is closer to the bottom of the screen | Editor internals and cloud. **Cloud format always uses it**, and it is the default semantics of this field |
| `up` | **Cartesian coordinate system** (math convention) | **Upward** — larger y is higher | **Only** eprj3 local folder projects: plugins, JS API `eda.*`, and the library source system all interpret coordinates with Y up |
It marks **which coordinate system these coordinate numbers use**, **not** the orientation of the primitive on screen,
and is also unrelated to `rotation` / `isMirror`.
For the same geometric shape, the **numbers under the two coordinate systems are negatives of each other** (only y is flipped, x is unchanged):
so "writing an eprj3 local file" = negate the y of screen coordinates into Cartesian coordinates and then tag `up`;
"reading back" = negate again to screen coordinates and strip this field — **flipping twice always returns to the original**.
## Values
- `up` — **Cartesian coordinate system (Y up)**. The coordinates of this row have been written with Y up, i.e. **already flipped**.
Always write it when writing eprj3 local files.
- `down` — **Screen coordinate system (Y down)**, i.e. the normal semantics of editor internals and the cloud.
⚠️ **A missing field is equivalent to `down`** (cloud format / cloud / cache / real-time sync / old local files before this change
do not carry this field). So "reading `down`" and "the field does not exist at all" are **the same thing**;
do not use "whether the field exists" to distinguish these two cases.
Adding/removing this field and the coordinate flip are handled by the flip table on the implementation side (`addUpAndFlipY` / `stripUpAndFlipY`);
**the business layer should not be aware of it** (it is stripped when reading from disk).
The implementation only recognizes the literal `up`: any other value (or rows already stripped) is treated as cloud format with no flip and no deletion.
---
## Which fields are flipped (**write/read according to this table when generating data**)
Background: an eprj3 folder project is the only externally readable carrier (plugins, JS API, and the library source system all interpret
coordinates with **Y up**), while editor internals and the cloud always use **Y down**. When writing a local file, negate y and
tag this field; when reading back, negate again and strip this field.
**Only the schematic family participates** (`SCH` / `SCH_PAGE` / `SIM_SCH` / `SIMULATION` / `SYMBOL`).
`FOOTPRINT` / `DEVICE` / `BLOB` / `PCB` segments are **passed through verbatim** — PCB y semantics have been
consistent with 3.0 since 2.0, never negated, and are outside this conversion.
| Primitive | Flipped fields |
| ---- | ---- |
| `ATTR` / `TEXT` / `PIN` / `COMPONENT` | `y` |
| `CANVAS` | `originY` |
| `LINE` | `startY`, `endY` |
| `ARC` | `startY`, `referY`, `endY` |
| `OBJ` / `TABLE` | `startY` |
| `CIRCLE` / `ELLIPSE` | `centerY`, plus the **embedded `text.y`** |
| `RECT` / `MASK_REGION` | `dotY1`, `dotY2` (`RECT` additionally has embedded `text.y`) |
| `POLY` | the `y` of **each element** in the `points` array |
| `BEZIER` | the **odd indices** of the `controls` array (i.e. the y component of each point) |
| `BUSENTRY` | `pointY` |
| `BUS` | the `pointY` of **each access point** in `busEntry` |
**The following are never flipped**:
- **Primitives with no coordinates at all**: `META` / `GROUP` / `WIRE` / `PART` / `NG_SETTING` /
`ELE_PLACEHOLDER` — such rows are **passed through verbatim** (not even JSON-parsed, so they do not carry this field).
⚠️ Note `WIRE` is not flipped, but its member `LINE` is; `PART` is not flipped, and the extra
`BBOX` it has on real machines is likewise passed through untouched.
- **Non-coordinate fields**: `rotation`, `isMirror`, `zIndex`, and **all magnitude fields**
(`height` / `radius` / `radiusX` / `radiusY` / `length` / `expandHeight` /
`rowSizes` / `colSizes` / `lineHeight`). They are not coordinates; leaving them untouched on both sides is required to guarantee
"flipping twice returns to the original".
⚠️ The discriminator is the **(document type, primitive type) double key**, not just the primitive name: `POLY` in the schematic domain is
`points` (point array) but in the footprint domain is `path` (path string), **same name but different meaning**; dispatching by primitive name alone would also flip
the footprint polygon without error.

## Values

| Value | Type | Description |
|------|------|------|
| `up` | string |  |
| `down` | string |  |

## JSON Schema

→ [View JSON Schema](../../schemas/ty-axis-direction.json)

## Related Primitives

_No related primitives_

## Examples

→ [View example](../../examples/REFERENCE/ty-axis-direction.md)

