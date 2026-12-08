# TLayerFill

> Back to [FOOTPRINT Primitive Index](../../documents/FOOTPRINT.md)

## Definition

Layer fill

[Outer data id construction]The id is an **array string** `["LAYER_FILL", layer code]`; the layer code uses the same layer coding as [TLayerWire](./layer.md) `layerId`.
⚠️ **The layer code exists only in the id** — each item of the payload `fill` is `StrictOmit`-ed of
`layerId` and `fillStyle` (decided uniformly by the owning layer when writing); each item field table is the same as [TPcbFill](./fill.md).
(An array string is a **keyed id**, see [TKeyedElementId](../REFERENCE/t-keyed-element-id.md).)

## Fields

| Field | Type | Required | Constraints | Description |
|------|------|------|------|------|
| fill | StrictOmit<[TPcbFill](./fill.md) & { id: string }, 'layerId' \| 'fillStyle'>[] | ✓ | - | The inner-plane fill list of this layer: each item is one fill polygon (field table same as [TPcbFill](./fill.md), plus an extra `id`). ⚠️ **Each on-disk item still carries `layerId` and `fillStyle`**: the write key table has these two keys (encode keys include `layerId` and `fillStyle`), and the values come from that fill own layer and type (inner-plane fills are always `"PLANE"`). The `StrictOmit` on the type is only the **input-side shape** (when feeding data these two are decided uniformly by the owning layer and need not be filled per item); **do not conclude from it that they are absent on disk**. |

## JSON Schema

→ [View JSON Schema](../../schemas/t-layer-fill.json)

## Validation Rules

| Rule | Level | Description |
|------|------|------|
| required | ERROR | `fill`: required field |

## Related Primitives

_No related primitives_

## Examples

→ [View example](../../examples/FOOTPRINT/t-layer-fill.md)

