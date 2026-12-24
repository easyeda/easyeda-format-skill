# TPadNetWire

> Back to [FOOTPRINT Primitive Index](../../documents/FOOTPRINT.md)

## Definition

Pad instance net mapping

**It is not a primitive on the canvas**, but a mapping table of "**pads of a component instance ↔ net**", one record per line
(`type:"PAD_NET"`): it uses `componentId` (component row id) + `padNum` (pad number) +
`padId` (the local id of the pad inside the footprint) to locate a specific pad, then gives which net it belongs to (`padNet`).

The pin length `padLen` and propagation delay `propagationDelay` are also recorded here, for equal-length / timing analysis.

[Linked add/delete · must operate as a group]It shares one lifecycle with `COMPONENT` and `ATTR`:
**when adding a COMPONENT write its PAD_NET too, and when deleting a COMPONENT delete it too**
(see the description of [TMPcbComponent](./component.md) for details).

[Outer data id construction]The id is a **keyed id** — on disk it is an array string
`["PAD_NET", component id, pad number, footprint-internal local id]`; the four segments have meaning (see [TKeyedElementId](../REFERENCE/t-keyed-element-id.md)):
**segment 1** `"PAD_NET"` is the fixed prefix; **segments 2~4** are `componentId` / `padNum` / `padId`
(`padId` may be an empty string).
⚠️ **These three segments exist only in the id and are not written again in the payload** — writing first encodes them into the id and then removes them from the payload;
reading fills them back from the id. **Do not recognize its id as a "16-char hex"; it is a JSON array string**.

## Fields

| Field | Type | Required | Constraints | Description |
|------|------|------|------|------|
| partitionId | [TElementId](../REFERENCE/t-element-id.md) \| null |  | - | Partition ID; null means no partition: **the value is the shell `id` of the `PARTITION` row** (an element id, not a uuid) |
| padNet | `string` | ✓ | - | Net name |
| padLen | `number \| null` | ✓ | - | Pin length (mil). `null` means unset. |
| propagationDelay | `number \| null` |  | - | Propagation delay, added in 3.3+: **unit ps (picoseconds)**. The contribution of this pad (net node) to the total delay of its net; together with `padLen` it participates in equal-length / timing analysis. Default 0 means no extra delay contribution; `null` means unset. |
| attrsMap | `{ [key: string]: any } \| null` |  | - | Custom attributes. `null` means no custom attributes. |

## JSON Schema

→ [View JSON Schema](../../schemas/t-pad-net-wire.json)

## Validation Rules

| Rule | Level | Description |
|------|------|------|
| required | ERROR | `padNet`: required field |
| required | ERROR | `padLen`: required field |

## Related Primitives

_No related primitives_

## Examples

→ [View example](../../examples/FOOTPRINT/t-pad-net-wire.md)

