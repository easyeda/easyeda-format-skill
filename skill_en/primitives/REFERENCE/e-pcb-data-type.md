# EPcbDataType

> Back to [REFERENCE Type Index](../../documents/REFERENCE.md)

## Definition

PCB data type enum

## Values

| Value | Type | Description |
|------|------|------|
| `META` | string | Basic info |
| `CANVAS` | string | Canvas config |
| `D3_ATTRIBUTE` | string | 3D panel attributes |
| `LAYER` | string | Layer |
| `LAYER_3D` | string | 3D layer |
| `LAYER_PHYS` | string | Layer physical properties |
| `ACTIVE_LAYER` | string | Active layer |
| `PARTITION` | string | Partition |
| `NET` | string | Net |
| `PRIMITIVE` | string | Primitive config |
| `GROUP` | string | Group control |
| `SILK_OPTS` | string | Silkscreen config |
| `PREFERENCE` | string | Preference |
| `VIA` | string | Via |
| `PAD` | string | Pad |
| `LINE` | string | Line |
| `ARC` | string | Arc line |
| `OBJ` | string | Binary embedded object |
| `EQLEN_GRP` | string | Equal-length group |
| `POLY` | string | Polyline |
| `FILL` | string | Fill |
| `LAYER_FILL` | string | Layer fill |
| `REGION` | string | Region |
| `POUR` | string | Pour outline |
| `POURED` | string | Pour result |
| `IMAGE` | string | Image |
| `TEARDROP` | string | Teardrop |
| `FPC_FILL` | string | Flexible-process stiffener |
| `SHELL` | string | Shell |
| `CREASE` | string | Side baseline (crease) |
| `SHELLCUT` | string | Shell cut region (**deprecated**: writing is disabled in the current version; replaced by SHELL_ENTITY; only parsing compatibility is kept) |
| `SHELL_ENTITY` | string | Shell entity region |
| `BOSS` | string | Screw boss |
| `STRING` | string | Text |
| `ATTR` | string | Attribute |
| `DIMENSION` | string | Dimension toolset |
| `COMPONENT` | string | Component |
| `PAD_NET` | string | Pad net mapping |
| `FOOTPRINT_NET` | string | Footprint primitive net mapping |
| `RULE_TEMPLATE` | string | Design rule template |
| `RULE` | string | Design rule |
| `RULE_SELECTOR` | string | Design rule selector |
| `PANELIZE` | string | Panelization |
| `BOARD` | string | Board; a PCB has only one primitive of this type #39359 [layout] support different colors inside and outside the board outline |
| `X_NET_GROUP` | string | xNet group #135141 [Tuosida][Zhiyuan Electronics] support signal logical equal-length xSignals (renamed to xNet) |
| `X_NET` | string | X_NET #135141 [Tuosida][Zhiyuan Electronics] support signal logical equal-length xSignals (renamed to xNet) |
| `ELE_PLACEHOLDER` | string | Placeholder: **the 3.0 side has no formal write point and no read semantics**; it is a pure placeholder — it is written only to pad numbers during **2.0 → 3.0 conversion** (the transform leg writes `{ dataType, max }`, with id shaped like `placeholder1`), and the reader always **skips it explicitly** (the corresponding branch is an empty `break;`). The format doc generator also skips it. |

## JSON Schema

→ [View JSON Schema](../../schemas/e-pcb-data-type.json)

## Related Primitives

_No related primitives_

## Examples

→ [View example](../../examples/REFERENCE/e-pcb-data-type.md)

