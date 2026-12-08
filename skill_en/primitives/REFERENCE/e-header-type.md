# EHeaderType

> Back to [REFERENCE Type Index](../../documents/REFERENCE.md)

## Definition

File header type enum

Originally declared in `type/public.ts`, migrated here on 2026-09-18: the format-skill generator
collects types by glob and does not recurse along imports, so declarations under public.ts were
not picked up (causing DOCHEAD validation to fail as well). public.ts still re-exports them as-is,
so the public API is unchanged. This also replaces the outdated copy in this file that lacked
DOCHEAD / EDIT_HEAD.

## Values

| Value | Type | Description |
|------|------|------|
| `DOCHEAD` | string | Document header identifier |
| `EDIT_HEAD` | string | Edit header identifier |
| `SCH` | string | Schematic |
| `SCH_PAGE` | string | Schematic page |
| `PCB` | string | PCB |
| `PANEL` | string | Panel |
| `PANEL_LIB` | string | Panel library |
| `SYMBOL` | string | Symbol |
| `FOOTPRINT` | string | Footprint |
| `DEVICE` | string | Device |
| `BLOB` | string | Binary data |
| `INSTANCE` | string | Instance attribute |
| `CONFIG` | string | Configuration file |
| `BOARD` | string | Board |
| `FONT` | string | Font |
| `VARIANT` | string | Variant |
| `COMPONENT_GROUP` | string | Component group |
| `COMPONENT_GROUP_DATA` | string | Component group data |
| `SIMULATION` | string | Simulation page |
| `SIMULATION_SCH` | string | Simulation schematic |

## JSON Schema

→ [View JSON Schema](../../schemas/e-header-type.json)

## Related Primitives

_No related primitives_

## Examples

→ [View example](../../examples/REFERENCE/e-header-type.md)

