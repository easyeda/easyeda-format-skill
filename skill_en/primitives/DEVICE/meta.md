# TMDevice

> Back to [DEVICE Primitive Index](../../documents/DEVICE.md)

## Definition

Device META type

The META row of the device document (`DEVICE`), one per line (`type:"META"`): metadata of a device library entry —
name, category tags, images, and a **free key-value attribute table** `attributes` (design attributes such as Value / Manufacturer live here).
Among the META of all document kinds, only the device carries this free attribute table.

The device document's META row id is the **fixed singleton name** `META` (a **fixed singleton id**; see [TSingletonElementId](../REFERENCE/t-singleton-element-id.md)).

## Fields

| Field | Type | Required | Constraints | Description |
|------|------|------|------|------|
| title | `string` | ✓ | - | Name |
| source | `string` | ✓ | - | Source: `<source-entry uuid>\|<source-project uuid>` two-part form (project library only) Segment 1 is the entry's uuid in the source project, segment 2 is **the source project's uuid** (real devices look like `"2eb7b89d891135ec\|bac6e37798284239bedae653a8874016"`). **An entry created inside the project is an empty string**. How to use it for lookup: split on `\|` into `[entry uuid, library identifier]`, then use segment 2 as the **`path` (library identifier)** to fetch the entry by segment 1 from that library — segment 2 **is not a file path**. |
| tags | `string[]` | ✓ | - | Custom category |
| images | `string[]` | ✓ | - | Image link |
| attributes | `{ [key: string]: string }` | ✓ | - | Attributes |

## JSON Schema

→ [View JSON Schema](../../schemas/tm-device.json)

## Validation Rules

| Rule | Level | Description |
|------|------|------|
| required | ERROR | `title`: required field |
| required | ERROR | `source`: required field |
| required | ERROR | `tags`: required field |
| required | ERROR | `images`: required field |
| required | ERROR | `attributes`: required field |

## Related Primitives

_No related primitives_

## Examples

→ [View example](../../examples/DEVICE/tm-device.md)

