# TPcbXNetsGroup

> Back to [FOOTPRINT Primitive Index](../../documents/FOOTPRINT.md)

## Definition

xNet group

[Linked add/delete · must operate as a group]X_NET_GROUP and the X_NET inside it share **the same lifecycle**:
**when adding a group you must write the X_NET inside it too; when deleting X_NET_GROUP you must delete all X_NET in the group too**
(the group can be deleted only after its xNets are cleared), otherwise dangling X_NET remains.

[Outer data id construction]The id is an **array string** `["X_NET_GROUP", group name]`; both segments have meaning (see [TKeyedElementId](../REFERENCE/t-keyed-element-id.md)):
**segment 1** `"X_NET_GROUP"` is the fixed prefix; **segment 2** is **the name of this xNet group**,
i.e. the name the user gives this group of nets in the project (the editable text in the properties panel, **not the id of any row**).
It comes from the field `groupsName` of this type, but **`groupsName` is removed from the payload when writing** (exists only in the id),
and restored from the id when reading; so the payload field table on this page **does not show it — do not think it is missing** (for the same normalization see [TPcbXNets](./x_net.md)).
An array string is a **keyed id** (see [TKeyedElementId](../REFERENCE/t-keyed-element-id.md)).

> The `@docType` / `@primitiveType` tags are declared on the non-exported type `TBaseXNetsGroup`, while the exported in-memory type is `TPcbXNetsGroup`. The fields and JSON Schema on this page describe the **wire format** (that of the tagged type `TBaseXNetsGroup`).

## Fields

| Field | Type | Required | Constraints | Description |
|------|------|------|------|------|
| netLengthPhysic | `string` | ✓ | - | Net length rule --- corresponds to the group |
| netLengthTolerancePhysics | `string` | ✓ | - | Net length tolerance rule --- corresponds to the group |
| targetNet | `string` | ✓ | - | Target net |

## JSON Schema

→ [View JSON Schema](../../schemas/t-base-x-nets-group.json)

## Validation Rules

| Rule | Level | Description |
|------|------|------|
| required | ERROR | `netLengthPhysic`: required field |
| required | ERROR | `netLengthTolerancePhysics`: required field |
| required | ERROR | `targetNet`: required field |

## Related Primitives

_No related primitives_

## Examples

→ [View example](../../examples/FOOTPRINT/t-pcb-x-nets-group.md)

