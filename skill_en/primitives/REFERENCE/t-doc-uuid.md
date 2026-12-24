# TDocUuid

> Back to [REFERENCE Type Index](../../documents/REFERENCE.md)

## Definition

Document uuid — **ordinary document**

⚠️ **This type is not a format primitive** (this file only describes how ids are written),
and it **occupies no data line**.

**Recommended: 16 random lowercase hex characters** (`[0-9a-f]`, i.e. 64 random bits; not hard-validated); randomly generated when the editor creates a document (or
issued by the cloud). Ordinary documents (schematic / schematic page / PCB / panel / symbol /
footprint / device / board …) all use it.
Use it to **fetch that document from the project library / cache**.

⚠️ **Do not confuse it with a primitive id**: a primitive id identifies "one line in a
document", a document uuid identifies "which document".

## JSON Schema

→ [View JSON Schema](../../schemas/t-doc-uuid.json)

## Related Primitives

_No related primitives_

## Examples

→ [View example](../../examples/REFERENCE/t-doc-uuid.md)

