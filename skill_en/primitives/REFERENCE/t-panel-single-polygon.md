# TPanelSinglePolygon

> Back to [REFERENCE Type Index](../../documents/REFERENCE.md)

## Definition

Panel single polygon

⚠️ **This type is not a primitive and occupies no data line** — it is the type of the **inner
elements** of the fields `TPanelPoly.ploys` and `TPanelString.path`.

**Definition**: a region described by **one closed, continuous line**. A non-coinciding start
and end is **auto-closed**.

[Design motivation]Same idea as the PCB side: modeled on SVG's `path` but without capabilities
like relative coordinates, replaced with a form that is **easier to parse**.

[Line format]**The first element is the shape marker**, deciding how this line is interpreted;
the parser also dispatches by the first element only when "the outer length is 1":
- `'M'` — instruction form with an explicit start point:
`["M", x1, -y1, "A"|"CA", rx, ry, angle, large, sweep, x2, -y2]`
(the 4th token being `'A'` means a **two-point arc**, `'CA'` means a **center arc**)
- `'R'` — rectangle: `["R", x, y, width, height, rx, ry, rot, isCCW]`, **9 elements**.
⚠️ **In 3.0 only `rx` / `ry` are meaningful**: the writer **always writes**
`['R', 0, 0, 1, 1, rx, ry, 0, 0]`, and the reader only takes rx/ry — the other slots
(x/y/width/height/rot/isCCW) are positional leftovers from 2.0; **the primitive's position,
size and rotation all live in `matrix`**, do not reconstruct geometry from these slots.
- `'ELLIPSE'` — ellipse: `["ELLIPSE", cx, cy, rx, ry, rot, isCCW]`.
Same as `'R'`: in 3.0 the writer **always writes** `['ELLIPSE', 0, 0, 1, 1, 0, 0]`, the
reader reads none of the poly's slots, and the geometry is likewise carried by `matrix`. Both
forms are **mutually exclusive** with the other modes.
- **Neither `'R'` nor `'ELLIPSE'` / `'M'`** — then **the first element is itself a coordinate**,
i.e. **the leading "M" has been omitted**: the first two numbers are the start coordinates,
followed by a repeating sequence of "instruction name + that instruction's arguments", the
argument count decided by the instruction. Example:
`[237.402, 1864.961, "A", 227.46, 227.46, 0, 1, 1, 529.921, 1527.953]`
is equivalent to `M 237.402 1864.961 A 227.46 227.46 0 1 1 529.921 1527.953`.

**The writer emits absolute-coordinate instructions only** (`M` / `L` / `A` / `CA` / `C` / `Q` / `Z`);
⚠️ this is a **writing convention**, not a parser limitation — the generic path parser also
recognizes relative instructions. Among them `'A'`'s 7 arguments in SVG order are
`rx ry rot large sweep endX endY` (the 5th argument is called `sweep` in code, i.e. SVG's
sweep-flag); `'CA'` (center arc) **is recognized only at the 4th token position of this form**.

Coordinates and lengths use the panel-domain unit: **0.01 inch** (see `TPanelBase`).

## JSON Schema

→ [View JSON Schema](../../schemas/t-panel-single-polygon.json)

## Related Primitives

_No related primitives_

## Examples

→ [View example](../../examples/REFERENCE/t-panel-single-polygon.md)

