# TKeyedElementId

> Back to [REFERENCE Type Index](../../documents/REFERENCE.md)

## Definition

Primitive id (**keyed**) — a JSON array string on disk, the id carries keys that distinguish records

⚠️ **This type is not a format primitive** (this file only describes how ids are written); it
**occupies no data line**, and **no field uses it as a type** — it describes the **line shell's
own `id`** of those primitives.

## How it is generated

Written as a JSON array string like **`["<type name>", <key 1>, <key 2>…]`** — one document may
have several records of the same type, separated by these keys.

**What each segment is and which fields it is built from is documented in the "outer-id construction"
section of that type itself**, not repeated here.
Currently: `LAYER` / `LAYER_3D` / `LAYER_PHYS` / `LAYER_FILL` / `SILK_OPTS` / `NET` /
`PRIMITIVE` / `POURED` / `RULE` / `RULE_SELECTOR` / `X_NET_GROUP`,
plus the schematic domain's `DIFFERENTIAL_PAIR` / `NET_CLASS` / `EQL_NET_GRP`.

⚠️ **The worst pitfall: some segments have source fields that "only enter the id, not the
payload"** — reading the payload won't show them; you must parse the id to know:
the **layer code** of `LAYER_PHYS` / `LAYER_FILL`, the **rule type and rule name** of `RULE`,
the **selector identifier** of `RULE_SELECTOR`, the **group name** of `X_NET_GROUP`.

⚠️ Because of this, such values **contain `[` / `]` / quotes**, are not hex, and must not be
validated by character set.

## JSON Schema

→ [View JSON Schema](../../schemas/t-keyed-element-id.json)

## Related Primitives

_No related primitives_

## Examples

→ [View example](../../examples/REFERENCE/t-keyed-element-id.md)

