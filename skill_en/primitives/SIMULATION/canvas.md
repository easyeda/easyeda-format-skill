# TSchCanvas

> Back to [SIMULATION Primitive Index](../../documents/SIMULATION.md)

## Definition

Canvas configuration information

**Canvas configuration**, one row per document (`type:"CANVAS"`): currently only records the **canvas origin** `originX` / `originY`.
The origin is **the phase reference of the grid and rulers**, and also **the zero point of the coordinates shown in the property panel** (shown value = primitive coordinate - origin).
⚠️ **It is not "the translation of primitive coordinates"**: primitives store **absolute coordinates**; changing the origin **does not** move primitives,
and when reading from disk do not use it to translate primitives either. In real-machine samples both fields are always `0`.
The shell `id` is **fixed to the type name `CANVAS`** (same as NG_SETTING), **not** a random 16-character hexadecimal —
for the form of such fixed singleton ids and how to distinguish them, see [TSingletonElementId](../REFERENCE/t-singleton-element-id.md).

## Fields

| Field | Type | Required | Constraints | Description |
|------|------|------|------|------|
| originX | `number` | ✓ | - | Canvas origin X: **a reference anchor in absolute coordinates** — **the phase reference of the grid and rulers**, and also **the zero point of the coordinates shown in the property panel** (shown value = primitive coordinate - origin). Unit **0.01 inch** (same convention as primitive coordinates; **no x10** on read or write). ⚠️ **It is not "the translation of primitive coordinates"**: primitives store **absolute coordinates**; changing the origin **does not** move primitives. **Do not use it to translate primitives when reading from disk.** Always `0` in real-machine samples. |
| originY | `number` | ✓ | - | Canvas origin Y: same meaning and unit as `originX`. ⚠️ **Within this domain Y is downward internally, so increasing originY = downward**; and because the schematic family participates in the Y flip of the eprj3 local format, **when writing a local file `originY` is negated and tagged with `yAxisDirection:"up"`** (`originX` is unchanged), and it is stripped and restored when reading from disk. Always `0` in real-machine samples. |
| yAxisDirection | [TYAxisDirection](../REFERENCE/ty-axis-direction.md) |  | - | Y-axis direction flag: **carried only by the eprj3 local file format**, stripped when reading from disk. Values: `up` = **Cartesian coordinate system (Y up)**, the coordinates of this row are written accordingly (local files always use it); `down` = **screen coordinate system (Y down)** (the norm of editor internals and the cloud) —**a missing field is equivalent to it**, both are the same thing; under the two coordinate systems the y of the same shape is **the negative of each other**. See [TYAxisDirection](../REFERENCE/ty-axis-direction.md) for full semantics. The field flipped by this type (`CANVAS`) is **`originY`** (`originX` is unchanged). |

## JSON Schema

→ [View JSON Schema](../../schemas/t-sch-canvas.json)

## Validation Rules

| Rule | Level | Description |
|------|------|------|
| required | ERROR | `originX`: required field |
| required | ERROR | `originY`: required field |
| enum | ERROR | `yAxisDirection`: allowed values: up, down |

## Related Primitives

_No related primitives_

## Examples

→ [View example](../../examples/SIMULATION/t-sch-canvas.md)

