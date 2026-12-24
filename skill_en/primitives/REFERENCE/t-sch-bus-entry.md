# TSchBusEntry

> Back to [REFERENCE Type Index](../../documents/REFERENCE.md)

## Definition

Bus entry marker

⚠️ **This is an embedded structure, not an independent primitive in the data stream** — it **does not occupy a data row by itself**,
but is written to disk with the BUS row as a **value** of the `TBus.busEntry` map (key is the entry id).
The client only produces the embedded form when writing to disk; the 3.0 decoder also **ignores** a standalone BUSENTRY record.
Therefore **do not generate a separate row for it**.
[Linked add/remove] An entry and its member LINEs and ATTRs belong to the same BUS lifecycle:
when deleting a BUS you must delete its LINEs and ATTRs together (see [TBus](../SCH_PAGE/bus.md) for the BUS row itself).

## Fields

| Field | Type | Required | Constraints | Description |
|------|------|------|------|------|
| groupId | [TElementId](./t-element-id.md) |  | - | Group id; **both "ungrouped" forms mean not grouped**: - **When writing under 3.0 the key does not exist at all**: the writer takes `model.combination?.id`; if ungrouped it is `undefined` and after `JSON.stringify` the whole key is dropped, so consumers must **treat it as an optional key**; - **`""` only appears in 2.0 migration data** (the 2.0 -> 3.0 conversion leg carries it verbatim). => Marked **optional** in the type (`groupId?:`), consistent with the writer "ungrouped produces no such key". |
| locked | `boolean` | ✓ | - | Whether locked. ⚠️ **On the schematic side this is currently only a data field**: pro-sch has no implementation that intercepts drag / delete / resize / reshape based on it (even the "lock / unlock" commands themselves are empty implementations that only publish a property-panel refresh). Those four behavior traits are implemented only on the **PCB / panel** side. When generating data, write this field as usual, but **do not expect the schematic side to forbid operations because of it**. |
| zIndex | `number \| null` | ✓ | - | Stacking order within the same layer: a render sort key; the smaller the value, the lower it is (the format has no height semantics). `null` means unset |
| yAxisDirection | [TYAxisDirection](./ty-axis-direction.md) |  | - | Y-axis direction flag: **carried only by the eprj3 local file format**, stripped when reading from disk. Values: `up` = **Cartesian coordinate system (Y up)**, the coordinates of this row are written accordingly (local files always use it); `down` = **screen coordinate system (Y down)** (the norm of editor internals and the cloud) —**a missing field is equivalent to it**, both are the same thing; under the two coordinate systems the y of the same shape is **the negative of each other**. See [TYAxisDirection](./ty-axis-direction.md) for full semantics. ⚠️ This base class is inherited by multiple primitives, and **the fields flipped differ per primitive** — see [TYAxisDirection](./ty-axis-direction.md) for the full table. Fields directly covered by this base class: `ATTR`/`TEXT`/`PIN`/`COMPONENT` flip `y`; `OBJ`/`TABLE` flip `startY`; `ARC` flips `startY`/`referY`/`endY`; `CIRCLE`/`ELLIPSE` flip `centerY` + embedded `text.y`; `RECT` flips `dotY1`/`dotY2` + `text.y`; `MASK_REGION` flips `dotY1`/`dotY2`; `POLY` flips the `y` of each `points` entry; `BEZIER` flips the odd indices of `controls`. `rotation` / `isMirror` / `zIndex` and all magnitude fields are **not flipped**. |
| order | `number` | ✓ | min: 0 | Order number: the order number within the owning BUS; may be duplicated |
| pointX | `number` | ✓ | - | Endpoint X (0.01 inch) |
| pointY | `number` | ✓ | - | Endpoint Y (0.01 inch) |
| rotation | `number` | ✓ | min: 0, max: 360 | Rotation angle (in degrees, **counter-clockwise positive**): rotates around the endpoint. Values by use are `0` / `90` (0 horizontal, 90 vertical) |

## JSON Schema

→ [View JSON Schema](../../schemas/t-sch-bus-entry.json)

## Validation Rules

| Rule | Level | Description |
|------|------|------|
| required | ERROR | `locked`: required field |
| required | ERROR | `zIndex`: required field |
| required | ERROR | `order`: required field |
| required | ERROR | `pointX`: required field |
| required | ERROR | `pointY`: required field |
| required | ERROR | `rotation`: required field |
| enum | ERROR | `yAxisDirection`: allowed values: up, down |
| minimum | ERROR | `order`: minimum: 0 |
| minimum | ERROR | `rotation`: minimum: 0 |
| maximum | ERROR | `rotation`: maximum: 360 |

### Embedded Structures

This primitive contains the following embedded structures:

- Embedded types: [TSchLine](../../primitives/SCH_PAGE/line.md)
- Field holding the embedded structure: `lineGroup`

An entry is an embedded member of BUS: the lineGroup of each member LINE must point to the id of the owning BUS

## Examples

→ [View example](../../examples/REFERENCE/t-sch-bus-entry.md)

