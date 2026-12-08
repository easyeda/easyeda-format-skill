# TLayerWire

> Back to [FOOTPRINT Primitive Index](../../documents/FOOTPRINT.md)

## Definition

Layer config

⚠️ **Do not infer the physical stacking position of layers from the layer code, nor from the order of `LAYER` rows**:
3.0 split the physical stack into **`LAYER_PHYS`** to be expressed separately (its `zIndex` is the stack order),
and this type only describes each layer own type / name / color etc. attributes.
(2.0 positional format did have "the appearance order of `SIGNAL` / `PLANE` / `SUBSTRATE` implies the physical stack order",
but that convention no longer applies in 3.0 — **do not parse by it**.)
The number of layers is not limited.

## Footprint (FOOTPRINT) layers

Footprint documents and PCB **share the same layer mechanism**, only the commonly used layers differ; the value set of `layerType` is the same
(see the `layerType` field below). Besides that, footprints have **5 dedicated layers** —
these 5 layers **also exist in PCB documents**, where they mean "layers inside the footprint", used to **override footprint-internal primitives**:

| layer code | `layerType` | meaning |
| ---- | ----------- | ---- |
| 48 | `COMPONENT_SHAPE` | Component outline (component shape display) |
| 49 | `COMPONENT_MARKING` | Component marking (component identifying info) |
| 50 | `PIN_SOLDERING` | Pin soldering layer |
| 51 | `PIN_FLOATING` | Floating pin layer |
| 52 | `COMPONENT_MODEL` | Component model layer |

⚠️ The implementation groups the four layers **48 / 49 / 50 / 51** as layers that **may only contain `REGION` / `LINE`**
(the properties panel filters selectable layers accordingly) — placing other primitives on these layers makes them unselectable in the editor.

Old 2.0 documents offer another convention for reference: a footprint "can adopt only limited primitives", and **should never contain
`DEVICE` / `FOOTPRINT` / `COMPONENT` primitives** (a footprint must not reference a footprint, to avoid recursive definitions).

[Outer data id construction]The id is an **array string** `["LAYER", layer code]` — the layer code is this type field `layerId`
(both sides carry a copy, **redundant**). ⚠️ The id prefix of a 3D layer is `LAYER_3D` rather than `LAYER`
— whether 3D or not is **not in the payload**; after decoding it is reflected by the `is3D` field of [TLayerWire](./layer.md).
Such an **array string** is a **keyed id** (see [TKeyedElementId](../REFERENCE/t-keyed-element-id.md));
other array-string ids in the same family include [TLayerPhys](./layer_phys.md) `["LAYER_PHYS", layer code]`, [TLayerFill](./layer_fill.md)
`["LAYER_FILL", layer code]`, and [TSilkOpts](./silk_opts.md) `["SILK_OPTS", layer code]`.

## Fields

| Field | Type | Required | Constraints | Description |
|------|------|------|------|------|
| layerId | number \| [ELayerCode](../REFERENCE/e-layer-code.md) |  | - | Layer code. It has the same value as the layer code in the shell id `["LAYER", layer code]` (**redundant**), but the written body does carry this key. **See [ELayerCode](../REFERENCE/e-layer-code.md) for which number is which layer** — that is the enum of layer codes (`1` = top layer, `47` = hole layer …). ⚠️ It is marked **optional** to avoid breaking existing construction sites: this package `2.0To3.0/PcbTransform` and `FootprintTransform` go through `encodeLayer(layerId, {…})` — the layer code goes through a **separate parameter** and is not in the payload object; the decoder also fills it via the intersection type `{ layerId: number } & TLayer`. Marking it required would break all those sites at compile time. |
| layerType | string \| [ELayerType](../REFERENCE/e-layer-type.md) | ✓ | - | Layer type, a fixed enum value. **PCB and footprint documents share the same value set** (see the "footprint layers" section in the type description). **See [ELayerType](../REFERENCE/e-layer-type.md) for the value table** — it lists the **string name and Chinese meaning** of every layer (that enum is not defined in this repo but comes from pro-pcb). The field type is written as **`string \| ELayerType`** rather than the enum alone: in real data it is just a plain string; narrowing to the enum would break consumer construction sites. The **numeric code** of the same layer is [ELayerCode](../REFERENCE/e-layer-code.md). ⚠️ A few most easily misread values: - **The bottom signal layer is `BOTTOM`** (**no prefix**); while the bottom silkscreen / solder mask / paste / assembly use the **`BOT_` prefix**: `BOT_SILK` / `BOT_SOLDER_MASK` / `BOT_PASTE_MASK` / `BOT_ASSEMBLY`; - **There is no `DRILL`** — drill-related values are `DRILL_DRAWING` (drill drawing) and `HOLE` (hole layer); - The three 3D shell related values **begin with a digit** (`3D_SHELL_OUTLINE` / `3D_SHELL_TOP` / `3D_SHELL_BOTTOM`). ⚠️ The `GROUND` / `POWER` / `MIXED` / `JUMPER` / `DRC` / `BOARD_OUTLINE` / `MULTI_LAYER` listed in old version comments **are not valid values** and have been removed — they were same-named concepts mistakenly copied from elsewhere. |
| layerName | `string` | ✓ | - | Layer name; must be unique |
| use | `boolean` | ✓ | - | Whether to use |
| show | `boolean` | ✓ | - | Whether to show |
| locked | `boolean` | ✓ | - | Whether locked |
| activeColor | `string` | ✓ | pattern: ^$\|^#[0-9A-Fa-f]{6}$ | Active color |
| activateTransparency | `number` | ✓ | min: 0, max: 1 | Active transparency |
| inactiveColor | `string` | ✓ | pattern: ^$\|^#[0-9A-Fa-f]{6}$ | Inactive color |
| inactiveTransparency | `number` | ✓ | min: 0, max: 1 | Inactive transparency |

## JSON Schema

→ [View JSON Schema](../../schemas/t-layer-wire.json)

## Validation Rules

| Rule | Level | Description |
|------|------|------|
| required | ERROR | `layerType`: required field |
| required | ERROR | `layerName`: required field |
| required | ERROR | `use`: required field |
| required | ERROR | `show`: required field |
| required | ERROR | `locked`: required field |
| required | ERROR | `activeColor`: required field |
| required | ERROR | `activateTransparency`: required field |
| required | ERROR | `inactiveColor`: required field |
| required | ERROR | `inactiveTransparency`: required field |
| pattern | ERROR | `activeColor`: pattern: ^$\|^#[0-9A-Fa-f]{6}$ |
| minimum | ERROR | `activateTransparency`: minimum: 0 |
| maximum | ERROR | `activateTransparency`: maximum: 1 |
| pattern | ERROR | `inactiveColor`: pattern: ^$\|^#[0-9A-Fa-f]{6}$ |
| minimum | ERROR | `inactiveTransparency`: minimum: 0 |
| maximum | ERROR | `inactiveTransparency`: maximum: 1 |

## Related Primitives

_No related primitives_

## Examples

→ [View example](../../examples/FOOTPRINT/t-layer-wire.md)

