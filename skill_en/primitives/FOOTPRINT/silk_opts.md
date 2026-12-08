# TSilkOpts

> Back to [FOOTPRINT Primitive Index](../../documents/FOOTPRINT.md)

## Definition

Silkscreen config

One record per line (`type:"SILK_OPTS"`), giving **per layer** the color scheme of that layer silkscreen: `defaultColor` silkscreen color and
`baseColor` base color.

Its purpose is the **colored silkscreen process** — base color and silkscreen color together determine the two-color effect of that layer silkscreen on the finished product;
monochrome silkscreen does not use it.

[Outer data id construction]The id is an **array string** `["SILK_OPTS", layer code]`; the layer code uses the same layer coding as [TLayerWire](./layer.md) `layerId`.
(An array string is a **keyed id**, see [TKeyedElementId](../REFERENCE/t-keyed-element-id.md).)

## Fields

| Field | Type | Required | Constraints | Description |
|------|------|------|------|------|
| defaultColor | `string` | ✓ | pattern: ^$\|^#[0-9A-Fa-f]{6}$ | Default color |
| baseColor | `string` | ✓ | pattern: ^$\|^#[0-9A-Fa-f]{6}$ | Base color |

## JSON Schema

→ [View JSON Schema](../../schemas/t-silk-opts.json)

## Validation Rules

| Rule | Level | Description |
|------|------|------|
| required | ERROR | `defaultColor`: required field |
| required | ERROR | `baseColor`: required field |
| pattern | ERROR | `defaultColor`: pattern: ^$\|^#[0-9A-Fa-f]{6}$ |
| pattern | ERROR | `baseColor`: pattern: ^$\|^#[0-9A-Fa-f]{6}$ |

## Related Primitives

_No related primitives_

## Examples

→ [View example](../../examples/FOOTPRINT/t-silk-opts.md)

