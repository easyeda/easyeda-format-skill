# TEQLenNetGrpWire

> Back to [SIMULATION_SCH Primitive Index](../../documents/SIMULATION_SCH.md)

## Definition

Equal-length net group (**wire format**)

[Outer data id construction]the id is a **keyed id** — on disk the array string `["EQL_NET_GRP", name]`;
each segment has meaning (same as [TNetClassWire](./net_class.md), see [TKeyedElementId](../REFERENCE/t-keyed-element-id.md)):

- **Segment 1** `"EQL_NET_GRP"` — fixed prefix marking which kind of record this is;
- **Segment 2** — the **equal-length net group's name**, i.e. the name the user gave this group
of nets in the project (the text shown in the properties panel and editable, **not any id**).
It is **not in this type**: when writing it is encoded into the id, and when reading it is
restored from the id into the decoded form's `name`. So **the name is invisible in the payload;
do not think it was omitted**.

## Fields

| Field | Type | Required | Constraints | Description |
|------|------|------|------|------|
| nets | `string[]` | ✓ | - | Net group: array of net names (the value is a net name, not a primitive id) |

## JSON Schema

→ [View JSON Schema](../../schemas/teq-len-net-grp-wire.json)

## Validation Rules

| Rule | Level | Description |
|------|------|------|
| required | ERROR | `nets`: required field |

## Related Primitives

_No related primitives_

## Examples

→ [View example](../../examples/SIMULATION_SCH/teq-len-net-grp-wire.md)

