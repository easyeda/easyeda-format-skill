# TLocalElementId

> Back to [REFERENCE Type Index](../../documents/REFERENCE.md)

## Definition

Local primitive id — **the segment of a composite id after removing the parent prefix**

⚠️ **This type is not a format primitive** (this file only describes how ids are written); it
**occupies no data line**.

Sub-primitives inside a footprint (pads, footprint primitives) are written as two segments on disk:
**parent component id + child primitive local id** — the shell `id` belongs to
[TCompositeElementId](./t-composite-element-id.md), and this type is only its second half. A field storing a local id **cannot
be used to locate on its own**; it must first be **rejoined** with the parent component id in the
same record to be a complete id.

Example: `PAD_NET.padId` / `FOOTPRINT_NET.primitiveId` store the local segment;
the complete id = the `componentId` in the same record + this segment — that is exactly how the
writer strips the parent prefix from the sub-primitive's own id.

## JSON Schema

→ [View JSON Schema](../../schemas/t-local-element-id.json)

## Related Primitives

_No related primitives_

## Examples

→ [View example](../../examples/REFERENCE/t-local-element-id.md)

