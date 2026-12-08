# TMBoard

> Back to [BOARD Primitive Index](../../documents/BOARD.md)

## Definition

Board META type

The META row of the board document (`BOARD`), one per line (`type:"META"`): carries only the **board name** and **sort level**.
A board is the unit that groups schematics and PCBs together in a project; it has no parent and no source field itself.

The board document's META row id is the **fixed singleton name** `META` (a **fixed singleton id**; see [TSingletonElementId](../REFERENCE/t-singleton-element-id.md)).

## Fields

| Field | Type | Required | Constraints | Description |
|------|------|------|------|------|
| title | `string` | ✓ | - | Board name |
| zIndex | `number` | ✓ | - | Represents the sort level Boards are recommended to **write a negative number to sink to the bottom** (real devices have `-1`), so this field **has no lower bound**; readers must tolerate `-1`. |

## JSON Schema

→ [View JSON Schema](../../schemas/tm-board.json)

## Validation Rules

| Rule | Level | Description |
|------|------|------|
| required | ERROR | `title`: required field |
| required | ERROR | `zIndex`: required field |

## Related Primitives

_No related primitives_

## Examples

→ [View example](../../examples/BOARD/tm-board.md)

