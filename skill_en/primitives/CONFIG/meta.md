# TMConfig

> Back to [CONFIG Primitive Index](../../documents/CONFIG.md)

## Definition

Project configuration META type

The META row of the project configuration document (`CONFIG`), one per line (`type:"META"`): carries only the pointer to the **default schematic page**
(`defaultSheet`; an empty string means unset). Together with [TUniversal](./universal.md) in the same document it forms the project settings.

The project configuration document's META row id is the **fixed singleton name** `META` (a **fixed singleton id**; see [TSingletonElementId](../REFERENCE/t-singleton-element-id.md)).

## Fields

| Field | Type | Required | Constraints | Description |
|------|------|------|------|------|
| defaultSheet | `string` | ✓ | pattern: ^$\|^[0-9a-f]{16}$ | Default schematic page ID: **an empty string is valid** (real devices have `{"defaultSheet":""}`, meaning no default page is set) |

## JSON Schema

→ [View JSON Schema](../../schemas/tm-config.json)

## Validation Rules

| Rule | Level | Description |
|------|------|------|
| required | ERROR | `defaultSheet`: required field |
| pattern | ERROR | `defaultSheet`: pattern: ^$\|^[0-9a-f]{16}$ |

## Related Primitives

_No related primitives_

## Examples

→ [View example](../../examples/CONFIG/tm-config.md)

