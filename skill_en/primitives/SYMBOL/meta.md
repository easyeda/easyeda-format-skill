# TMSymbol

> Back to [SYMBOL Primitive Index](../../documents/SYMBOL.md)

## Definition

Symbol META type

The META row of the symbol document (`SYMBOL`), one per line (`type:"META"`): metadata of a symbol library entry
(name, library description, category tags, source), plus `docType` describing **which kind of symbol this is** —
component / reusable module / net flag / net port / sheet symbol / non-electrical symbol / short symbol.

The symbol document's META row id is the **fixed singleton name** `META` (a **fixed singleton id**; see [TSingletonElementId](../REFERENCE/t-singleton-element-id.md)).

## Fields

| Field | Type | Required | Constraints | Description |
|------|------|------|------|------|
| title | `string` | ✓ | - | Name |
| description | `string` | ✓ | - | Library description |
| tags | `string[]` | ✓ | - | Custom category |
| source | `string` | ✓ | - | Source: `<source-entry uuid>\|<source-project uuid>` two-part form (project library only) Segment 2 is **the source project's uuid** (not an in-library path); **an entry created inside the project is an empty string**. How to use it for lookup: split on `\|` into `[entry uuid, library identifier]`, then use segment 2 as the **`path` (library identifier)** to fetch the entry by segment 1 from that library. |
| docType | `number` | ✓ | - | Library type (value comes from `lc-editor-common`'s `DOCTYPE`) Symbol-usable subset: - `2` PART component - `17` BLOCK_SYMBOL reusable module (block symbol) - `18` NETFLAG net flag - `19` NETPORT net port - `20` SHEET_SYMBOL sheet symbol - `21` NONEELEC_SYMBOL non-electrical symbol - `22` SHORT_SYMBOL short symbol ⚠️ Symbols and simulation pages (`TMSimulation.docType`) **have different usable subsets**; do not apply one to the other. |

## JSON Schema

→ [View JSON Schema](../../schemas/tm-symbol.json)

## Validation Rules

| Rule | Level | Description |
|------|------|------|
| required | ERROR | `title`: required field |
| required | ERROR | `description`: required field |
| required | ERROR | `tags`: required field |
| required | ERROR | `source`: required field |
| required | ERROR | `docType`: required field |

## Related Primitives

_No related primitives_

## Examples

→ [View example](../../examples/SYMBOL/tm-symbol.md)

