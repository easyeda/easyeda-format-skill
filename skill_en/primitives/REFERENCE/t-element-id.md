# TElementId

> Back to [REFERENCE Type Index](../../documents/REFERENCE.md)

## Definition

Primitive id (**ordinary form**) — the `id` of one line in this document

⚠️ **This type is not a format primitive** (this file only describes how ids are written); it
**occupies no data line**.

That is the `id` in the line shell `{"type":…,"id":…,"ticket":…}`, **unique within the
document**. Stored when referencing **a line in this document**; use [TDocUuid](./t-doc-uuid.md) to reference
something in **another document**.

## What the ordinary form looks like

**Recommended: 16 random lowercase hex characters** (`[0-9a-f]`, i.e. 64 random bits; not hard-validated; generated when the editor creates a primitive). Real
samples: `"16b7c4a1e9d2b6f8"`, `"8b7c91be5468b266"`, `"31ee47e9fc35d6f0"`.
In the panel domain it **carries an `e` prefix and is 17 characters** (e.g. `"e79b342e010515f9e"`).

## Given an id, how to tell which kind it is

1. **Exactly 16 `[0-9a-f]` characters** (recommended form, randomly generated, not hard-validated; the panel form is `e` + 16) → this type (ordinary form), **most primitives are it**;
2. **Starts with `[`** → **keyed id**, see [TKeyedElementId](./t-keyed-element-id.md);
3. **Is a type name, or contains underscores / uppercase letters** → **fixed singleton id**, see [TSingletonElementId](./t-singleton-element-id.md);
4. **Clearly longer and prefixed by some primitive id** → **composite id** (sub-primitive inside a footprint), see [TCompositeElementId](./t-composite-element-id.md) (its second half has separate semantics, see [TLocalElementId](./t-local-element-id.md)).

⚠️ **Do not treat "16 hex characters" as a validation rule**: ids in 2.0 migrated data are short
strings like `ie0` / `ie1` / `e3`, and fixed-singleton and keyed ids do not match either —
hard-validating legacy data by length or character set will always misfire.

## JSON Schema

→ [View JSON Schema](../../schemas/t-element-id.json)

## Related Primitives

_No related primitives_

## Examples

→ [View example](../../examples/REFERENCE/t-element-id.md)

