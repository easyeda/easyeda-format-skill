# THoleDef

> Back to [REFERENCE Type Index](../../documents/REFERENCE.md)

## Definition

Hole definition; null means no hole

⚠️ **This type is not a primitive and occupies no data row** — it is the structure of the `hole` field of a pad ([TPcbPad](../PCB/pad.md));
there is no "independent hole record" on disk. When reading `hole`, interpret it by the structure below.

⚠️ A hole on a pad **usually appears only on multi-layer pads** (`layerId` is 12): the write side outputs
`hole` only on multi-layer pads, while the read side has no such gate (historical data may have holes on non-multi-layer pads too).
Whether it is a **plated hole** is determined by the pad `plated` field; this type only describes the hole shape and size.

## Fields

| Field | Type | Required | Constraints | Description |
|------|------|------|------|------|
| holeType | [ETHoleType](./et-hole-type.md) | ✓ | - | Allowed values: ROUND (Round hole), RECT (Rectangular hole), SLOT (Slot), ROUND_RECT (Rounded rectangle) |
| width | `number` | ✓ | - | Width: **unit mil**, encoded as `pad.holeLength × 10`. ⚠️ **Do not treat this and `height` as the width/height of the same rectangle**; they are not the same dimension: - `SLOT` (slot): this field is the **slot length**, `height` is the hole aperture (slot length ≥ aperture); - `ROUND` (round hole): **this field equals `height`, both being the hole diameter** — for a round hole `holeLength` is forced to the diameter midway (`holeLength = diameter` when `holeShape == CIRCLE`); in real data round holes only have two forms, "width and height equal" like `33.4646/33.4646` and `0/0`; there is **no** "width 0 while height is the aperture" combination; - **Both `width` and `height` are 0** means the pad has no hole. |
| height | `number` | ✓ | - | Height: **unit mil**, encoded as `pad.holeRadius × 20` (i.e. radius ×2 ×10), i.e. the **hole diameter** |
| cornerRadius | `number` |  | - | Rounded rectangle (`ROUND_RECT`) - corner radius, **unit mil** (encoded as `holeCornerRadius × 10`) |

## JSON Schema

→ [View JSON Schema](../../schemas/t-hole-def.json)

## Validation Rules

| Rule | Level | Description |
|------|------|------|
| required | ERROR | `holeType`: required field |
| required | ERROR | `width`: required field |
| required | ERROR | `height`: required field |
| enum | ERROR | `holeType`: allowed values: ROUND, RECT, SLOT, ROUND_RECT |

## Related Primitives

_No related primitives_

## Examples

→ [View example](../../examples/REFERENCE/t-hole-def.md)

