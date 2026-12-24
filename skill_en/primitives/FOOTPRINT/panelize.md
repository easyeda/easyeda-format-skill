# TPanelize

> Back to [FOOTPRINT Primitive Index](../../documents/FOOTPRINT.md)

## Definition

Panelization

**Only one per document** (`type:"PANELIZE"`), describing how this board is **panelized**: replicate the single board in a
`row` × `column` array into one producible large board, and give the row/column spacing, whether to panelize outlines only,
and the connection method between sub-boards.

Connection and rail parameters are split into several sub-structures: stamp holes in [TPanelizeStamp](./panelize_stamp.md) (one horizontal / one vertical),
and the surrounding process rails in [TPanelizeSide](./panelize_side.md) (one horizontal / one vertical); it also records the mirror board,
the even-row / even-column flip and rotation angles, the distance of Mark points and locating holes from the board edge, etc.

⚠️ **This record is still persisted when panelization is disabled** (`on` false still carries a full payload) —
it is a **settings snapshot**, not a switch for "whether there is panelization"; to check whether it is enabled, look at `on`.

The id is the **fixed singleton name** `"PANELIZE"` (for **fixed singleton ids** see [TSingletonElementId](../REFERENCE/t-singleton-element-id.md)).

## Fields

| Field | Type | Required | Constraints | Description |
|------|------|------|------|------|
| on | `boolean` | ✓ | - | Whether enabled |
| row | `number` | ✓ | - | Row count |
| column | `number` | ✓ | - | Column count |
| rowSpacing | `number` | ✓ | - | Row spacing (mil) |
| columnSpacing | `number` | ✓ | - | Column spacing (mil) |
| onlyOutline | `boolean` | ✓ | - | Whether to panelize outlines only |
| horizontalStamp | [TPanelizeStamp](./panelize_stamp.md) | ✓ | - | Stamp-hole parameters - horizontal |
| verticalStamp | [TPanelizeStamp](./panelize_stamp.md) | ✓ | - | Stamp-hole parameters - vertical |
| horizontalSize | [TPanelizeSide](./panelize_side.md) | ✓ | - | Process rail parameters - horizontal (this field type is [TPanelizeSide](./panelize_side.md); direction is expressed by this field position — the reader injects `direction: 0`, but **real samples have no such key**; do not rely on it when reading) |
| verticalSize | [TPanelizeSide](./panelize_side.md) | ✓ | - | Process rail parameters - vertical (this field type is [TPanelizeSide](./panelize_side.md); direction is expressed by this field position — the reader injects `direction: 1`, but **real samples have no such key**; do not rely on it when reading) |
| mirrorBoard | `boolean \| undefined` |  | - | Mirror board |
| mirrorEvenRow | `boolean \| undefined` |  | - | Flip even rows |
| mirrorEvenCol | `boolean \| undefined` |  | - | Flip even columns |
| evenRowRotation | `number \| undefined` |  | - | Rotation angle of even rows (degrees, **counter-clockwise positive**) |
| evenColRotation | `number \| undefined` |  | - | Rotation angle of even columns (degrees, **counter-clockwise positive**) |
| showVCutIndicator | `boolean \| undefined` |  | - | V-cut indicator |
| vCutLayer | `number \| undefined` |  | - | Layer |
| markPosition | `Array<Array<number>> \| null` |  | - | Mark point positions: **at most 4** (stored in the order top-left, top-right, bottom-left, bottom-right). Each element is **4 numbers**, giving the four distances from that mark point center to the outermost bbox: **`[to top, to right, to bottom, to left]`**. `null` means unset. |
| positionHolePosition | `Array<Array<number>> \| null` |  | - | Locating-hole positions: same structure as `markPosition` (at most 4; each 4 numbers = `[to top, to right, to bottom, to left]` four distances), only carrying locating holes instead of mark points. `null` means unset. |
| panelizeVersion | [EPanelizeVersion](../REFERENCE/e-panelize-version.md) |  | - | Allowed values: 1.0 (Panelization version 1.0), 1.1 (Panelization version 1.1; Panelization version 1.1 (current default, same value as pro2; both members are intentional aliases)) |

## JSON Schema

→ [View JSON Schema](../../schemas/t-panelize.json)

## Validation Rules

| Rule | Level | Description |
|------|------|------|
| required | ERROR | `on`: required field |
| required | ERROR | `row`: required field |
| required | ERROR | `column`: required field |
| required | ERROR | `rowSpacing`: required field |
| required | ERROR | `columnSpacing`: required field |
| required | ERROR | `onlyOutline`: required field |
| required | ERROR | `horizontalStamp`: required field |
| required | ERROR | `verticalStamp`: required field |
| required | ERROR | `horizontalSize`: required field |
| required | ERROR | `verticalSize`: required field |
| enum | ERROR | `panelizeVersion`: allowed values: 1.0, 1.1 |

## Related Primitives

_No related primitives_

## Examples

→ [View example](../../examples/FOOTPRINT/t-panelize.md)

