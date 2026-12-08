# TMPanelLib

> Back to [PANEL_LIB Primitive Index](../../documents/PANEL_LIB.md)

## Definition

Panel library META type

The META row of the panel library document (`PANEL_LIB`), one per line (`type:"META"`): carries only library entry metadata
(name, library description, category tags) and **has no `source`** — panel library entries do not record a source.

The panel library document's META row id is the **fixed singleton name** `META` (a **fixed singleton id**; see [TSingletonElementId](../REFERENCE/t-singleton-element-id.md)).

## Fields

| Field | Type | Required | Constraints | Description |
|------|------|------|------|------|
| title | `string` | ✓ | - | Name |
| description | `string` | ✓ | - | Library description |
| tags | `string[]` | ✓ | - | Custom category |

## JSON Schema

→ [View JSON Schema](../../schemas/tm-panel-lib.json)

## Validation Rules

| Rule | Level | Description |
|------|------|------|
| required | ERROR | `title`: required field |
| required | ERROR | `description`: required field |
| required | ERROR | `tags`: required field |

## Related Primitives

_No related primitives_

## Examples

→ [View example](../../examples/PANEL_LIB/tm-panel-lib.md)

