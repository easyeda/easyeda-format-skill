# TPanelCanvas

> Back to [PANEL_LIB Primitive Index](../../documents/PANEL_LIB.md)

## Definition

Editor extra information.

[Common values and default sources] When the document has **no** CANVAS record, the editor fills it from a default table (`pro-panel`'s `DefaultHead`):
`material:'acrylic'`, `thickness:'0.8mm'`, `print:'Bottom Side'`, `craft:'Transparent'`, `coverColor:'white'`, `width:'393mm'`, `height:'579mm'`, `desc:''`.
⚠️ Note that the default `coverColor` is the **string color name `"white"`**, not a color code — readers must not assume this type's fields are always color codes or pure numbers.

This type is a **singleton record** (the row shell's `id` is always `"CANVAS"`), a **fixed singleton id**, see [TSingletonElementId](../REFERENCE/t-singleton-element-id.md).

## Fields

| Field | Type | Required | Constraints | Description |
|------|------|------|------|------|
| originX | `number` | ✓ | - | Canvas origin X: **a reference anchor point in absolute coordinates** — the **phase reference for the grid and rulers**, **the point the view centers on when opening the panel**, and also **the zero point for coordinates shown in the properties panel**. Same convention as primitive coordinates; unit **0.01 inch** (1px at 100DPI). Internally this domain uses the **SVG coordinate system (Y downward)**, and the default origin sits at the **bottom-left corner of the material frame**. ⚠️ **It is not "the translation of primitive coordinates"**: primitive coordinates are **absolute**; changing the origin does not move primitives. Note: this type **does not extend `TPanelBase`**, so the common conventions block there does not cover this type; this type's size fields (width/height/thickness etc.) are expressed as **unit-suffixed strings** instead. |
| originY | `number` | ✓ | - | Canvas origin Y: meaning and unit same as `originX` (**0.01 inch**; internal Y is downward, larger = lower). ⚠️ **One panel document has two serialization paths, and `originY`'s sign is opposite between them**: the 3.0 CANVAS atom is **as-is**; while the **panel 2.0 compressed string** (PANEL_LIB on-disk / import use this path) **negates it on both write and read**. Distinguish which one you have before comparing or converting. Also, **these two keys may not exist at all when a panel is newly created** (`undefined` is dropped as a whole key on write); readers fall back to `0`. |
| width | `string` | ✓ | - | Canvas width: a **unit-suffixed string** (e.g. `"393mm"`), not a pure number |
| height | `string` | ✓ | - | Canvas height: a **unit-suffixed string** (e.g. `"579mm"`), not a pure number |
| material | `string` | ✓ | - | Material |
| thickness | `string` | ✓ | - | Board thickness: a **unit-suffixed string** (e.g. `"0.8mm"`), not a pure number |
| print | `string` | ✓ | - | Print method |
| craft | `string` | ✓ | - | Surface craft |
| desc | `string` | ✓ | - | Description |
| coverColor | `string` | ✓ | pattern: ^$\|^#[0-9A-Fa-f]{6}$\|^rgb\(\d{1,3},\d{1,3},\d{1,3}\)$\|^cmyk\(\d{1,3},\d{1,3},\d{1,3},\d{1,3}\)$\|^[A-Za-z]+$ | Cover color: the default is the **string color name `"white"`** (see the default table at the top of this type), not a color code |
| backgroundColor | `string` |  | pattern: ^$\|^#[0-9A-Fa-f]{6}$\|^rgb\(\d{1,3},\d{1,3},\d{1,3}\)$\|^cmyk\(\d{1,3},\d{1,3},\d{1,3},\d{1,3}\)$ | Background color |
| orderWidth | `string` | ✓ | - | Maximum order board-outline width: a **unit-suffixed string** (e.g. `"393mm"`), derived from the bounding box of the intersection of the board-outline layer and the canvas |
| orderHeight | `string` | ✓ | - | Maximum order board-outline height: a **unit-suffixed string** (e.g. `"579mm"`) |

## JSON Schema

→ [View JSON Schema](../../schemas/t-panel-canvas.json)

## Validation Rules

| Rule | Level | Description |
|------|------|------|
| required | ERROR | `originX`: required field |
| required | ERROR | `originY`: required field |
| required | ERROR | `width`: required field |
| required | ERROR | `height`: required field |
| required | ERROR | `material`: required field |
| required | ERROR | `thickness`: required field |
| required | ERROR | `print`: required field |
| required | ERROR | `craft`: required field |
| required | ERROR | `desc`: required field |
| required | ERROR | `coverColor`: required field |
| required | ERROR | `orderWidth`: required field |
| required | ERROR | `orderHeight`: required field |
| pattern | ERROR | `coverColor`: pattern: ^$\|^#[0-9A-Fa-f]{6}$\|^rgb\(\d{1,3},\d{1,3},\d{1,3}\)$\|^cmyk\(\d{1,3},\d{1,3},\d{1,3},\d{1,3}\)$\|^[A-Za-z]+$ |
| pattern | ERROR | `backgroundColor`: pattern: ^$\|^#[0-9A-Fa-f]{6}$\|^rgb\(\d{1,3},\d{1,3},\d{1,3}\)$\|^cmyk\(\d{1,3},\d{1,3},\d{1,3},\d{1,3}\)$ |

## Related Primitives

_No related primitives_

## Examples

→ [View example](../../examples/PANEL_LIB/t-panel-canvas.md)

