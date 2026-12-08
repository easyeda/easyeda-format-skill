# TPrimitive

> Back to [FOOTPRINT Primitive Index](../../documents/FOOTPRINT.md)

## Definition

Primitive config

[Outer data id construction]The id is an **array string** `["PRIMITIVE", name]`, and **the layer code is an optional third segment**:
with a layer code it is appended as `["PRIMITIVE", name, layer code]`, without it the two segments are kept.
**Writing always uses "layer code into id"** (PCB and FOOTPRINT share the same shape, single-point constructed in `encode/primitive.ts`);
but **stored FOOTPRINT files** still have the old form "two-segment id + payload carries layerId",
and both must be recognized when parsing; do not assume a fixed 2 segments, nor that the payload never has layerId.
- **Segment 1** `"PRIMITIVE"` — fixed prefix;
- **Segment 2 "name"** — **the config name of the primitive** (e.g. `"ALL"`, meaning this config applies to all primitives),
an identifying text, **not the id of any row**;
- **Optional segment 3** — layer code, using the same layer coding as [TLayerWire](./layer.md) `layerId`.
(An array string is a **keyed id**, see [TKeyedElementId](../REFERENCE/t-keyed-element-id.md).)

Deletion is an **empty-payload tombstone**: the layer code has no payload to hang on and can only stay in the id. So writing and deleting must be the same shape,
otherwise they become two keys and the tombstone can never reach the target row (PRO-159502).

## Fields

| Field | Type | Required | Constraints | Description |
|------|------|------|------|------|
| display | `boolean` | ✓ | - | Whether to show |
| pick | `boolean` |  | - | Whether pickable |
| transparency | `number` |  | - | Transparency |
| color | `string` |  | pattern: ^$\|^#[0-9A-Fa-f]{6}$ | Color |
| layerId | number \| [ELayerCode](../REFERENCE/e-layer-code.md) |  | - | Layer id. ⚠️ **When writing it is the third segment of the id, not in the payload**: the encoder `encodePrimitive` pushes the layer code into the shell id (id becomes `["PRIMITIVE", primitive name, layer code]`) and strips it from the payload. **The exception is stored FOOTPRINT files** — the old form kept the layer code in the payload with only two id segments; the decoder reads it back into this field, so at this point `layerId` from both sources is present. **See [ELayerCode](../REFERENCE/e-layer-code.md) for which number is which layer** (`1` = top layer, `47` = hole layer …). |
| viewMode | [EPrimitiveViewMode](../REFERENCE/e-primitive-view-mode.md) |  | - | Allowed values: NORMAL (Normal view), OUTLINE (Outline view) |

## JSON Schema

→ [View JSON Schema](../../schemas/t-primitive.json)

## Validation Rules

| Rule | Level | Description |
|------|------|------|
| required | ERROR | `display`: required field |
| pattern | ERROR | `color`: pattern: ^$\|^#[0-9A-Fa-f]{6}$ |
| enum | ERROR | `viewMode`: allowed values: NORMAL, OUTLINE |

## Related Primitives

_No related primitives_

## Examples

→ [View example](../../examples/FOOTPRINT/t-primitive.md)

