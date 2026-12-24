# TD3Attribute

> Back to [FOOTPRINT Primitive Index](../../documents/FOOTPRINT.md)

## Definition

3D right-side panel attributes

**Only one per document** (`type:"D3_ATTRIBUTE"`), corresponding to the group of appearance settings on the **3D view right-side properties panel**:
substrate material and silkscreen process, the three colors board / pad plating / background, layer spread,
and the height of the substrate relative to the shell bottom face.

⚠️ It **is not a primitive**: no layer, no coordinates, and it **does not change any 2D primitive data** — it only affects the 3D-side rendering.
Do not confuse it with [TPcbShell](./shell.md), which describes the solid shell geometry — one is an appearance parameter, the other a shell outline.

The id is the **fixed singleton name** `"D3_ATTRIBUTE"` (for **fixed singleton ids** see [TSingletonElementId](../REFERENCE/t-singleton-element-id.md)).

## Fields

| Field | Type | Required | Constraints | Description |
|------|------|------|------|------|
| materials | `string` | ✓ | - | Substrate material |
| silkTechnology | `string` | ✓ | - | Silkscreen process |
| backgroundColor | `string` | ✓ | pattern: ^$\|^#[0-9A-Fa-f]{6}$ | Background color |
| boardColor | `string` | ✓ | pattern: ^$\|^#[0-9A-Fa-f]{6}$\|^[A-Za-z]+$ | Board color. The value may be a hex color or a color name (e.g. `"blue"`). |
| sprayColor | `string` | ✓ | pattern: ^$\|^#[0-9A-Fa-f]{6}$\|^[A-Za-z]+$ | Pad plating. The value may be a hex color or a color name (e.g. `"gold"`). |
| layerExpose | `number` | ✓ | - | Layer spread |
| substrateHeight | `number` | ✓ | - | Height of the PCB relative to the shell bottom face: **unit mm**. ⚠️ Both read and write **do no ×10 / ÷10 conversion** (encode `D3AttributeEncode` returns as-is, decode `D3AttributeDecode` takes it directly); the on-disk value is the mm value (e.g. `1.6` = 1.6 mm). |

## JSON Schema

→ [View JSON Schema](../../schemas/td3attribute.json)

## Validation Rules

| Rule | Level | Description |
|------|------|------|
| required | ERROR | `materials`: required field |
| required | ERROR | `silkTechnology`: required field |
| required | ERROR | `backgroundColor`: required field |
| required | ERROR | `boardColor`: required field |
| required | ERROR | `sprayColor`: required field |
| required | ERROR | `layerExpose`: required field |
| required | ERROR | `substrateHeight`: required field |
| pattern | ERROR | `backgroundColor`: pattern: ^$\|^#[0-9A-Fa-f]{6}$ |
| pattern | ERROR | `boardColor`: pattern: ^$\|^#[0-9A-Fa-f]{6}$\|^[A-Za-z]+$ |
| pattern | ERROR | `sprayColor`: pattern: ^$\|^#[0-9A-Fa-f]{6}$\|^[A-Za-z]+$ |

## Related Primitives

_No related primitives_

## Examples

→ [View example](../../examples/FOOTPRINT/td3attribute.md)

