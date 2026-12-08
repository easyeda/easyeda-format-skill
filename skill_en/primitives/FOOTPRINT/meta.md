# TMFootprint

> Back to [FOOTPRINT Primitive Index](../../documents/FOOTPRINT.md)

## Definition

Footprint META type

The META row of the footprint document (`FOOTPRINT`), one per line (`type:"META"`): metadata of a footprint library entry
(name, library description, category tags, source). Unlike a symbol, a footprint **has no `docType`**.

The footprint document's META row id is the **fixed singleton name** `META` (a **fixed singleton id**; see [TSingletonElementId](../REFERENCE/t-singleton-element-id.md)).

## Fields

| Field | Type | Required | Constraints | Description |
|------|------|------|------|------|
| title | `string` | ✓ | - | Name |
| description | `string` | ✓ | - | Library description |
| tags | `string[]` | ✓ | - | Custom category |
| source | `string` | ✓ | - | Source: `<source-entry uuid>\|<source-project uuid>` two-part form (project library only) Segment 2 is **the source project's uuid** (not an in-library path); **an entry created inside the project is an empty string**. How to use it for lookup: split on `\|` into `[entry uuid, library identifier]`, then use segment 2 as the **`path` (library identifier)** to fetch the entry by segment 1 from that library. |

## JSON Schema

→ [View JSON Schema](../../schemas/tm-footprint.json)

## Validation Rules

| Rule | Level | Description |
|------|------|------|
| required | ERROR | `title`: required field |
| required | ERROR | `description`: required field |
| required | ERROR | `tags`: required field |
| required | ERROR | `source`: required field |

## Related Primitives

_No related primitives_

## Examples

→ [View example](../../examples/FOOTPRINT/tm-footprint.md)

