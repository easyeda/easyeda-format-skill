# EPanelLayer

> Back to [REFERENCE Type Index](../../documents/REFERENCE.md)

## Definition

Layer of a panel primitive (the value of a panel primitive's `layer` field)

⚠️ **The values are not defined in this repo** -- they come from pro-panel's layer enum; this type
just moves it here as a standalone page for looking up "which layer is number N". Fields in this
repo are declared as **`number | EPanelLayer`**: in real data they are plain numbers, and narrowing
to the enum would break compilation at consumers' construction sites.

⚠️ **`99` is a virtual layer**: it does not represent any single layer but "**apply to all**" --
everything belonging to this layer is exported.

## Values

| Value | Type | Description |
|------|------|------|
| `-1` | number | Page - boundary layer |
| `1` | number | Print layer |
| `2` | number | Transparency control |
| `3` | number | Board outline layer |
| `4` | number | Board outline cutout (hole layer) |
| `5` | number | Adhesive cutout |
| `6` | number | Light layer |
| `7` | number | Bump layer |
| `8` | number | Auxiliary drawing layer |
| `99` | number | Apply all (virtual layer): everything belonging to this layer is exported |

## JSON Schema

→ [View JSON Schema](../../schemas/e-panel-layer.json)

## Related Primitives

_No related primitives_

## Examples

→ [View example](../../examples/REFERENCE/e-panel-layer.md)

