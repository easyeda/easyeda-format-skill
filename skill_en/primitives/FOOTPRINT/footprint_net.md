# TFootprintNetWire

> Back to [FOOTPRINT Primitive Index](../../documents/FOOTPRINT.md)

## Definition

Footprint primitive net mapping, with component + primitive as the unique key

**It is not a primitive on the canvas**, but a mapping table of "**footprint-internal primitives of a component instance ↔ net**",
one record per line (`type:"FOOTPRINT_NET"`).

The key is `componentId` (component row id) + `primitiveId` (the **local** id of the primitive inside the footprint) —
only concatenating the two gives the full id of that primitive (the same concatenation convention as `padId` of [TPadNetWire](./pad_net.md)).

Like [TPadNetWire](./pad_net.md) it is a net mapping table, just with a different object: PAD_NET targets **pads**,
while this type targets **footprint-internal primitives**.

[Outer data id construction]The id is a **keyed id** — on disk it is an array string
`["FOOTPRINT_NET", component id, footprint-internal local id]`; the three segments have meaning (see [TKeyedElementId](../REFERENCE/t-keyed-element-id.md)):
**segment 1** `"FOOTPRINT_NET"` is the fixed prefix; **segments 2, 3** are `componentId` and `primitiveId` respectively.
⚠️ **These two segments exist only in the id and are not written again in the payload** — writing first encodes them into the id and then removes them from the payload;
reading fills them back from the id. **Do not recognize its id as a "16-char hex"; it is a JSON array string**.

## Fields

| Field | Type | Required | Constraints | Description |
|------|------|------|------|------|
| net | `string` | ✓ | - | Net name |

## JSON Schema

→ [View JSON Schema](../../schemas/t-footprint-net-wire.json)

## Validation Rules

| Rule | Level | Description |
|------|------|------|
| required | ERROR | `net`: required field |

## Related Primitives

_No related primitives_

## Examples

→ [View example](../../examples/FOOTPRINT/t-footprint-net-wire.md)

