# TUniversal

> Back to [CONFIG Primitive Index](../../documents/CONFIG.md)

## Definition

Universal settings

The **universal settings row** in the project configuration document (CONFIG), one per line (`type:"UNIVERSAL"`): the set of global switches in the project —
project library naming, schematic-side net name / wire multiple nets / net flag cross-layer connection / cross-page connection / bus generates net class,
and the three display conventions of "relevance info" (`relevanceDisplayRow` / `relevanceBelongSchPage` / `relevanceLocation`).

A project has only one universal settings row, whose id is the **fixed singleton name** `UNIVERSAL` (a **fixed singleton id**; see [TSingletonElementId](../REFERENCE/t-singleton-element-id.md)).

The last two switches related to non-electrical marks (`nonElectronicAddIntoBom` / `nonElectronicUpdatePcb`) are **optional** fields;
the whole key may be missing on disk, so readers must not treat them as required.

## Fields

| Field | Type | Required | Constraints | Description |
|------|------|------|------|------|
| allowLibRename | `boolean` | ✓ | - | Whether project library duplicate names are allowed |
| defaultNetName | `boolean` | ✓ | - | Schematic - whether to use the default net name |
| wireMultipleNet | `boolean` | ✓ | - | Schematic - whether a wire can belong to multiple nets |
| netFlagCrossLayerConnection | `boolean` | ✓ | - | Schematic - whether net flags connect across layers |
| netLabelCrossPageConnection | `boolean` | ✓ | - | Schematic - whether net labels connect across pages |
| busGenerateNetClass | `boolean` | ✓ | - | Schematic - whether net-flag buses generate net classes |
| relevanceDisplayRow | [ERelevanceDisplayRowType](../REFERENCE/e-relevance-display-row-type.md) | ✓ | - | Allowed values: SINGLE (Single-line display), MULTIPLE (Multi-line display) |
| relevanceBelongSchPage | [ERelevanceBelongSchPage](../REFERENCE/e-relevance-belong-sch-page.md) | ✓ | - | Allowed values: NONE (Do not display), NAME (Name), NUMBER (Number) |
| relevanceLocation | [ERelevanceLocation](../REFERENCE/e-relevance-location.md) | ✓ | - | Allowed values: NONE (Do not display), ZONE (Region) |
| multipartCrossLayer | `boolean` | ✓ | - | Multipart cross-layer |
| nonElectronicAddIntoBom | `boolean` |  | - | Non-electrical mark - allow adding to BOM |
| nonElectronicUpdatePcb | `boolean` |  | - | Non-electrical mark - allow updating PCB |

## JSON Schema

→ [View JSON Schema](../../schemas/t-universal.json)

## Validation Rules

| Rule | Level | Description |
|------|------|------|
| required | ERROR | `allowLibRename`: required field |
| required | ERROR | `defaultNetName`: required field |
| required | ERROR | `wireMultipleNet`: required field |
| required | ERROR | `netFlagCrossLayerConnection`: required field |
| required | ERROR | `netLabelCrossPageConnection`: required field |
| required | ERROR | `busGenerateNetClass`: required field |
| required | ERROR | `relevanceDisplayRow`: required field |
| required | ERROR | `relevanceBelongSchPage`: required field |
| required | ERROR | `relevanceLocation`: required field |
| required | ERROR | `multipartCrossLayer`: required field |
| enum | ERROR | `relevanceDisplayRow`: allowed values: SINGLE, MULTIPLE |
| enum | ERROR | `relevanceBelongSchPage`: allowed values: NONE, NAME, NUMBER |
| enum | ERROR | `relevanceLocation`: allowed values: NONE, ZONE |

## Related Primitives

_No related primitives_

## Examples

→ [View example](../../examples/CONFIG/t-universal.md)

