# TActiveLayer

> Back to [FOOTPRINT Primitive Index](../../documents/FOOTPRINT.md)

## Definition

Config for the current active layer

**Only one per document** (`type:"ACTIVE_LAYER"`): remembers **which layer was last active** (`layerId`),
restoring it when the document is opened.

⚠️ It is only a **state record** and describes no layer attribute: the layer type / name / color are in [TLayerWire](./layer.md),
the physical stack in [TLayerPhys](./layer_phys.md); this type has only the single number "which layer" — do not use it as a layer definition.

The id is the **fixed singleton name** `"ACTIVE_LAYER"` (for **fixed singleton ids** see [TSingletonElementId](../REFERENCE/t-singleton-element-id.md)).

## Fields

| Field | Type | Required | Constraints | Description |
|------|------|------|------|------|
| layerId | number \| [ELayerCode](../REFERENCE/e-layer-code.md) | ✓ | - | Layer number: **see [ELayerCode](../REFERENCE/e-layer-code.md) for which number is which layer** (`1` = top layer, `47` = hole layer …). |

## JSON Schema

→ [View JSON Schema](../../schemas/t-active-layer.json)

## Validation Rules

| Rule | Level | Description |
|------|------|------|
| required | ERROR | `layerId`: required field |

## Related Primitives

_No related primitives_

## Examples

→ [View example](../../examples/FOOTPRINT/t-active-layer.md)

