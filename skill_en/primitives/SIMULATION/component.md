# TMSchComponent

> Back to [SIMULATION Primitive Index](../../documents/SIMULATION.md)

## Definition

Component (the **line format** of the COMPONENT primitive)

**This type describes the shape on disk**: the 6 fixed keys in `attrs` (`DeviceName` / `Devices` /
`SymbolName` / `Symbols` / `FootprintName` / `Footprints`) are all **per-key JSON strings**.
After decoding, `attrs` is restored to an object, and that form is `TSchComponent` —
**use this type when generating format data**, not the decoded one.
[Linked add/remove · must be grouped operations] A COMPONENT and its ATTRs are **the same lifecycle**:
**when adding a COMPONENT you must write its ATTRs together; when deleting a COMPONENT you must delete its ATTRs together**;
deleting only the COMPONENT leaves dangling references. (The PCB side is isomorphic, with PAD_NET handled together as well.)

## Fields

| Field | Type | Required | Constraints | Description |
|------|------|------|------|------|
| groupId | [TElementId](../REFERENCE/t-element-id.md) |  | - | Group id; **both "ungrouped" forms mean not grouped**: - **When writing under 3.0 the key does not exist at all**: the writer takes `model.combination?.id`; if ungrouped it is `undefined` and after `JSON.stringify` the whole key is dropped, so consumers must **treat it as an optional key**; - **`""` only appears in 2.0 migration data** (the 2.0 -> 3.0 conversion leg carries it verbatim). => Marked **optional** in the type (`groupId?:`), consistent with the writer "ungrouped produces no such key". |
| zIndex | `number \| null` | ✓ | - | Stacking order within the same layer: a render sort key; the smaller the value, the lower it is (the format has no height semantics). `null` means unset |
| yAxisDirection | [TYAxisDirection](../REFERENCE/ty-axis-direction.md) |  | - | Y-axis direction flag: **carried only by the eprj3 local file format**, stripped when reading from disk. Values: `up` = **Cartesian coordinate system (Y up)**, the coordinates of this row are written accordingly (local files always use it); `down` = **screen coordinate system (Y down)** (the norm of editor internals and the cloud) —**a missing field is equivalent to it**, both are the same thing; under the two coordinate systems the y of the same shape is **the negative of each other**. See [TYAxisDirection](../REFERENCE/ty-axis-direction.md) for full semantics. ⚠️ This base class is inherited by multiple primitives, and **the fields flipped differ per primitive** — see [TYAxisDirection](../REFERENCE/ty-axis-direction.md) for the full table. Fields directly covered by this base class: `ATTR`/`TEXT`/`PIN`/`COMPONENT` flip `y`; `OBJ`/`TABLE` flip `startY`; `ARC` flips `startY`/`referY`/`endY`; `CIRCLE`/`ELLIPSE` flip `centerY` + embedded `text.y`; `RECT` flips `dotY1`/`dotY2` + `text.y`; `MASK_REGION` flips `dotY1`/`dotY2`; `POLY` flips the `y` of each `points` entry; `BEZIER` flips the odd indices of `controls`. `rotation` / `isMirror` / `zIndex` and all magnitude fields are **not flipped**. |
| locked | `boolean` |  | - | Whether locked. This key is systematically missing in legacy real-world exports, so this type marks it optional (other field semantics are the same as `TSchBase.locked`). |
| partId | [TPartId](../REFERENCE/t-part-id.md) | ✓ | - | Owning part number: points to the `PART` row id in the **associated symbol document** (`PART` rows exist only in SYMBOL documents, see [TPart](./part.md)) — the value is the PART row in the document identified by the `key:"Symbol"` attribute value of that symbol document. ⚠️ The old comment "exclusive to symbol pages / defaults to `""`" is inaccurate: **schematic-page components also use this field** (real-machine SCH documents COMPONENT carries `partId:"-1"`). It is required in the protocol type, but **on real machines there exists a COMPONENT with the whole key missing**, so treat it as nullable when reading. The value is a **primitive id** (the `id` of the `PART` row); real-machine values such as `-1`, `TPS16417DRCR.1` — for the form of an id pointing to a `PART` row and how to distinguish it, see [TPartId](../REFERENCE/t-part-id.md). |
| x | `number` | ✓ | - | Position X (0.01 inch) |
| y | `number` | ✓ | - | Position Y (0.01 inch) |
| rotation | `number` | ✓ | min: 0, max: 360 | Rotation angle (in degrees, **counter-clockwise positive**): rotates around the position |
| isMirror | `boolean` | ✓ | - | Whether mirrored |
| attrs | `{ DeviceName: string; Devices: string; FootprintName: string; Footprints: string; SymbolName: string; Symbols: string; [key: string]: string }` | ✓ | - | Custom attributes |

## Object Field Members

The following fields are inline objects; their members are defined below:

### `attrs`

Custom attributes

| Member | Type | Required | Description |
|------|------|------|------|
| DeviceName | `string` | ✓ | Currently bound text device (uuid may be null), added in v4; JSON.string serialization of `{ uuid: string; name: string; source: string }` |
| Devices | `string` | ✓ | Alternative devices, added in v4; JSON.string serialization of `{ uuid: string; name: string; source: string }[]` |
| FootprintName | `string` | ✓ | Currently bound text footprint (uuid may be null), added in v4; JSON.string serialization of `{ uuid: string; name: string; source: string }` |
| Footprints | `string` | ✓ | Alternative footprints, added in v4; JSON.string serialization of `{ uuid: string; name: string; source: string }[]` |
| SymbolName | `string` | ✓ | Currently bound text symbol (uuid may be null), added in v4; JSON.string serialization of `{ uuid: string; name: string; source: string }` |
| Symbols | `string` | ✓ | Alternative symbols, added in v4; JSON.string serialization of `{ uuid: string; name: string; source: string }[]` |
| [key: string] | `string` |  | Other custom attributes |

## JSON Schema

→ [View JSON Schema](../../schemas/tm-sch-component.json)

## Validation Rules

| Rule | Level | Description |
|------|------|------|
| required | ERROR | `zIndex`: required field |
| required | ERROR | `partId`: required field |
| required | ERROR | `x`: required field |
| required | ERROR | `y`: required field |
| required | ERROR | `rotation`: required field |
| required | ERROR | `isMirror`: required field |
| required | ERROR | `attrs`: required field |
| enum | ERROR | `yAxisDirection`: allowed values: up, down |
| minimum | ERROR | `rotation`: minimum: 0 |
| maximum | ERROR | `rotation`: maximum: 360 |

### Parent / Child Primitives

This primitive contains the following child primitive types:

- Child primitive types: [TSchAttr](../../primitives/SCH_PAGE/attr.md)
- Reference field in the child: `parentId` (points to the parent id)
- Reference field in the parent: `id`

A COMPONENT can bind multiple ATTRs; the parentId of each ATTR must point to the id of the COMPONENT

## Examples

→ [View example](../../examples/SIMULATION/tm-sch-component.md)

