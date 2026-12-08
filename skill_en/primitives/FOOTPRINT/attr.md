# TPcbAttr

> Back to [FOOTPRINT Primitive Index](../../documents/FOOTPRINT.md)

## Definition

PCB attribute

A key-value attribute attached under a component (`COMPONENT`), such as designator, device name, footprint name, etc.
See the descriptions of `key` / `value` / `parentId` for field semantics.

## The shell `id` is a **composite id**

**The id of this primitive is formed by directly concatenating "parent component id" + "the attribute own local id", with no separator in between**
(`<parent component globalIndex><local id>`). Real data looks like
`"id":"8b03d289a7c042acbfce15"` with `"parentId":"8b03d289a7c042ac"`.
Basis: when the component id changes, the decoder must rewrite the attribute id by prefix (`set index()` does **prefix replacement**);
the same concatenation convention is also seen in the full pad id of `PAD_NET`, polygon sub-primitives, etc.
⚠️ So **the id of this primitive cannot be treated as a random 16-char hex**; its prefix carries the ownership relation
(this row id is a **composite id**, see [TCompositeElementId](../REFERENCE/t-composite-element-id.md)).

## Two spellings of the group field

⚠️ Unlike other PCB primitives (`groupId`), ATTR group key currently writes with the uppercase **`groupID`**.
**But `groupId` also exists in historical data** — in the same dataset both spellings coexist (the uppercase batch has values always the number
`0`; the lowercase batch is mostly `""`).
**The reader must accept both.**

## Fields

