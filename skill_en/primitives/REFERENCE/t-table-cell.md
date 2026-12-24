# TTableCell

> Back to [REFERENCE Type Index](../../documents/REFERENCE.md)

## Definition

Table cell

Note: this is an **embedded structure**, not an independent primitive in the data stream (the table atom type TABLE is described by [TSchTable](../SCH_PAGE/table.md)),
so no primitiveType tag is declared here.

## Fields

| Field | Type | Required | Constraints | Description |
|------|------|------|------|------|
| id | `string` | ✓ | - | Unique id. **Recommended form: see [TElementId](./t-element-id.md)** (16 random lowercase hex characters; not hard-validated) |
| value | `string` | ✓ | - | Content |
| rowIndex | `number` | ✓ | min: 0 | Row |
| columnIndex | `number` | ✓ | min: 0 | Column |
| rowSpan | `number` | ✓ | min: 1 | Row span: how many rows this cell occupies vertically (its height = the sum of the heights of consecutive rowSpan rows) |
| colSpan | `number` | ✓ | min: 1 | Column span: how many columns this cell occupies horizontally (its width = the sum of the widths of consecutive colSpan columns) |
| topStyle | `TLineStyle` | ✓ | - | Border line style (top) |
| rightStyle | `TLineStyle` | ✓ | - | Border line style (right) |
| bottomStyle | `TLineStyle` | ✓ | - | Border line style (bottom) |
| leftStyle | `TLineStyle` | ✓ | - | Border line style (left) |
| fontStyle | `TTableFontStyle` | ✓ | - | Font style |
| lineHeight | `number \| null` | ✓ | min: 0 | Line-height multiplier: a multiple relative to the font size (default 1.2); actual line height = lineHeight x fontSize; null means theme default (**the writer produces `null` when unset**; always test for null with `== null`) ⚠️ **It is not a length and has no unit** — do not multiply it by conventions like "0.01 inch". |
| zIndex | `number \| null` | ✓ | - | Cell independent layer order: controls the stacking order of cells within the same table. `null` means unset |

## JSON Schema

→ [View JSON Schema](../../schemas/t-table-cell.json)

## Validation Rules

| Rule | Level | Description |
|------|------|------|
| required | ERROR | `id`: required field |
| required | ERROR | `value`: required field |
| required | ERROR | `rowIndex`: required field |
| required | ERROR | `columnIndex`: required field |
| required | ERROR | `rowSpan`: required field |
| required | ERROR | `colSpan`: required field |
| required | ERROR | `topStyle`: required field |
| required | ERROR | `rightStyle`: required field |
| required | ERROR | `bottomStyle`: required field |
| required | ERROR | `leftStyle`: required field |
| required | ERROR | `fontStyle`: required field |
| required | ERROR | `lineHeight`: required field |
| required | ERROR | `zIndex`: required field |
| minimum | ERROR | `rowIndex`: minimum: 0 |
| minimum | ERROR | `columnIndex`: minimum: 0 |
| minimum | ERROR | `rowSpan`: minimum: 1 |
| minimum | ERROR | `colSpan`: minimum: 1 |
| minimum | ERROR | `lineHeight`: minimum: 0 |

## Related Primitives

_No related primitives_

## Examples

→ [View example](../../examples/REFERENCE/t-table-cell.md)

