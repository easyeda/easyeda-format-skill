# TPcbPoured

> Back to [FOOTPRINT Primitive Index](../../documents/FOOTPRINT.md)

## Definition

Pour result

**Why pour results are stored separately**: for a large PCB, recomputing the pour on every open is unrealistic,
so the computed result is cached as a separate document.

Each path segment in the result serves either **fill** or **stroke**:
- **Fill**: generally corresponds to the filled part of a solid fill;
- **Stroke**: generally corresponds to thermal pads, grid pours, and the stroke of solid fills in "manufacturing optimization" mode, etc.

[Outer data id construction]The id is a **keyed id** — on disk it is an array string `["POURED", pour outline id]`,
both segments have meaning (see [TKeyedElementId](../REFERENCE/t-keyed-element-id.md)):
**segment 1** `"POURED"` is the fixed prefix; **segment 2** is **the primitive id of the pour outline (`POUR` row) it belongs to**
(the shell `id` of [TPcbPour](./pour.md), a random hex in the normal form). So every pour result **hangs under its parent POUR**.

[Linked add/delete · must operate as a group]POURED is the **computed result** of POUR ([TPcbPour](./pour.md)), hanging under its parent POUR via the id above:
- **Only write POURED when POUR exists**; **deleting a POUR must delete its POURED too**, otherwise dangling records remain.

## Fields

| Field | Type | Required | Constraints | Description |
|------|------|------|------|------|
| pourFill | `TPourFill[]` | ✓ | - |  |

## JSON Schema

→ [View JSON Schema](../../schemas/t-pcb-poured.json)

## Validation Rules

| Rule | Level | Description |
|------|------|------|
| required | ERROR | `pourFill`: required field |

## Related Primitives

_No related primitives_

## Examples

→ [View example](../../examples/FOOTPRINT/t-pcb-poured.md)

