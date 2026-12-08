# TPcbComplexPolygon

> Back to [REFERENCE Type Index](../../documents/REFERENCE.md)

## Definition

PCB complex polygon

⚠️ **This type is not a primitive and occupies no data line**: it is the **path field type for
shapes with holes / multiple rings** (`BOARD` / `FILL` / `REGION` / `POUR` / `IMAGE` / `SHELL`,
etc.); no standalone record exists on disk.

**Definition**: an array of several **single polygons** ([TPcbSinglePolygon](./t-pcb-single-polygon.md)).
Together with a **fill rule** it combines multiple rings into one region, expressing the result
of **boolean operations** such as `and` / `not`; the most common use is **a polygon with holes**
(board-outline cutouts, pour keep-out regions, etc.).

## Fill rule
The format has **no such field**, and the implementation is not single:
- when **doing boolean operations / merging polygons** it explicitly passes `NONZERO`
(`Simplify(NONZERO, …)`, `mergePolyline`);
- when **deciding "is a point inside this multi-ring shape"** it uses the **even-odd rule**
(`result = !result` across sub-rings).

The two rules agree under the canonical "outer contour clockwise + inner hole counterclockwise"
convention, so the difference is usually unobservable; but **do not treat it as "always
nonzero"**. (⚠️ The 2.0 doc's `nonezero` is a typo; the implemented enum name is `NONZERO`.)

## Same structure, read differently by primitives — two dimensions, one-to-one in the current implementation

**1. Meaning of multiple elements in the array** (annotated per field):
- **[outer contour + inner holes]**: the first sub-path is the outer contour, each following
sub-path is an inner hole
(`BOARD` / `PARTITION` / `REGION` / `POUR` / `SHELL` / `SHELLCUT` / `SHELL_ENTITY`);
- **[side by side]**: each sub-path is an **independent** polygon, **not** a nested relation
(`FILL` / `IMAGE` / `FPC_FILL` / `TPourFill.path`).

**2. Whether the reader consumes all sub-paths**: one-to-one with item 1 — the
[outer contour + inner holes] tier **takes only the first sub-path** (the decoder's `finish()`
does `path = path[0]`), the [side by side] tier **parses the whole thing**.

⚠️ Boundary: `path = path[0]` **happens only in `finish()` (initial load)**; the incremental
update's `load()` does not trim and walks all sub-paths. That is, **inner holes are currently not
rendered afterwards**; still write rings in full per convention when writing data, but do not
expect them to be used.

## Direction convention
Sub-paths are written by convention: **outer contour clockwise, inner holes counterclockwise**
(serving the fill rule above).

## JSON Schema

→ [View JSON Schema](../../schemas/t-pcb-complex-polygon.json)

## Related Primitives

_No related primitives_

## Examples

→ [View example](../../examples/REFERENCE/t-pcb-complex-polygon.md)

