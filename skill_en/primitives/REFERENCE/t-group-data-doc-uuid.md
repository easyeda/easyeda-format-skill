# TGroupDataDocUuid

> Back to [REFERENCE Type Index](../../documents/REFERENCE.md)

## Definition

Document uuid — **group data document**

⚠️ **This type is not a format primitive** (this file only describes how ids are written); it
**occupies no data line**, and **no field uses it as a type**.

Shaped like `<instancePath>@<groupUuid>` — two segments joined by `@`:

| Segment | What it is | Where the value comes from |
| -- | ------ | -------- |
| **before `@`** | the **instance path** — the identifier described by [TInstanceDocUuid](./t-instance-doc-uuid.md) | the instance page path this group data applies to |
| **after `@`** | the **uuid of the component group document (`COMPONENT_GROUP`)** | a random uuid generated when the component group is created |

One pair = **one instance path × one component group**; used for variants / assembly variants.

## Why it is joined this way

Because the reader must be able to **derive which schematic it belongs to from the document
identifier alone**: `split('@')` to take the component group uuid in the second half, then read
`META.schematicId` of that component group to get the schematic uuid — `.evar` file path parsing
and "whole-file embedding scoped by schematic" both rely on this step.

⚠️ Splitting on `@` is safe: **the instance path in the first half contains no `@`** (it uses
only `_$` and `~`).

## JSON Schema

→ [View JSON Schema](../../schemas/t-group-data-doc-uuid.json)

## Related Primitives

_No related primitives_

## Examples

→ [View example](../../examples/REFERENCE/t-group-data-doc-uuid.md)

