# TMBlob

> Back to [BLOB Primitive Index](../../documents/BLOB.md)

## Definition

Binary data META type

[id rule — **content addressing**] id = **hex of `sha256(content)`, 64 characters**;
**the hashed object is the raw `content` (data URL string), not the decoded binary**
(see `sha256Hash(content)`).

From this follow three practical properties:
- **The same content always yields the same id** — the disk never stores the same image twice;
- **Changing one byte changes the id** — to replace an image, write a **new row with a new id**; the old row is deleted like a normal primitive (set to an empty string);
- Other primitives referencing it **store this id**; there are two reference forms: **external link** `blob:<id>`,
or embedding the whole `data:` string **inline** in a field (see the `@pattern` of each primitive's `path` / `fillColor`).

## Fields

| Field | Type | Required | Constraints | Description |
|------|------|------|------|------|
| filename | `string` | ✓ | - | File name |
| content | `string` | ✓ | - | Binary content |

## JSON Schema

→ [View JSON Schema](../../schemas/tm-blob.json)

## Validation Rules

| Rule | Level | Description |
|------|------|------|
| required | ERROR | `filename`: required field |
| required | ERROR | `content`: required field |

## Related Primitives

_No related primitives_

## Examples

→ [View example](../../examples/BLOB/tm-blob.md)

