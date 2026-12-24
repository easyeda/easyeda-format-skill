# TPanelDimension

> Back to [PANEL_LIB Primitive Index](../../documents/PANEL_LIB.md)

## Definition

Panel dimension toolset.

The **dimension / constraint primitive** in the panel family (PANEL / PANEL_LIB), one per line (`type:"DIMENSION"`):
measures and displays on the canvas the length, angle or radius between two points or two primitives.
Which kind it is is decided by `dimensionType`; the geometry is expressed by the flat control-point array `controlDot` (the point count varies by type),
and the annotated objects are recorded in `relationIds` — the constraint kinds rely on this relation to bind the primitives at both ends together.

⚠️ This type **has no group field** (`groupId` is omitted); the dimension tool does not participate in grouping.
⚠️ When an annotated primitive is deleted, only `LENGTH-CONSTRAINT` / `LENGTH-MEASUREMENT` are deleted along with it;
`RADIUS-MEASUREMENT` is not in the cascade scan, so deleting an ellipse **leaves a dangling radius dimension**.

The row shell's `id` is the panel form of [TElementId](../REFERENCE/t-element-id.md) (`e` + 16 lowercase hex digits, 17 characters in total);
the relation identifiers stored in `relationIds` belong to the same family.

## Fields

| Field | Type | Required | Constraints | Description |
|------|------|------|------|------|
| layer | number \| [EPanelLayer](../REFERENCE/e-panel-layer.md) | ✓ | min: -1 | Layer: **see [EPanelLayer](../REFERENCE/e-panel-layer.md) for the layer each number denotes** (`1` print layer, `3` board-outline layer, `99` fits all …). Auxiliary lines always land on the "auxiliary drawing layer"; `99` is a **virtual layer**, and anything belonging to it is always exported. |
| locked | `boolean` | ✓ | - | Whether locked: once locked, it **cannot be dragged, deleted, resized with mouse/keyboard, or reshaped**, and hitting it pops a lock warning. ⚠️ **Known exception**: the `Ctrl` + drag anchor-point reshape path has no lock check (it can only be triggered after enabling the "locked primitives are also selectable" filter option). |
| zIndex | `number \| null` | ✓ | default: null | Stacking order: larger is higher. When duplicate values are detected, all are renumbered by primitive order (index+1); without duplicates they are kept as-is. **The default is `null`** (not 0); readers treat `null` as 0. ⚠️ `null` conflicts with "minimum 0", so this field **has no lower bound** and only keeps the default tag. |
| valid | `boolean` | ✓ | - | Whether enabled |
| visible | `boolean` | ✓ | - | Whether visible |
| cover | `number \| null` | ✓ | - | Whether the cover layer is applied: a 0/1 boolean switch (Cover in the properties panel), unrelated to opacity. For opacity see transScope/transPrint/transWhite; for cover color see [TPanelCanvas](./canvas.md)'s `coverColor`. `null` means unset and the default cover setting applies. |
| name | `string` | ✓ | - | Name |
| dimensionType | `string` | ✓ | enum: LENGTH-CONSTRAINT, LENGTH-MEASUREMENT, ANGLE-CONSTRAINT, ANGLE-MEASUREMENT, RADIUS-MEASUREMENT, ANGLE, LENGTH | Dimension type: LENGTH-CONSTRAINT length constraint, LENGTH-MEASUREMENT length measurement, ANGLE-CONSTRAINT angle constraint, ANGLE-MEASUREMENT angle measurement, RADIUS-MEASUREMENT radius measurement, ANGLE free-standing angle, LENGTH free-standing length Note: the editor currently implements only LENGTH-CONSTRAINT / LENGTH-MEASUREMENT / RADIUS-MEASUREMENT / ANGLE / LENGTH; ANGLE-CONSTRAINT and ANGLE-MEASUREMENT have no consuming code yet. |
| unit | `string` | ✓ | - | Unit (reserved, currently unused): always written as an empty string and not read on parse. The canvas display unit is a separate configuration and unrelated to this field. |
| strokeWidth | `number` | ✓ | min: 0 | Stroke width (reserved, currently unused): always written as 0 and not read on parse Unit: **0.01 inch** |
| accuracy | `number` | ✓ | - | Accuracy (reserved, currently unused): always written as 0 and not read on parse |
| controlDot | `number[]` | ✓ | - | Control points X1 Y1 X2 Y2 X3 Y3 ... as a flat array; the point count varies by dimension type: LENGTH-CONSTRAINT / LENGTH-MEASUREMENT / ANGLE / LENGTH each have 4 points, RADIUS-MEASUREMENT has 3 points |
| relationIds | `string[]` | ✓ | - | List of related primitive ids; **the cardinality varies by dimension type**: LENGTH-CONSTRAINT / LENGTH-MEASUREMENT is `[start primitive id, end primitive id]` (2); RADIUS-MEASUREMENT is `[ellipse id]` (1); ANGLE (free-standing angle) / LENGTH (free-standing length) is `[]`. |
| rotation | `number` | ✓ | min: 0, max: 360 | Rotation angle (in degrees, ⚠️ **clockwise is positive**) ⚠️ The panel has **two opposite directions**: this field and `TAuxLine.rotation` are **clockwise**, while the `rotation` of `POLY` / `STRING` is **counter-clockwise**. Do not read them by the same convention. |

## JSON Schema

→ [View JSON Schema](../../schemas/t-panel-dimension.json)

## Validation Rules

| Rule | Level | Description |
|------|------|------|
| required | ERROR | `layer`: required field |
| required | ERROR | `locked`: required field |
| required | ERROR | `zIndex`: required field |
| required | ERROR | `valid`: required field |
| required | ERROR | `visible`: required field |
| required | ERROR | `cover`: required field |
| required | ERROR | `name`: required field |
| required | ERROR | `dimensionType`: required field |
| required | ERROR | `unit`: required field |
| required | ERROR | `strokeWidth`: required field |
| required | ERROR | `accuracy`: required field |
| required | ERROR | `controlDot`: required field |
| required | ERROR | `relationIds`: required field |
| required | ERROR | `rotation`: required field |
| minimum | ERROR | `layer`: minimum: -1 |
| enum | ERROR | `dimensionType`: allowed values: LENGTH-CONSTRAINT, LENGTH-MEASUREMENT, ANGLE-CONSTRAINT, ANGLE-MEASUREMENT, RADIUS-MEASUREMENT, ANGLE, LENGTH |
| minimum | ERROR | `strokeWidth`: minimum: 0 |
| minimum | ERROR | `rotation`: minimum: 0 |
| maximum | ERROR | `rotation`: maximum: 360 |

## Related Primitives

_No related primitives_

## Examples

→ [View example](../../examples/PANEL_LIB/t-panel-dimension.md)

