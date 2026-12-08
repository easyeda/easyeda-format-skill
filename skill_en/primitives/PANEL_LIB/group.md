# TPanelGroup

> Back to [PANEL_LIB Primitive Index](../../documents/PANEL_LIB.md)

## Definition

Panel group control.

[Cascade add/delete · must operate in groups] Panels are **the opposite** of PCB / schematic: **deleting a group also deletes its member primitives and child groups** (only "ungroup" keeps the members).
Also, when a primitive related to a dimension is deleted, the related DIMENSION is deleted along with it —
but **only the LENGTH-* kinds are cascaded** (`LENGTH-CONSTRAINT` / `LENGTH-MEASUREMENT`: they store the two end primitives in `start.id` / `end.id` respectively, so the scan finds them).
⚠️ `RADIUS-MEASUREMENT`'s relation lives on its own `ellipseId` (`relationIds` contains only that ellipse id), **not in that scan** — deleting the ellipse **leaves a dangling radius dimension**, which readers must tolerate.

A group's member primitives and child groups point to this group's [TElementId](../REFERENCE/t-element-id.md), which in panel form is `e` + 16 lowercase hex digits, 17 characters in total.

## Fields

| Field | Type | Required | Constraints | Description |
|------|------|------|------|------|
| parentId | [TElementId](../REFERENCE/t-element-id.md) | ✓ | - | Row identifier of the parent group: **= the shell `id` of some `type:"GROUP"` record**. How to use: pull out the `type:"GROUP"` rows; the one whose `id` equals this field is the parent group. `"0"` or an **empty string** both mean **no parent** (this group is top-level). ⚠️ In the panel domain this field is a **live hierarchy field** (groups can nest, deleting a group cascades the whole subtree). `TSchGroup.parentId` is a same-named but **semantically different reserved slot** (3.0 has no implementation on the SCH side; it is always written as an empty string); **do not apply one domain's semantics to the other**. |
| title | `string` | ✓ | - | Group name; an empty string when unnamed |
| visible | `boolean` | ✓ | - | Whether visible |
| locked | `boolean` | ✓ | - | Whether locked |

## JSON Schema

→ [View JSON Schema](../../schemas/t-panel-group.json)

## Validation Rules

| Rule | Level | Description |
|------|------|------|
| required | ERROR | `parentId`: required field |
| required | ERROR | `title`: required field |
| required | ERROR | `visible`: required field |
| required | ERROR | `locked`: required field |

### Parent / Child Primitives

This primitive contains the following child primitive types:

- Child primitive types: [TPanelGroup](../../primitives/PANEL/group.md)
- Reference field in the child: `parentId` (points to the parent id)
- Reference field in the parent: `id`

GROUP can nest: a child group points to its parent's id via parentId ("0" or an empty string when there is no parent); member primitives in the group point to this group's id via their own groupId

## Examples

→ [View example](../../examples/PANEL_LIB/t-panel-group.md)

