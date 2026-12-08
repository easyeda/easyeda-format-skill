# ESnapScope

> Back to [REFERENCE Type Index](../../documents/REFERENCE.md)

## Definition

Snap scope

The "object snap scope" of PCB / footprint canvases, used by the `snapScope` field of [TPreference](../PCB/preference.md) --
it decides **which layers to search for snap targets on** during mouse snapping.

⚠️ **What is written on disk is the member value itself** (`"ALL_LAYERS"` / `"CURRENT_LAYER"`),
**not a numeric code** -- do not write `"0"` / `"1"` when generating data.

## Values

| Value | Type | Description |
|------|------|------|
| `ALL_LAYERS` | string | All layers: objects on any visible layer can be snap targets |
| `CURRENT_LAYER` | string | Current active layer only: only snap to objects on the current active layer |

## JSON Schema

→ [View JSON Schema](../../schemas/e-snap-scope.json)

## Related Primitives

_No related primitives_

## Examples

→ [View example](../../examples/REFERENCE/e-snap-scope.md)

