# TPcbSinglePolygon

> Back to [REFERENCE Type Index](../../documents/REFERENCE.md)

## Definition

PCB single polygon

⚠️ **This type is not a primitive and occupies no data line** — it is the **type of the path
field** of primitives such as `BOARD` / `POLY` / `FILL` / `REGION` / `POUR` / `IMAGE` / `TEARDROP`.
There is no "[TPcbSinglePolygon](./t-pcb-single-polygon.md) record" on disk; when you read `path`, interpret it by the
structure below.

**Definition**: a region described by **one closed, continuous line**.
If start and end do not coincide, both reader and writer **auto-close** it.

[Design motivation]SVG's `path` is a good abstraction for polygons, but PCB does not need
capabilities like relative coordinates, and the conditions allowed designing a form that is
**easier to parse**, so this expression was modeled on the SVG path.
Within this system, `POLY` / `REGION` / `POUR` **can be converted to one another** (keeping the
"one continuous line while drawing" concept in `POLY` is exactly for that).

[Line format]A flat array. **The first two numbers are the start coordinates**, followed by a
repeating sequence of "instruction name + that instruction's arguments":
- `L` straight line: `x y L x y x y ...`, points connected in order by straight lines
- `ARC` arc: `startX startY ARC angle endX endY` (angle is positive counterclockwise, negative clockwise)
- `CARC` center arc: `startX startY CARC angle endX endY`
- `C` cubic bezier: `x1 y1 C x2 y2 x3 y3 x4 y4 ...`, each group of four is one curve

⚠️ **`C` has narrower support than the other three**: the outline decoder (the
`parseShapeModel` → instruction loop used by each `*Decode`) **recognizes only `L` / `ARC` /
`CARC`** and throws on `C`; only paths going through `ParsePath` (such as pads) can decode `C`.
Before writing `C`, confirm the target primitive's parse path supports it.

It can also be written wholly as one of the following two **standalone forms mutually exclusive
with the instruction sequence above**:
- `["R", x, y, width, height, rot, cornerRadius]` rectangle (x/y is the top-left corner)
— **7 elements**, the last is the **corner radius** (**not** the `isCCW` / `round` in the 2.0 doc).
Encoded as `['R', x*10, y*10, w*10, h*10, rot°, radius*10]`; decoded as `cornerRadius = info[6] / 10`.
- `["CIRCLE", cx, cy, r]` full circle (**no** trailing `isCCW` parameter as in the 2.0 doc)

⚠️ **Primitives differ in support for these two standalone forms**; go by each field's own note
(e.g. teardrops and polygon pads do not support `["R", …]`).

Coordinates and lengths use the PCB-domain unit: **1 mil** (see `TPcbBase`).

## JSON Schema

→ [View JSON Schema](../../schemas/t-pcb-single-polygon.json)

## Related Primitives

_No related primitives_

## Examples

→ [View example](../../examples/REFERENCE/t-pcb-single-polygon.md)

