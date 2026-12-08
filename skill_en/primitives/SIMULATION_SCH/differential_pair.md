# TDifferentialPairWire

> Back to [SIMULATION_SCH Primitive Index](../../documents/SIMULATION_SCH.md)

## Definition

Differential pair

Note: the "differential pair group" reuses this type, with **the on-disk payload containing
only `positiveNet` / `negativeNet`** (a differential pair group record has both fields as empty
strings).

Keep the two levels distinct, do not conflate them:
- **[Outer data id construction]on-disk id** = `["DIFFERENTIAL_PAIR", name]`, each of the two segments has meaning:
**Segment 1** `"DIFFERENTIAL_PAIR"` is a fixed prefix; **segment 2** is the **differential pair's name**,
i.e. the name the user gave this pair of nets in the project (the text shown in the properties
panel and editable, **not any id**).
This is a **keyed id** (an array string on disk, distinguishing multiple records of the same type
by key, see [TKeyedElementId](../REFERENCE/t-keyed-element-id.md)); when it has a parent (belongs to a differential pair group), the
id **appends a third segment = that differential pair group's name**:
`["DIFFERENTIAL_PAIR", name, groupName]`.
- **On-disk payload** = `{ positiveNet, negativeNet }`; **the writer contains no `name` and no
`parentName`** (`parentName` also goes only into the id).

## Fields

| Field | Type | Required | Constraints | Description |
|------|------|------|------|------|
| negativeNet | `string` | ✓ | - | Negative net: net name (not a primitive id). **Empty string in a "differential pair group" record** |
| positiveNet | `string` | ✓ | - | Positive net: net name (not a primitive id). **Empty string in a "differential pair group" record** |

## JSON Schema

→ [View JSON Schema](../../schemas/t-differential-pair-wire.json)

## Validation Rules

| Rule | Level | Description |
|------|------|------|
| required | ERROR | `negativeNet`: required field |
| required | ERROR | `positiveNet`: required field |

## Related Primitives

_No related primitives_

## Examples

→ [View example](../../examples/SIMULATION_SCH/t-differential-pair-wire.md)