| Field | Type | Required | Constraints | Description |
|------|------|------|------|------|
| locked | `boolean` | ✓ | - | Whether locked: once locked it **cannot be dragged, deleted, resized with mouse/keyboard, or reshaped**. It is actually intercepted by a **lock dialog** (`ActionForLockedObjectsDialog`); the user can choose "unlock and continue" in the dialog, so it is not a hard prohibition. |
| zIndex | `number \| null` | ✓ | default: -1 | Stacking order within the same layer (render sort key; no height semantics in the format). **It is an independent field, not derived from id**: in 3.0 it is written as **-1** when unset (the implementation is `_zIndex \|\| -1`; real data shows `"zIndex":-1` more than 4 thousand times). **Exception**: the default bodies of `ATTR` / `META` write `null` directly. "Derived from the trailing number of the id" is **2.0 semantics** (2.0 `getZIndex` + `idReg`; that regex also cannot match 3.0 random 16-char hex ids). **Do not derive 3.0 values that way.** ⚠️ **VIA is a special case: 3.0 writing does not emit this key** — the writer switch has **no** zIndex branch (though the slot table has the slot); when the value is `undefined` it is dropped entirely by JSON serialization. But **2.0-legacy VIA rows with `zIndex` still occur in real stored data** (of a 15455-row VIA sample, 10404 payloads contain the key, whose value exactly equals the trailing number of the id — the "2.0 semantics" above). **Do not assume it is absent when reading.** |
| layerId | number \| [ELayerCode](../REFERENCE/e-layer-code.md) | ✓ | - | Layer code. **See [ELayerCode](../REFERENCE/e-layer-code.md) for which number is which layer** — that is the enum of layer codes (`1` = top layer, `47` = hole layer …), and it lists the **layer type string name** corresponding to each code. ⚠️ The type is written as **`number \| ELayerCode`** rather than the enum alone: in real data the layer code is just a plain number, and consumers widely pass values as `number`; narrowing to the enum would break those construction sites at compile time. |
| partitionId | [TElementId](../REFERENCE/t-element-id.md) \| null |  | - | Partition ID; null means no partition: **the value is the shell `id` of the `PARTITION` row** (an element id, not a uuid) |
| groupId | [TElementId](../REFERENCE/t-element-id.md) |  | - | Group ID: **marked optional** — the actual write key of PCB-side ATTR is the uppercase **`groupID`** (see `AttrEnum.GroupID`); per convention the field name is not changed, so only `groupId` is marked optional here. |
| parentId | [TElementId](../REFERENCE/t-element-id.md) | ✓ | - | **Line identifier of the owner component**: the value of this field **= the shell `id` of some `type:"COMPONENT"` record**. ## How to use it Pull out all `type:"COMPONENT"` rows; **whichever row `id` equals this field is the owner component**. In one sentence: it is a **foreign key pointing to the `id` of another data row**, not any "name". A real pair (note the id relation of the two rows): ``` {"type":"COMPONENT","ticket":190967,"id":"8b03d289a7c042ac"}\|\|{…} {"type":"ATTR","ticket":190969,"id":"8b03d289a7c042acbfce15"}\|\|{"parentId":"8b03d289a7c042ac",…} ``` ↑ points to the id of the COMPONENT above ## ⚠️ What it is not (three most easily confused) - **Not the designator**. The designator is the **`value`** of the attribute `key:"Designator"` (e.g. `"C4"`). - **Not the device uuid**. The device uuid is the **`value`** of the attribute `key:"Device"`. - **Not the footprint uuid**. The footprint uuid is the **`value`** of the attribute `key:"Footprint"`. This field has nothing to do with those three — it always points to **the row id of a component**. ## Two edge cases - **Empty string `""` = free attribute**: attached to no component, built into the footprint template (the encoder hard-codes `parentId: ''`, used for the preset `Designator` / `Footprint` etc. inside a footprint). Such attributes are not collected by any component after decoding. - **Within a PCB document**, component attributes are like this: of more than 3 thousand ATTR records, a non-empty `parentId` hits some `COMPONENT` id (the encoder takes `attr.getParent().globalIndex`; the decoder uses `componentMap.get(attr.parentIndex)` to attach the attribute back to the component). - ⚠️ **But in the same file, the same-named field of ATTR in the schematic / symbol domain has a different parent**: of 762 distinct non-empty `parentId` in the sample, only 494 equal some `COMPONENT` id; the other ~268 point to **`PIN` / `PART` / `WIRE` in the schematic domain**. **Do not treat the `parentId` of the two sides as the same thing**; when parsing you must distinguish by the document domain. ## Relation to the "composite id" The **shell `id` of this row usually has this field as its prefix** (`<parentId><local id>`, see the type description above). ⚠️ But this is not absolute: old data also has **standalone random 16-char hex** ids. Whichever form, the meaning of `parentId` is unchanged. |
| x | `number \| null` | ✓ | - | Position X: the position of an attribute that has never been shown is fixed to null (mil) |
| y | `number \| null` | ✓ | - | Position Y: the position of an attribute that has never been shown is fixed to null (mil) |
| key | `string` | ✓ | - | Attribute key (deciding "what this attribute is"). **Together with `value` it forms a key-value pair**. ## It is an **open set**, not a closed enum Custom keys are legal: the writer sets no whitelist, and the properties panel shows **any** key present on disk (`ComponentModel.addAttribute()` directly does `attrs[key] = attribute`). So the list below is "**values that are used**", not "**allowed values**". ## Essential (a component should usually have these) - `Designator` — the designator. Auto-numbering, designator superscripts and BOM all rely on it - `Device` — **the uuid of the device document** - `Footprint` — **the uuid of the footprint document** - `Symbol` — **the uuid of the symbol document**. **Required on the schematic side** (the `@relation` of [TMPcbComponent](./component.md) in this file states "the schematic must have an attribute with key 'Symbol' pointing to the symbol, whose value is the symbol uuid") ⚠️ **The meaning and value rules of the three attribute names `Device` / `Footprint` / `Symbol` are identical across all document domains**: `value` **is always "the DOCHEAD uuid of the corresponding document" (i.e. [TDocUuid](../REFERENCE/t-doc-uuid.md))** (device document / footprint document / symbol document); there is no exception and no derivation or encoding rule — just use the value directly to fetch that document from the project library. ## Commonly used - `Name` — name - `Value` / `Comment` / `Manufacturer Part` — value / comment / manufacturer part number - `3D Model` / `3D Model Title` / `3D Model Transform` — 3D model (model / title / transform matrix) - `Unique ID` — physical device instance identifier (on real devices like `gge<N>`); components of the same multi-part device must share the same value; it identifies "the same device" across schematic / PCB / netlist - `Add into BOM` — whether to add to BOM - `Reuse Block` / `Group ID` / `Channel ID` — reuse block name / instance group number / channel identifier (see the "reuse block related keys" of the schematic [TSchAttr](../SCH_PAGE/attr.md) for full semantics) - `Relevance` — relevance (seen on real devices) - `Global Net Name` — global net name (seen on real devices) ## Examples produced by customization or import - `FootprintDescription` — observed from Altium import, not written actively by the editor ## ⚠️ Two hard constraints - **An empty string `""` is not an attribute**. When `key` is empty the write degenerates into an ordinary text primitive (the encoder dispatches by `key ? 'ATTR' : 'STRING'`), and the decoder also requires `key != ''` to treat it as an attribute. For an ordinary text use `STRING`, do not write an ATTR with an empty key. - Values are case- and space-sensitive (`Add into BOM`, `3D Model Title` contain spaces); copy them as-is. Note: the enum table named `ATTR` in the editor covers the attribute names of **all primitives**, **not** the value table of this field; do not take the full set from it. |
| value | `string` | ✓ | - | Value |
| keyVisible | `boolean` | ✓ | - | Whether to show Key |
| valueVisible | `boolean` | ✓ | - | Whether to show Value |
| fontFamily | `string \| null` | ✓ | - | Font name. ⚠️ `default` (default), `default2` (default 2), `Serif`, `Sans Serif` are **editor built-in fonts**: PCB files **store only the font name, not glyph paths**; the outline is provided by the editor built-in font data. When generating data just write these names; **do not** look for a corresponding FONT document or path in the PCB / project, and do not treat them as "missing fonts". |
| fontSize | `number \| null` | ✓ | - | Font size (mil) |
| strokeWidth | `number` | ✓ | - | Thickness (mil) |
| bold | `boolean` | ✓ | - | Whether bold. ⚠️ **Writing is always the number `0`** (the encoder directly `return 0`, not a boolean), and after destructuring the decoder **never assigns** this field — in the current version it is **always 0, reading as disabled**. |
| italic | `boolean \| null` | ✓ | - | Whether italic; null means unspecified (use default / inherit), different from the non-nullable boolean of TPcbString.italic. ⚠️ But it **always writes the number `0`** (the encoder directly `return 0`), and the decoder **never assigns** it after destructuring, so the `null` semantics above **does not occur** in the current version; what is seen on disk is always `0`. |
| origin | [EAlign](../REFERENCE/e-align.md) | ✓ | - | Allowed values: LEFT_BOTTOM (Left bottom), CENTER_BOTTOM (Center bottom), RIGHT_BOTTOM (Right bottom), LEFT_MIDDLE (Left middle), CENTER_MIDDLE (Center middle), RIGHT_MIDDLE (Right middle), LEFT_TOP (Left top), CENTER_TOP (Center top), RIGHT_TOP (Right top) |
| angle | `number` | ✓ | - | Rotation angle (degrees, **counter-clockwise positive**) |
| reverse | `boolean` | ✓ | - | Whether reverse expansion |
| expansion | `number` | ✓ | - | Reverse expansion size: the size of the reverse-expansion region; negative values supported |
| mirror | `boolean` | ✓ | - | Whether mirrored; generally when a text appears on the bottom layer, this also needs to be set to 1 accordingly |
| specialColor | `string` |  | pattern: ^$\|^#[0-9A-Fa-f]{6}$ | Special color. **It is not a free field that can be filled arbitrarily**: it is written only on the **top / bottom silkscreen layer** (when `layerId` is TopSilk / BottomSilk) **and when the model carries a silkscreen color** (`silkColor != null`); otherwise it is **always `null`**. **Do not expect it to always persist when generating data.** |

