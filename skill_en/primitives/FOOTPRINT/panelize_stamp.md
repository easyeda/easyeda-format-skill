# TPanelizeStamp

> Back to [FOOTPRINT Primitive Index](../../documents/FOOTPRINT.md)

## Definition

Stamp-hole parameters

One way to **connect board to board / board to rail** during panelization: punch a **row of small holes** along the board edge (the boards snap apart along the holes).
A row consists of `stampHoleGroupQuantity` groups, each with several holes; where each group lands on the edge is given by
`center_percent`; when stamp holes are disabled, V-CUT is used instead (see the `on` field).

⚠️ In 3.0 it is **not an independent data row**: it appears only as the **embedded** carrier of the `horizontalStamp` /
`verticalStamp` fields of [TPanelize](./panelize.md) (one horizontal, one vertical),
**and the direction is expressed by its field position within [TPanelize](./panelize.md)**.

Its `id` (if it appears on disk on its own) is described in [TElementId](../REFERENCE/t-element-id.md) (normal form is random 16-char hex).

## Fields

| Field | Type | Required | Constraints | Description |
|------|------|------|------|------|
| on | `boolean` | ✓ | - | Whether enabled (when disabled, V-CUT is used) |
| stampHoleGroupQuantity | `number` | ✓ | - | Number of stamp-hole groups |
| stampHoleDiameter | `number` | ✓ | - | Stamp-hole diameter (mil) |
| stampHoleQuantityPerGroup | `number` | ✓ | - | Stamp holes per group |
| stampHoleSpacing | `number` | ✓ | - | Stamp-hole spacing (mil) |
| center_percent | `number[] \| null` |  | - | Distance from each stamp-hole group to the left side of the board — **a ratio value (a decimal 0~1, not a percentage)**; actual coordinate = board outline left edge + ratio × board outline width; array elements correspond to each group. Example: `[0.3333, 0.6667]` means the two groups are at 1/3 and 2/3 of the board width respectively. When omitted, they are evenly distributed by group order: the i-th group takes `(i+1)/(group count+1)`. `null` means unset and the same distribution rule applies. |

## JSON Schema

→ [View JSON Schema](../../schemas/t-panelize-stamp.json)

## Validation Rules

| Rule | Level | Description |
|------|------|------|
| required | ERROR | `on`: required field |
| required | ERROR | `stampHoleGroupQuantity`: required field |
| required | ERROR | `stampHoleDiameter`: required field |
| required | ERROR | `stampHoleQuantityPerGroup`: required field |
| required | ERROR | `stampHoleSpacing`: required field |

## Related Primitives

_No related primitives_

## Examples

→ [View example](../../examples/FOOTPRINT/t-panelize-stamp.md)

