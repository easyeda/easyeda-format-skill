# TMPanel

> Back to [PANEL Primitive Index](../../documents/PANEL.md)

## Definition

Panel META type

The META row of the panel document (`PANEL`), one per line (`type:"META"`): only document name and sort.
A panel is a standalone document; it neither hangs under a board nor records a source (so this type does not inherit `TMDocument`).

The panel document's META row id is the **fixed singleton name** `META` (a **fixed singleton id**; see [TSingletonElementId](../REFERENCE/t-singleton-element-id.md)).

## Fields

| Field | Type | Required | Constraints | Description |
|------|------|------|------|------|
| title | `string` | ✓ | - | Document name |
| zIndex | `number \| null` | ✓ | - | Sort size: **may be `null`** ⚠️ This type **does not inherit `TMDocument`**, so the write-side rule is stated separately here: when writing the panel, 0 or default **is always written as `null`** (`zIndex: data.zIndex \|\| null`), and readers must tolerate `null`; precisely because `null` is the default representation, this field **has no lower bound**. |

## JSON Schema

→ [View JSON Schema](../../schemas/tm-panel.json)

## Validation Rules

| Rule | Level | Description |
|------|------|------|
| required | ERROR | `title`: required field |
| required | ERROR | `zIndex`: required field |

## Related Primitives

_No related primitives_

## Examples

→ [View example](../../examples/PANEL/tm-panel.md)

