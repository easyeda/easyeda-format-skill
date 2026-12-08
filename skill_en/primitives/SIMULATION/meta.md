# TMSimulation

> Back to [SIMULATION Primitive Index](../../documents/SIMULATION.md)

## Definition

Simulation page META type

The META row of the simulation page document (`SIMULATION`), one per line (`type:"META"`): document name, source, sort,
plus `docType` (the NGSPICE / SIMULIDE simulator type) and `simSchematic` (**the owning simulation schematic**).
It describes a specific analysis page attached under that simulation schematic.

⚠️ This type's `zIndex` is **passed through as-is**; unlike other documents it does not rewrite 0 / default to `null`.

The simulation page document's META row id is the **fixed singleton name** `META` (a **fixed singleton id**; see [TSingletonElementId](../REFERENCE/t-singleton-element-id.md)).

## Fields

| Field | Type | Required | Constraints | Description |
|------|------|------|------|------|
| docType | `number` | ✓ | - | Document type (value comes from `lc-editor-common`'s `DOCTYPE`) Simulation-page-usable subset: - `8` NGSPICE simulation NGSPICE page - `9` SIMULIDE simulation SIMULIDE page ⚠️ Simulation pages and symbols (`TMSymbol.docType`) **have different usable subsets**; do not apply one to the other. |
| simSchematic | [TDocUuid](../REFERENCE/t-doc-uuid.md) | ✓ | - | Owning simulation schematic |
| title | `string` | ✓ | - | Document name |
| source | `string` | ✓ | - | Source: `<source-entry uuid>\|<source-project uuid>` two-part form (project library only) Segment 2 is **the source project's uuid** (not an in-library path); **an entry created inside the project is an empty string**. How to use it for lookup: split on `\|` into `[entry uuid, library identifier]`, then use segment 2 as the **`path` (library identifier)** to fetch the entry by segment 1 from that library. |
| zIndex | `number \| null` | ✓ | - | Sort size: **may be `null`** (`null` means "unset", a normal value rather than a missing field) ⚠️ **Write-side difference**: schematic / simulation schematic / PCB / panel write `null` for 0 or default when saving (`zIndex: data.zIndex \|\| null`); only schematic pages and simulation pages pass through as-is. |

## JSON Schema

→ [View JSON Schema](../../schemas/tm-simulation.json)

## Validation Rules

| Rule | Level | Description |
|------|------|------|
| required | ERROR | `docType`: required field |
| required | ERROR | `simSchematic`: required field |
| required | ERROR | `title`: required field |
| required | ERROR | `source`: required field |
| required | ERROR | `zIndex`: required field |

## Related Primitives

_No related primitives_

## Examples

→ [View example](../../examples/SIMULATION/tm-simulation.md)

