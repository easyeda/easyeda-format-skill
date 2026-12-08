# TConstantDocUuid

> Back to [REFERENCE Type Index](../../documents/REFERENCE.md)

## Definition

Document uuid — **constant document**

⚠️ **This type is not a format primitive** (this file only describes how ids are written); it
**occupies no data line**, and **no field uses it as a type**.

**The value is the type name itself**, one of `FONT` / `CONFIG` / `BLOB`.
Such a document exists only once per project, so no random uuid is needed to distinguish it —
the type name serves directly as the identifier.

⚠️ **Do not judge it by its characters**: it has none of the `_` / `~` / `@` markers and is not
hex; it can only be recognized by **document type**.

## JSON Schema

→ [View JSON Schema](../../schemas/t-constant-doc-uuid.json)

## Related Primitives

_No related primitives_

## Examples

→ [View example](../../examples/REFERENCE/t-constant-doc-uuid.md)

