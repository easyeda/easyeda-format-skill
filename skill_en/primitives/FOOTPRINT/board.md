# TPcbBoard

> Back to [FOOTPRINT Primitive Index](../../documents/FOOTPRINT.md)

## Definition

Board (board outline)

The **shape of the whole board** in the PCB / footprint domain, one record per line (`type:"BOARD"`):
it gives the board outline, i.e. "what this board looks like".

⚠️ It is a rare **fixed singleton** primitive in this domain: the id is hard-coded to `"BOARD"`, and there is **only one per document**
(refer to [TSingletonElementId](../REFERENCE/t-singleton-element-id.md) for how this kind of id is written).

## Fields

| Field | Type | Required | Constraints | Description |
|------|------|------|------|------|
| path | [TPcbComplexPolygon](../REFERENCE/t-pcb-complex-polygon.md) | ✓ | - | Board outline shape (**complex polygon**, i.e. [TPcbComplexPolygon](../REFERENCE/t-pcb-complex-polygon.md)): each element of the outer array is a subpath, and each element is itself a single polygon ([TPcbSinglePolygon](../REFERENCE/t-pcb-single-polygon.md)). It is read as **[outer contour + inner holes]**, and **only the first subpath is used** (the decoder `finish()` executes `path = path[0]`; later inner holes are currently unused). The id of this primitive is the **fixed singleton name** `"BOARD"` (for **fixed singleton ids** see [TSingletonElementId](../REFERENCE/t-singleton-element-id.md)). |

## JSON Schema

→ [View JSON Schema](../../schemas/t-pcb-board.json)

## Validation Rules

| Rule | Level | Description |
|------|------|------|
| required | ERROR | `path`: required field |

## Related Primitives

_No related primitives_

## Examples

→ [View example](../../examples/FOOTPRINT/t-pcb-board.md)

