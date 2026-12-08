# TMSchematic

> Back to [SCH Primitive Index](../../documents/SCH.md)

## Definition

Schematic META type

The META row of the schematic document (`SCH`), one per line (`type:"META"`): document name, source, sort,
plus `board` — **which board it hangs under**. A schematic is a container for the hierarchy; under it hang one or more schematic pages.

The schematic document's META row id is the **fixed singleton name** `META` (a **fixed singleton id**; see [TSingletonElementId](../REFERENCE/t-singleton-element-id.md)).

## Fields

| Field | Type | Required | Constraints | Description |
|------|------|------|------|------|
| board | [TDocUuid](../REFERENCE/t-doc-uuid.md) | ✓ | - | Owning board |
| title | `string` | ✓ | - | Document name |
| source | `string` | ✓ | - | Source: `<source-entry uuid>\|<source-project uuid>` two-part form (project library only) Segment 2 is **the source project's uuid** (not an in-library path); **an entry created inside the project is an empty string**. How to use it for lookup: split on `\|` into `[entry uuid, library identifier]`, then use segment 2 as the **`path` (library identifier)** to fetch the entry by segment 1 from that library. |
| zIndex | `number \| null` | ✓ | - | Sort size: **may be `null`** (`null` means "unset", a normal value rather than a missing field) ⚠️ **Write-side difference**: schematic / simulation schematic / PCB / panel write `null` for 0 or default when saving (`zIndex: data.zIndex \|\| null`); only schematic pages and simulation pages pass through as-is. |

## JSON Schema

→ [View JSON Schema](../../schemas/tm-schematic.json)

## Validation Rules

| Rule | Level | Description |
|------|------|------|
| required | ERROR | `board`: required field |
| required | ERROR | `title`: required field |
| required | ERROR | `source`: required field |
| required | ERROR | `zIndex`: required field |

## Related Primitives

_No related primitives_

## Examples

→ [View example](../../examples/SCH/tm-schematic.md)

