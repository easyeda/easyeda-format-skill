# TMSimSchematic

> Back to [SIMULATION_SCH Primitive Index](../../documents/SIMULATION_SCH.md)

## Definition

Simulation schematic META type

The META row of the simulation schematic document (`SIMULATION_SCH`), one per line (`type:"META"`): only document name, source and sort,
it points to no parent itself. Its relation to simulation pages is **reverse** — [TMSimulation](../SIMULATION/meta.md)'s `simSchematic` points here.

The simulation schematic document's META row id is the **fixed singleton name** `META` (a **fixed singleton id**; see [TSingletonElementId](../REFERENCE/t-singleton-element-id.md)).

## Fields

| Field | Type | Required | Constraints | Description |
|------|------|------|------|------|
| title | `string` | ✓ | - | Document name |
| source | `string` | ✓ | - | Source: `<source-entry uuid>\|<source-project uuid>` two-part form (project library only) Segment 2 is **the source project's uuid** (not an in-library path); **an entry created inside the project is an empty string**. How to use it for lookup: split on `\|` into `[entry uuid, library identifier]`, then use segment 2 as the **`path` (library identifier)** to fetch the entry by segment 1 from that library. |
| zIndex | `number \| null` | ✓ | - | Sort size: **may be `null`** (`null` means "unset", a normal value rather than a missing field) ⚠️ **Write-side difference**: schematic / simulation schematic / PCB / panel write `null` for 0 or default when saving (`zIndex: data.zIndex \|\| null`); only schematic pages and simulation pages pass through as-is. |

## JSON Schema

→ [View JSON Schema](../../schemas/tm-sim-schematic.json)

## Validation Rules

| Rule | Level | Description |
|------|------|------|
| required | ERROR | `title`: required field |
| required | ERROR | `source`: required field |
| required | ERROR | `zIndex`: required field |

## Related Primitives

_No related primitives_

## Examples

→ [View example](../../examples/SIMULATION_SCH/tm-sim-schematic.md)

