# TPanelComplexPolygon

> Back to [REFERENCE Type Index](../../documents/REFERENCE.md)

## Definition

Panel complex polygon

⚠️ **This type is not a primitive and occupies no data line**: it is the type of the fields
`TPanelPoly.ploys` and `TPanelString.path`; no standalone record exists on disk.

**Definition**: an array of several **single polygons** ([TPanelSinglePolygon](./t-panel-single-polygon.md)).
Together with a fill rule it combines multiple rings into one region, expressing **boolean
operations** such as `and` / `not`; the most common is **a polygon with holes**.

## Fill rule
The format has **no such field**; the whole pro-panel repo has no `fill-rule`-related code,
i.e. it **uses the SVG / Canvas default `nonzero`** (its boolean-operation module separately
passes `NONZERO`). (⚠️ The 2.0 doc's spelling `nonezero` is a typo.)

## Same structure, read differently by primitives
- **`TPanelPoly.ploys`**: the rings **together form one shape by the fill rule** — the
implementation has **no special case of "first ring = outer contour"**; holes are decided by
**winding direction**, independent of "which ring";
- **`TPanelString.path`**: each element is **one outline ring of a glyph outline**; a character
with inner holes itself occupies several elements, **not split per glyph**.

Each field's own comment also notes that field's specific semantics; go by the field's own note.

## JSON Schema

→ [View JSON Schema](../../schemas/t-panel-complex-polygon.json)

## Related Primitives

_No related primitives_

## Examples

→ [View example](../../examples/REFERENCE/t-panel-complex-polygon.md)

