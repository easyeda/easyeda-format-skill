# TPart

> Back to [SIMULATION Primitive Index](../../documents/SIMULATION.md)

## Definition

Part

**The shell id of this row is the `partId`**: `TMSchComponent.partId` must point to it,
used to select a specific part from a multi-part (multi-PART) symbol.
⚠️ **PART rows exist only in SYMBOL documents** — a real-machine SCH document has **not a single PART row**
(only symbol-consistency-manager implements `onPart`). So the `partId` of a schematic-page COMPONENT
points to the PART row in "the **symbol document** identified by its `key:"Symbol"` attribute value"
(in the sample `"Symbol"` -> `412ca47752bc0af4`, which is exactly the document-header uuid of that SYMBOL document containing `{"type":"PART",...,"id":"-1"}`),
**do not look for it in the schematic-page document**.
⚠️ The real-machine payload carries an extra `BBOX` field **outside the type definition** (a pass-through field); **do not treat it as bad data**.
The shell `id` of this row **is the `partId`** (components select a specific part by it).
The current writer generates a **random uuid** (16-character hexadecimal) when creating a new PART row;
short strings like `-1`, `TPS16417DRCR.1` appear in **2.0 migration data** and are not produced by the current write side
— so **do not hard-validate by "16-char hex"**. For the several forms of primitive ids and how to distinguish them, see [TElementId](../REFERENCE/t-element-id.md).
## Multi-part (multi-PART) semantics
**Each PART row in a SYMBOL document = one part of that symbol**; `title` is the part name.
A multi-part device on a schematic page becomes **multiple `COMPONENT` rows**: they point to the same SYMBOL document,
share the same designator, and each selects the PART it wants to display via `partId`.
Multi-part related keys in persisted data:
- `PART.id` — part number, i.e. the value that `COMPONENT.partId` points to
- `PART.title` — part name (2.0 `["PART", "<part name>", ...]` lands here after conversion)
- `ATTR.key = "Multi-Part Group"` — multi-part grouping: parts of the same device take the same value for grouping;
when the designator is cleared and parts can no longer be grouped by designator suffix, this key re-merges the parts of the same device together.
It is automatically added by the schematic editor when placing a multi-part symbol (PART row count > 1); the value may be the empty string.
Multi-part fields on the panel (derived from PART rows, **not** ATTR keys in the file):
- part name `Part Name` — the `title` of the selected PART row
- multi-part index `PartNumber` — the 1-based index of `partId` among PART rows; the designator suffix uses it
- total part count `PartCount` — the number of PART rows
A multi-part device displays its designator on the canvas and the left tree as `{designator}.{multi-part index}`; single-part devices have no suffix.
The `COMPONENT`s of the same multi-part device must also **share the same `Unique ID`**; netlist assignment enforces uniformity when
inconsistency is detected (and logs it), see "Device-identity related keys" of [TSchAttr](./attr.md).

## Fields

| Field | Type | Required | Constraints | Description |
|------|------|------|------|------|
| title | `string` | ✓ | - | Name |
| DeviceName | `{ uuid: string; name: string; source: string }` |  | - | Currently bound device (currently empty and unusable), added in v4. The triples follow the same conventions as `TNameSourceUuid` (`type/public.ts`) — that type cannot be included here (it is outside the format directory, and the format directory cannot import it back without creating a cycle), so the same explanation is expanded in place here. |
| FootprintName | `{ uuid: string; name: string; source: string }` |  | - | Currently bound text footprint (uuid may be null), added in v4. Same triple conventions as above |
| Footprints | `{ uuid: string; name: string; source: string }[]` |  | - | Alternative footprints, added in v4. Same triple conventions as above |

## Object Field Members

The following fields are inline objects; their members are defined below:

### `DeviceName`

Currently bound device (currently empty and unusable), added in v4.
The triples follow the same conventions as `TNameSourceUuid` (`type/public.ts`) —
that type cannot be included here (it is outside the format directory, and the format directory cannot import it back without creating a cycle),
so the same explanation is expanded in place here.

| Member | Type | Required | Description |
|------|------|------|------|
| uuid | `string` | ✓ | Bound uuid (may be null) |
| name | `string` | ✓ | Name |
| source | `string` | ✓ | Source: `<source entry uuid>\|<source project uuid>`, or an empty string (an entry created within the project). ⚠️ The 2nd segment is the **source project uuid** (32-character hexadecimal), **not a path**. |

### `FootprintName`

Currently bound text footprint (uuid may be null), added in v4. Same triple conventions as above

| Member | Type | Required | Description |
|------|------|------|------|
| uuid | `string` | ✓ | Bound uuid (may be null) |
| name | `string` | ✓ | Name |
| source | `string` | ✓ | Source: `<source entry uuid>\|<source project uuid>`, or an empty string (an entry created within the project). ⚠️ The 2nd segment is the **source project uuid** (32-character hexadecimal), **not a path**. |

### `Footprints`

Alternative footprints, added in v4. Same triple conventions as above

| Member | Type | Required | Description |
|------|------|------|------|
| uuid | `string` | ✓ | Bound uuid (may be null) |
| name | `string` | ✓ | Name |
| source | `string` | ✓ | Source: `<source entry uuid>\|<source project uuid>`, or an empty string (an entry created within the project). ⚠️ The 2nd segment is the **source project uuid** (32-character hexadecimal), **not a path**. |

## JSON Schema

→ [View JSON Schema](../../schemas/t-part.json)

## Validation Rules

| Rule | Level | Description |
|------|------|------|
| required | ERROR | `title`: required field |

### Parent / Child Primitives

This primitive contains the following child primitive types:

- Child primitive types: [TMSchComponent](../../primitives/SCH_PAGE/component.md)
- Reference field in the child: `partId` (points to the parent id)
- Reference field in the parent: `id`

A COMPONENT points to the id of some PART via partId (that PART row is in its associated SYMBOL document), used to select a specific part from a multi-part symbol

## Examples

→ [View example](../../examples/SIMULATION/t-part.md)

