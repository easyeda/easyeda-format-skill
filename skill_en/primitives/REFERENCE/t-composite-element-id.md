# TCompositeElementId

> Back to [REFERENCE Type Index](../../documents/REFERENCE.md)

## Definition

Primitive id (**composite**) — `<parent primitive id>` and `<child primitive local id>` concatenated directly

⚠️ **This type is not a format primitive** (this file only describes how ids are written); it
**occupies no data line**, and **no field uses it as a type** — it describes the **line shell's
own `id`** of the **sub-primitives inside a footprint**.

## How it is generated

**`<parent primitive id>` + `<child primitive local id>`, concatenated directly, no separator**:
the child primitive carries its own local id, and when writing the **parent component's id
prefix** is prepended. A real pair: `{"type":"COMPONENT",…,"id":"8b03d289a7c042ac"}` with
`{"type":"ATTR",…,"id":"8b03d289a7c042acbfce15","parentId":"8b03d289a7c042ac"}`.

## Why it is joined this way

The id alone tells you what it hangs off; when the **component id changes, rewrite the whole
thing by prefix**. The cost is that it **cannot be validated by length or character set**: change
the prefix and the whole id changes.

Its **second half** has separate type semantics, see [TLocalElementId](./t-local-element-id.md); an ordinary primitive id
without a parent prefix is the random hex of [TElementId](./t-element-id.md) — do not validate the two together.

## JSON Schema

→ [View JSON Schema](../../schemas/t-composite-element-id.json)

## Related Primitives

_No related primitives_

## Examples

→ [View example](../../examples/REFERENCE/t-composite-element-id.md)

