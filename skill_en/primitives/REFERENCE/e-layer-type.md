# ELayerType

> Back to [REFERENCE Type Index](../../documents/REFERENCE.md)

## Definition

Layer type (the `layerType` field of a `LAYER` line)

⚠️ **The values are not defined in this repo** -- they come from **pro-pcb's layer type enum**;
this type just moves it here as a standalone page for looking up **which layers exist**. Fields in
this repo are declared as **`string | ELayerType`**: in real data they are plain strings, and
narrowing to the enum would break compilation at consumers' construction sites (the union form makes
it navigable in docs without changing assignability).

**It corresponds one-to-one with layer codes**: each layer also has a **numeric code** form
(the layer number in a `LAYER` shell id); see [ELayerCode](./e-layer-code.md). The two have been cross-checked member
by member, but **the value sets are not equal in size** -- the numeric set also has inner layers
`Inner1`~`Inner32`, the ratline layer `Ratline`, and a batch of **tool layers**, which do not exist
in the string set.

⚠️ **Member names and values often differ** (`TOPSILK`'s value is `TOP_SILK`, `D3_MODEL`'s value is
`3D_MODEL`) -- write the **value**, not the member name, when generating data.

⚠️ A few easily mistaken points:
- **The bottom signal layer is `BOTTOM`** (**no prefix**), while bottom silkscreen / solder mask /
paste / assembly use the **`BOT_` prefix**: `BOT_SILK` / `BOT_SOLDER_MASK` / `BOT_PASTE_MASK` /
`BOT_ASSEMBLY`;
- **There is no `DRILL`**; drill-related values are `DRILL_DRAWING` (drill drawing layer) and
`HOLE` (hole layer);
- The three 3D shell values **start with a digit** (`3D_SHELL_*`), not `D3_SHELL_*` like the member names.

## Values

| Value | Type | Description |
|------|------|------|
| `TOP` | string | Top layer |
| `MULTI` | string | Multi-layer |
| `SIGNAL` | string | Signal layer |
| `PLANE` | string | Internal plane |
| `BOTTOM` | string | Bottom layer |
| `TOP_SILK` | string | Top silkscreen |
| `BOT_SILK` | string | Bottom silkscreen |
| `TOP_SOLDER_MASK` | string | Top solder mask |
| `BOT_SOLDER_MASK` | string | Bottom solder mask |
| `TOP_PASTE_MASK` | string | Top paste mask |
| `BOT_PASTE_MASK` | string | Bottom paste mask |
| `DOCUMENT` | string | Document |
| `OUTLINE` | string | Outline |
| `MECHANICAL` | string | Mechanical layer |
| `HOLE` | string | Hole layer |
| `TOP_ASSEMBLY` | string | Top assembly layer |
| `BOT_ASSEMBLY` | string | Bottom assembly layer |
| `OTHER` | string | Other layer |
| `CUSTOM` | string | Custom layer |
| `COMPONENT_SHAPE` | string | Component outline layer |
| `COMPONENT_MARKING` | string | Component marking layer; since 20210326 the default name of this layer type changed to component marking layer [related coding#16148] |
| `PIN_SOLDERING` | string | Pin soldering layer |
| `PIN_FLOATING` | string | Floating pin layer |
| `COMPONENT_MODEL` | string | Component model layer |
| `3D_MODEL` | string | 3D model layer |
| `3D_SHELL_OUTLINE` | string | 3D shell layer - outline |
| `3D_SHELL_TOP` | string | 3D shell layer - top |
| `3D_SHELL_BOTTOM` | string | 3D shell layer - bottom |
| `DRILL_DRAWING` | string | Drill drawing layer |
| `SUBSTRATE` | string | Substrate |
| `TOP_STIFFENER` | string | Top stiffener |
| `BOTTOM_STIFFENER` | string | Bottom stiffener |
| `PARTITION` | string | Partition |
| `ANALYSIS_OUT_LINE` | string | Outline layer after C++ analysis |

## JSON Schema

→ [View JSON Schema](../../schemas/e-layer-type.json)

## Related Primitives

_No related primitives_

## Examples

→ [View example](../../examples/REFERENCE/e-layer-type.md)