## JSON Schema

→ [View JSON Schema](../../schemas/t-pcb-attr.json)

## Validation Rules

| Rule | Level | Description |
|------|------|------|
| required | ERROR | `locked`: required field |
| required | ERROR | `zIndex`: required field |
| required | ERROR | `layerId`: required field |
| required | ERROR | `parentId`: required field |
| required | ERROR | `x`: required field |
| required | ERROR | `y`: required field |
| required | ERROR | `key`: required field |
| required | ERROR | `value`: required field |
| required | ERROR | `keyVisible`: required field |
| required | ERROR | `valueVisible`: required field |
| required | ERROR | `fontFamily`: required field |
| required | ERROR | `fontSize`: required field |
| required | ERROR | `strokeWidth`: required field |
| required | ERROR | `bold`: required field |
| required | ERROR | `italic`: required field |
| required | ERROR | `origin`: required field |
| required | ERROR | `angle`: required field |
| required | ERROR | `reverse`: required field |
| required | ERROR | `expansion`: required field |
| required | ERROR | `mirror`: required field |
| enum | ERROR | `origin`: allowed values: LEFT_BOTTOM, CENTER_BOTTOM, RIGHT_BOTTOM, LEFT_MIDDLE, CENTER_MIDDLE, RIGHT_MIDDLE, LEFT_TOP, CENTER_TOP, RIGHT_TOP |
| pattern | ERROR | `specialColor`: pattern: ^$\|^#[0-9A-Fa-f]{6}$ |

## Related Primitives

_No related primitives_

## Examples

→ [View example](../../examples/FOOTPRINT/t-pcb-attr.md)

