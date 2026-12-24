# TNet

> Back to [FOOTPRINT Primitive Index](../../documents/FOOTPRINT.md)

## Definition

Config net info

One record per line (`type:"NET"`), the place to attach extra settings **per net name**: net type, special color,
whether to show ratsnest, differential pair, equal-length group.

⚠️ It carries only **net-level extra settings** and **does not describe net connectivity** — which primitives a net connects
is found in each primitive own net name, or in [TPadNetWire](./pad_net.md). And most settings **can be omitted**: `netType` / `specialColor` /
`differentialName` / `equalLengthGroupName` being `null` all mean "not set"; do not treat them as "none".

[Outer data id construction]The id is an **array string** `["NET", net name]`; both segments have meaning:
**segment 1** `"NET"` is the fixed prefix; **segment 2** is **the net name** (e.g. `"GND"`, `"VCC"`),
i.e. the name text of that net in the project, **not the id of any primitive**.
An array string is a **keyed id** (see [TKeyedElementId](../REFERENCE/t-keyed-element-id.md)).

## Fields

| Field | Type | Required | Constraints | Description |
|------|------|------|------|------|
| netType | `string \| null` | ✓ | - | Net type: null means untyped |
| specialColor | `string \| null` | ✓ | pattern: ^$\|^#[0-9A-Fa-f]{6}$\|^#[0-9A-Fa-f]{8}$ | Special color: null means no special color |
| retLine | `boolean` | ✓ | - | Whether to show ratsnest |
| differentialName | `string \| null` | ✓ | - | Differential pair name: null means not a differential pair |
| isPositiveNet | `boolean` | ✓ | - | Whether positive polarity of the differential pair |
| equalLengthGroupName | `string \| null` | ✓ | - | Equal-length group name: null means not an equal-length group |

## JSON Schema

→ [View JSON Schema](../../schemas/t-net.json)

## Validation Rules

| Rule | Level | Description |
|------|------|------|
| required | ERROR | `netType`: required field |
| required | ERROR | `specialColor`: required field |
| required | ERROR | `retLine`: required field |
| required | ERROR | `differentialName`: required field |
| required | ERROR | `isPositiveNet`: required field |
| required | ERROR | `equalLengthGroupName`: required field |
| pattern | ERROR | `specialColor`: pattern: ^$\|^#[0-9A-Fa-f]{6}$\|^#[0-9A-Fa-f]{8}$ |

## Related Primitives

_No related primitives_

## Examples

→ [View example](../../examples/FOOTPRINT/t-net.md)

