# TCanvas

> Back to [FOOTPRINT Primitive Index](../../documents/FOOTPRINT.md)

## Definition

Canvas config

**Only one per document** (`type:"CANVAS"`): describes **how to view** this canvas — origin, display unit,
grid and snap sizes, grid type, highlight brightness, layer brightness. It **describes no primitive**
and **does not change the unit convention of primitive data** (see each field for its unit).

⚠️ The most common misuse is using `originX` / `originY` to **translate primitives**: primitives store **absolute coordinates**,
and the origin is merely the shared basis of three things — "grid phase / camera aim point / coordinate display zero"; changing it **does not move primitives**.

⚠️ `unit` **only affects display**, and its values are the **lowercase literals** `mm` / `mil` — writing them in uppercase makes the whole CANVAS
be dropped; likewise the size fields are always mil and do not change with `unit`.

The id is the **fixed singleton name** `"CANVAS"` (for **fixed singleton ids** see [TSingletonElementId](../REFERENCE/t-singleton-element-id.md)).

## Fields

| Field | Type | Required | Constraints | Description |
|------|------|------|------|------|
| originX | `number` | ✓ | - | Canvas origin X: it is **a reference anchor in absolute coordinates**, serving three roles at once — **the phase basis of grid and ruler**, **the point the camera aims at when opening the document**, and **the zero point of coordinates shown in the properties panel** (shown value = primitive coordinate − origin). Unit **mil** (= internal value ×10, same convention as this primitive coordinates; **independent of the `unit` field** — `unit` only affects display). Inside this domain the Y axis points up, so **increasing originY = upward**. ⚠️ **It is never a "translation amount of primitive coordinates"**: primitives store **absolute coordinates**, changing the origin **does not** move primitives (the only thing that moves along is the **hidden attributes** in FOOTPRINT documents, which keep their relative offset). **Do not use originX/originY to translate primitives when reading.** On real devices it is almost always `0` (of 1864 CANVAS records in the local corpus, 1858 are 0). |
| originY | `number` | ✓ | - | Canvas origin Y: meaning, unit and caveats are the same as `originX` (**in this domain Y is up, increasing = upward**). On real devices it is almost always `0`. |
| unit | `string` | ✓ | enum: mm, mil | Display unit. The values are the **lowercase literals `mm` / `mil`**; other values (including uppercase `MM` / `MIL`) cause the whole CANVAS to be dropped — the decoder compares in lowercase, and real samples only have `"mil"` / `"mm"`, none uppercase. **Do not write the enum member name in uppercase.** Note: **it only affects display and does not change the unit convention of any numeric field** — `originX` / `originY`, `gridXSize` / `snapXSize` are always mil in this format and do not change with `unit`. |
| gridXSize | `number` | ✓ | - | Grid size X (**mil**; ×10 on write, ÷10 on read, same convention as this primitive coordinates). ⚠️ **Stored data contains records that do not follow this convention**: among the roughly 250 `unit:"mm"` CANVAS records in the local corpus, `snapXSize` takes forms like `0.03937` / `1.574803` — numerically exactly the result of **writing an mm value as if it were inch** (the writer is not this repo encoder). **Judge such values together with `unit`**; do not blindly read them as mil. |
| gridYSize | `number` | ✓ | - | Grid size Y (**mil**; ×10 on write, ÷10 on read). Same convention and pitfalls as `gridXSize` |
| snapXSize | `number` | ✓ | - | Snap size X (**mil**; ×10 on write, ÷10 on read). Same convention and pitfalls as `gridXSize` |
| snapYSize | `number` | ✓ | - | Snap size Y (**mil**; ×10 on write, ÷10 on read). Same convention and pitfalls as `gridXSize` |
| altSnapXSize | `number` |  | - | Alt snap size X. ⚠️ **Its convention differs from `gridXSize` / `snapXSize`**: it does **no ×10/÷10** on write or read, and its unit is the **display unit** specified by the `unit` field. **Do not compute it with the conversion of the fields above.** ⚠️ **When omitted it falls back to the internal value of that layer `gridXSize` ÷10** (falls back to `gridXSize / 10` when no value is available), which is **inconsistent** with the **original on-disk value used when assigned explicitly**. **Write it explicitly when generating data**; do not rely on the default. |
| altSnapYSize | `number` |  | - | Alt snap size Y. Same convention as `altSnapXSize` (no ×10/÷10, unit follows `unit`; **when omitted it likewise falls back to the internal value of `gridYSize` ÷10**). |
| gridType | [EGridType](../REFERENCE/e-grid-type.md) | ✓ | - | Allowed values: NONE (None), GRID (Grid), OUTLETS (Dot grid) |
| multiGridType | [EGridType](../REFERENCE/e-grid-type.md) | ✓ | - | Allowed values: NONE (None), GRID (Grid), OUTLETS (Dot grid) |
| multiGridRatio | `number` |  | - | Bold grid multiplier. Valid values are ≥ 1; **values below 1 are forced to 5** (`getGridRatio` fallback). Negative values or NaN cause the whole CANVAS to be dropped. |
| highlightValue | `number` | ✓ | - | Highlight brightness value: **a ratio in 0 ~ 0.99** (not a percentage, not 0~100). Values above 0.99 are clamped to 0.99; default 0.5. |
| layerBrightness | [ELayerBrightness](../REFERENCE/e-layer-brightness.md) | ✓ | - | Allowed values: NORMAL (Normal brightness), INACTIVE_GRAY (Inactive layers grayed out), INACTIVE_HIDDEN (Inactive layers hidden) |

## JSON Schema

→ [View JSON Schema](../../schemas/t-canvas.json)

## Validation Rules

| Rule | Level | Description |
|------|------|------|
| required | ERROR | `originX`: required field |
| required | ERROR | `originY`: required field |
| required | ERROR | `unit`: required field |
| required | ERROR | `gridXSize`: required field |
| required | ERROR | `gridYSize`: required field |
| required | ERROR | `snapXSize`: required field |
| required | ERROR | `snapYSize`: required field |
| required | ERROR | `gridType`: required field |
| required | ERROR | `multiGridType`: required field |
| required | ERROR | `highlightValue`: required field |
| required | ERROR | `layerBrightness`: required field |
| enum | ERROR | `unit`: allowed values: mm, mil |
| enum | ERROR | `gridType`: allowed values: NONE, GRID, OUTLETS |
| enum | ERROR | `multiGridType`: allowed values: NONE, GRID, OUTLETS |
| enum | ERROR | `layerBrightness`: allowed values: NORMAL, INACTIVE_GRAY, INACTIVE_HIDDEN |

## Related Primitives

_No related primitives_

## Examples

→ [View example](../../examples/FOOTPRINT/t-canvas.md)

