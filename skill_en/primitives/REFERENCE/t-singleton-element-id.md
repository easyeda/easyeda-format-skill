# TSingletonElementId

> Back to [REFERENCE Type Index](../../documents/REFERENCE.md)

## Definition

Primitive id (**fixed singleton**) — a primitive with only one record, its id hard-coded to a name

⚠️ **This type is not a format primitive** (this file only describes how ids are written); it
**occupies no data line**, and **no field uses it as a type** — it describes the **line shell's
own `id`** of those primitives.

## How it is generated

**It is not generated**: such a primitive exists only once per document, so no distinction is
needed; the id is directly the **type name itself, or the type name plus a suffix**, hard-coded
by the writer. So its value is constant in the whole dataset.

## Known values

| id | Who uses it for the line shell | Notes |
| -- | ------------ | ---- |
| `META` | the `META` line of each document | schematic / PCB / panel / symbol / footprint … all use it |
| `CANVAS` | the `CANVAS` line | canvas config for the PCB / footprint / schematic page / symbol domains |
| `BOARD` | the board line | |
| `ACTIVE_LAYER` | the currently active layer | |
| `PREFERENCE` | preferences | |
| `PANELIZE` | panelization settings | |
| `RULE_TEMPLATE` | rule template | differs from the keyed ids of `RULE` / `RULE_SELECTOR` |
| `D3_ATTRIBUTE` | 3D attributes | |
| `UNIVERSAL` | universal settings | only one per project |
| `NG_SETTING` | simulation settings | |

⚠️ **Do not guess it by character set**: it is neither hex nor contains `[`; recognize it only
by **primitive type** — a random-hex ordinary primitive id is a different thing, do not validate
them together.

## JSON Schema

→ [View JSON Schema](../../schemas/t-singleton-element-id.json)

## Related Primitives

_No related primitives_

## Examples

→ [View example](../../examples/REFERENCE/t-singleton-element-id.md)

