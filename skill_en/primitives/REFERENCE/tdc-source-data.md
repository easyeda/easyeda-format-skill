# TDCSourceData

> Back to [REFERENCE Type Index](../../documents/REFERENCE.md)

## Definition

Simulation page - simulation setting source data

Note: this is an **embedded structure**, not an independent primitive in the data stream (written to disk with the `dcSetting.dcSourceData1/2`
fields of `NG_SETTING`), so no primitiveType tag is declared here.

## Fields

| Field | Type | Required | Constraints | Description |
|------|------|------|------|------|
| sourceName | `string` | ✓ | - | Sweep source name: the name of the swept independent source in the netlist |
| startValue | `string` | ✓ | - | Sweep start value: a numeric value with a unit, e.g. `0`, `1m` |
| stopValue | `string` | ✓ | - | Sweep stop value: a numeric value with a unit |
| increment | `string` | ✓ | - | Iteration step: a numeric value with a unit |

## JSON Schema

→ [View JSON Schema](../../schemas/tdc-source-data.json)

## Validation Rules

| Rule | Level | Description |
|------|------|------|
| required | ERROR | `sourceName`: required field |
| required | ERROR | `startValue`: required field |
| required | ERROR | `stopValue`: required field |
| required | ERROR | `increment`: required field |

## Related Primitives

_No related primitives_

## Examples

→ [View example](../../examples/REFERENCE/tdc-source-data.md)

