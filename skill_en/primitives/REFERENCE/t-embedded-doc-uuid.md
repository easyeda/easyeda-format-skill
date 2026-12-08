# TEmbeddedDocUuid

> Back to [REFERENCE Type Index](../../documents/REFERENCE.md)

## Definition

Document uuid — **host-embedded document**

⚠️ **This type is not a format primitive** (this file only describes how ids are written); it
**occupies no data line**, and **no field uses it as a type**.

Shaped like `<host uuid>_<host inner-shell id>` (the host uuid is a [TDocUuid](./t-doc-uuid.md); a **single
underscore**, `_$` never appears).
It is a document derived in place for **a primitive** inside a host document — for example,
when the PCB clones a component into a "custom footprint", the new document's uuid is "the
current PCB's uuid + that component's inner-shell id". The benefit is that the uuid alone
tells you what it hangs off.

## JSON Schema

→ [View JSON Schema](../../schemas/t-embedded-doc-uuid.json)

## Related Primitives

_No related primitives_

## Examples

→ [View example](../../examples/REFERENCE/t-embedded-doc-uuid.md)

