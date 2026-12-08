# TNetClassWire

> Back to [SIMULATION_SCH Primitive Index](../../documents/SIMULATION_SCH.md)

## Definition

Net class (**wire format**)

[Outer data id construction]the id is the **array string** `["NET_CLASS", name]`; each segment has meaning:

- **Segment 1** `"NET_CLASS"` — fixed prefix marking which kind of record this is;
- **Segment 2** — the **net class's name**, i.e. the name the user gave this group of nets in
the project (the text shown in the properties panel and editable, **not any id**).
It is **not in this type**: when writing it is encoded into the id, and when reading it is
restored from the id into the decoded form's `name` (see `TNetClass`). So **the name is
invisible in the payload; do not think it was omitted**.

⚠️ It is a **keyed id** — an array string on disk (see [TKeyedElementId](../REFERENCE/t-keyed-element-id.md)); do not validate it as
16 hex characters.

## Fields

| Field | Type | Required | Constraints | Description |
|------|------|------|------|------|
| nets | `string[]` | ✓ | - | Net group: array of net names (the value is a net name, not a primitive id) |

## JSON Schema

→ [View JSON Schema](../../schemas/t-net-class-wire.json)

## Validation Rules

| Rule | Level | Description |
|------|------|------|
| required | ERROR | `nets`: required field |

## Related Primitives

_No related primitives_

## Examples

→ [View example](../../examples/SIMULATION_SCH/t-net-class-wire.md)

