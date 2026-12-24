# TLayerPhys

> Back to [FOOTPRINT Primitive Index](../../documents/FOOTPRINT.md)

## Definition

Layer physical properties config

One record per line (`type:"LAYER_PHYS"`), describing **per layer** what it physically is: layer material,
core / dielectric thickness, dielectric constant, loss tangent (needed for impedance and stackup calculation), plus `zIndex`.

⚠️ **`zIndex` is the physical stacking order of layers** — 3.0 split the physical stack out of the layer code and row order,
expressing it only in this type; do not infer who is above whom from the layer code or the order of `LAYER` rows (see [TLayerWire](./layer.md)).

[Outer data id construction]The id is an **array string** `["LAYER_PHYS", layer code]`, and the layer code follows the same coding as [TLayerWire](./layer.md).
⚠️ **The layer code exists only in the id** — the payload of this type has **no** `layerId` field; to get the layer code you must parse the id.
(An array string is a **keyed id**, see [TKeyedElementId](../REFERENCE/t-keyed-element-id.md).)

## Fields

| Field | Type | Required | Constraints | Description |
|------|------|------|------|------|
| material | `string \| null` | ✓ | - | Layer material. `null` means no material is configured for this layer. |
| thickness | `number` | ✓ | - | Core / dielectric layer thickness: **on-disk value = internal thickness (mm) × 10, i.e. the disk uses 0.1 mm as the unit**. Example: `1.4` = 0.14 mm (copper foil), `12.6` = 1.26 mm (FR-4 core). ⚠️ Note the difference from the other length fields in the file — those are mil; this field is in the mm system. |
| permittivity | `number \| null` | ✓ | - | Dielectric constant. `null` means no dielectric constant is configured for this layer. |
| lossTangent | `number \| null` | ✓ | - | Loss tangent. `null` means no loss tangent is configured for this layer. |
| isKeepIsland | `boolean` | ✓ | - | Whether the inner plane keeps islands |
| zIndex | `number` | ✓ | - | Order value |

## JSON Schema

→ [View JSON Schema](../../schemas/t-layer-phys.json)

## Validation Rules

| Rule | Level | Description |
|------|------|------|
| required | ERROR | `material`: required field |
| required | ERROR | `thickness`: required field |
| required | ERROR | `permittivity`: required field |
| required | ERROR | `lossTangent`: required field |
| required | ERROR | `isKeepIsland`: required field |
| required | ERROR | `zIndex`: required field |

## Related Primitives

_No related primitives_

## Examples

→ [View example](../../examples/FOOTPRINT/t-layer-phys.md)

