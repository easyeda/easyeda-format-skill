# TPartId

> Back to [REFERENCE Type Index](../../documents/REFERENCE.md)

## Definition

PART id — a primitive id pointing at **a `PART` line**

⚠️ **This type is not a format primitive** (this file only describes how ids are written); it
**occupies no data line**.

⚠️ It is **not** a uuid, nor the uuid of a symbol document — it is the `id` of a `PART` line
**inside a symbol document**.

## Same field, two usages (**depending on whether this document is a schematic page or a symbol page**)

- **A component in a schematic page (SCH_PAGE)**: this field points to **another document** —
you must first go to the **symbol document** identified by the component's `key:"Symbol"`
attribute to find the corresponding `PART` line. The schematic page document itself **has no
`PART` line**.
- **A symbol page (SYMBOL) itself**: this field is the `PART` line **in this document** — no
cross-document lookup.

So whether a cross-document lookup is needed depends on **this document's type**, not the field value.

## JSON Schema

→ [View JSON Schema](../../schemas/t-part-id.json)

## Related Primitives

_No related primitives_

## Examples

→ [View example](../../examples/REFERENCE/t-part-id.md)

