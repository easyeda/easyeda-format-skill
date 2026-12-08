# ELayerCode

> Back to [REFERENCE Type Index](../../documents/REFERENCE.md)

## Definition

Layer code (the `layerId` of a `LAYER` line, and the "layer number" indexed by layer elsewhere)

**The two representations correspond one-to-one**: besides this type's **numeric code**, each layer
also has a **string name** form (the `layerType` field of a `LAYER` line, e.g. `"TOP"` for the top layer).
The mapping is documented member by member below (**do not infer it from member names** --
`TopSolder` maps to `"TOP_SOLDER_MASK"`, not `"TOP_SOLDER"`).

⚠️ **The two value sets are not equal in size**: the numeric set additionally has **inner layers**
`Inner1`~`Inner32` (the string set only has the generic `"SIGNAL"`), the **ratline layer** `Ratline`,
and a batch of **tool layers** from `1001` onward (`DRCRESULT` / `Mask` / `TextColor` / `Board` ...) --
those have no corresponding values in the string set.

⚠️ **The values are not defined in this repo** -- they come from pro-pcb's layer code enum
(`LayerCode`); this type just moves it here as a standalone page for looking up "which layer is number N".
Fields in this repo are still typed as `number` and are **not narrowed to this enum**.
Listed below are the **named** codes; there are also layer numbers assigned by **segment** (custom
layers, substrates, etc.), with segment positions defined by the editor implementation.

## Values

| Value | Type | Description |
|------|------|------|
| `1` | number | Top copper layer (layerType "TOP") |
| `3` | number | Top silkscreen layer (layerType "TOP_SILK") |
| `5` | number | Top solder mask layer (layerType "TOP_SOLDER_MASK") |
| `7` | number | Top paste mask layer (layerType "TOP_PASTE_MASK") |
| `9` | number | Top assembly layer (layerType "TOP_ASSEMBLY") |
| `58` | number | Top stiffener layer (layerType "TOP_STIFFENER") |
| `2` | number | Bottom copper layer (layerType "BOTTOM") |
| `4` | number | Bottom silkscreen layer (layerType "BOT_SILK") |
| `6` | number | Bottom solder mask layer (layerType "BOT_SOLDER_MASK") |
| `8` | number | Bottom paste mask layer (layerType "BOT_PASTE_MASK") |
| `10` | number | Bottom assembly layer (layerType "BOT_ASSEMBLY") |
| `59` | number | Bottom stiffener layer (layerType "BOTTOM_STIFFENER") |
| `11` | number | Board outline layer (layerType "OUTLINE") |
| `12` | number | Multi-layer - cross-layer objects or generic layer (layerType "MULTI") |
| `13` | number | Document layer (layerType "DOCUMENT") |
| `14` | number | Mechanical layer (layerType "MECHANICAL") |
| `57` | number | Ratline layer - shows ratlines for unconnected nets (layerType "RATLINE") |
| `15` | number | Inner layer 1 - first inner routing/power/ground plane layer |
| `16` | number | Inner layer 2 - second inner routing/power/ground plane layer |
| `17` | number | Inner layer 3 - third inner routing/power/ground plane layer |
| `18` | number | Inner layer 4 - fourth inner routing/power/ground plane layer |
| `19` | number | Inner layer 5 - fifth inner routing/power/ground plane layer |
| `20` | number | Inner layer 6 - sixth inner routing/power/ground plane layer |
| `21` | number | Inner layer 7 - seventh inner routing/power/ground plane layer |
| `22` | number | Inner layer 8 - eighth inner routing/power/ground plane layer |
| `23` | number | Inner layer 9 - ninth inner routing/power/ground plane layer |
| `24` | number | Inner layer 10 - tenth inner routing/power/ground plane layer |
| `25` | number | Inner layer 11 - eleventh inner routing/power/ground plane layer |
| `26` | number | Inner layer 12 - twelfth inner routing/power/ground plane layer |
| `27` | number | Inner layer 13 - thirteenth inner routing/power/ground plane layer |
| `28` | number | Inner layer 14 - fourteenth inner routing/power/ground plane layer |
| `29` | number | Inner layer 15 - fifteenth inner routing/power/ground plane layer |
| `30` | number | Inner layer 16 - sixteenth inner routing/power/ground plane layer |
| `31` | number | Inner layer 17 - seventeenth inner routing/power/ground plane layer |
| `32` | number | Inner layer 18 - eighteenth inner routing/power/ground plane layer |
| `33` | number | Inner layer 19 - nineteenth inner routing/power/ground plane layer |
| `34` | number | Inner layer 20 - twentieth inner routing/power/ground plane layer |
| `35` | number | Inner layer 21 - twenty-first inner routing/power/ground plane layer |
| `36` | number | Inner layer 22 - twenty-second inner routing/power/ground plane layer |
| `37` | number | Inner layer 23 - twenty-third inner routing/power/ground plane layer |
| `38` | number | Inner layer 24 - twenty-fourth inner routing/power/ground plane layer |
| `39` | number | Inner layer 25 - twenty-fifth inner routing/power/ground plane layer |
| `40` | number | Inner layer 26 - twenty-sixth inner routing/power/ground plane layer |
| `41` | number | Inner layer 27 - twenty-seventh inner routing/power/ground plane layer |
| `42` | number | Inner layer 28 - twenty-eighth inner routing/power/ground plane layer |
| `43` | number | Inner layer 29 - twenty-ninth inner routing/power/ground plane layer |
| `44` | number | Inner layer 30 - thirtieth inner routing/power/ground plane layer |
| `45` | number | Inner layer 31 - thirty-first inner routing/power/ground plane layer |
| `46` | number | Inner layer 32 - thirty-second inner routing/power/ground plane layer |
| `71` | number | Custom layer 1 |
| `270` | number | Custom layer 30 |
| `361` | number | Substrate layer 1 |
| `47` | number | Drill hole layer (layerType "HOLE") |
| `48` | number | Component outline layer (layerType "COMPONENT_SHAPE") |
| `49` | number | Component marking layer (layerType "COMPONENT_MARKING") |
| `50` | number | Pin soldering layer (layerType "PIN_SOLDERING") |
| `51` | number | Floating pin layer (layerType "PIN_FLOATING") |
| `52` | number | Component model layer (layerType "COMPONENT_MODEL") |
| `53` | number | 3D shell outline layer (layerType "3D_SHELL_OUTLINE") |
| `54` | number | 3D shell top layer (layerType "3D_SHELL_TOP") |
| `55` | number | 3D shell bottom layer (layerType "3D_SHELL_BOTTOM") |
| `56` | number | Drill drawing layer (layerType "DRILL_DRAWING") |
| `1001` | number | DRC error result display layer |
| `1002` | number | Mask layer |
| `1003` | number | Text color layer |
| `1004` | number | Partition layer |
| `1005` | number | Mask layer 2 - no translucency, unlike Mask |
| `1006` | number | Board layer |
| `1007` | number | 3D model board data layer |

## JSON Schema

→ [View JSON Schema](../../schemas/e-layer-code.json)

## Related Primitives

_No related primitives_

## Examples

→ [View example](../../examples/REFERENCE/e-layer-code.md)

