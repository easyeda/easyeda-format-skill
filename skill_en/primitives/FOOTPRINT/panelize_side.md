# TPanelizeSide

> Back to [FOOTPRINT Primitive Index](../../documents/FOOTPRINT.md)

## Definition

Process rail parameters

⚠️ **Do not add `direction` to the example**: real samples have no such key in `horizontalSize` / `verticalSize`;
horizontal / vertical is distinguished by its **position** within PANELIZE (whether `horizontalSize` or `verticalSize`).
The decoder injects a `direction` field itself (injecting `0` for horizontal and `1` for vertical),
so **do not rely on this key when reading**.

In PCB / footprint documents it is the carrier of the `horizontalSize` / `verticalSize` fields of [TPanelize](./panelize.md);
its `id` (if it appears on disk on its own) is described in [TElementId](../REFERENCE/t-element-id.md) (normal form is random 16-char hex).

## Fields

| Field | Type | Required | Constraints | Description |
|------|------|------|------|------|
| on | `boolean` | ✓ | - | Whether enabled (when disabled, no process rails are used) |
| sideHeight | `number` | ✓ | - | Process rail height (mil) |
| positionHoleDiameter | `number` | ✓ | - | Locating-hole diameter (0 means no locating hole) (mil) |
| markDiameter | `number` | ✓ | - | Mark point diameter (0 means no Mark point) (mil) |
| markExpansion | `number` | ✓ | - | Mark point solder-mask expansion |
| borderRadius | `number \| undefined` |  | - | Process rail corner radius (mil) |

## JSON Schema

→ [View JSON Schema](../../schemas/t-panelize-side.json)

## Validation Rules

| Rule | Level | Description |
|------|------|------|
| required | ERROR | `on`: required field |
| required | ERROR | `sideHeight`: required field |
| required | ERROR | `positionHoleDiameter`: required field |
| required | ERROR | `markDiameter`: required field |
| required | ERROR | `markExpansion`: required field |

## Related Primitives

_No related primitives_

## Examples

→ [View example](../../examples/FOOTPRINT/t-panelize-side.md)

