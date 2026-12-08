# TPreference

> Back to [FOOTPRINT Primitive Index](../../documents/FOOTPRINT.md)

## Definition

Preference

**Only one per document** (`type:"PREFERENCE"`): remembers the **values and habits** of the user last operation
so the next operation can reuse them — last used track width and via size, routing mode and corner mode, push and path optimization,
auto snap, whether tracks follow footprint movement, unused pad handling, etc.

⚠️ It records the **default values during operation**, **not design constraints** — the real constraints (clearance, width range, etc.)
live in the design-rule set; do not parse this type as rule data.

The id is the **fixed singleton name** `"PREFERENCE"` (for **fixed singleton ids** see [TSingletonElementId](../REFERENCE/t-singleton-element-id.md)).

## Fields

| Field | Type | Required | Constraints | Description |
|------|------|------|------|------|
| startTrackWidthFollowLast | `boolean` | ✓ | - | Whether the initial track width follows the last setting |
| lastTrackWidth | `number` | ✓ | - | Last track width (mil) |
| startViaSizeFollowLast | `boolean` | ✓ | - | Whether the initial via size follows the last setting |
| lastViaInnerDiameter | `number` | ✓ | - | Last via inner diameter (mil) |
| lastViaDiameter | `number` | ✓ | - | Last via outer diameter (mil) |
| snap | `boolean` | ✓ | - | Whether to snap automatically |
| snapScope | [ESnapScope](../REFERENCE/e-snap-scope.md) |  | enum: ALL_LAYERS, CURRENT_LAYER | Allowed values: ALL_LAYERS (All layers: objects on any visible layer can be snap targets), CURRENT_LAYER (Current active layer only: only snap to objects on the current active layer) |
| routingMode | [ERoutingMode](../REFERENCE/e-routing-mode.md) | ✓ | - | Allowed values: NONE (None), PUSH (Push), SURROUND (Surround), OBSTRUCT (Obstruct), SURROUND&PUSH (Surround and push) |
| routingCorner | [ERoutingConner](../REFERENCE/e-routing-conner.md) | ✓ | - | Allowed values: L45 (Line 45 degrees), L90 (Line 90 degrees), L (Free-angle line), R45 (Arc 45 degrees), R90 (Arc 90 degrees), R (Free-angle arc) |
| removeLoop | `boolean` | ✓ | - | Whether routing automatically removes loops |
| rotatingObject | `boolean` | ✓ | - | Whether single-object rotation |
| trackFollow | `boolean \| null` | ✓ | - | Whether tracks follow footprint movement. ⚠️ **In real data `null` is the norm** (project files show `"trackFollow":null` dozens of times, `false` only single digits); `null` means unset and handled by default, so the type is widened to nullable. |
| stretchTrackMinCorner | `number` | ✓ | - | Minimum corner ratio when stretching a track (relative to stroke width) |
| preferenceConfig | `string` | ✓ | - | Source of the layer stackup preference |
| realTimeUpdateUnusedLayers | `boolean` | ✓ | - | Whether to automatically remove unused pads |
| unusedPadRange | [EUnusedPadRange](../REFERENCE/e-unused-pad-range.md) | ✓ | - | Allowed values: ALL (All), PAD (Pads only), VIA (Vias only) |
| pushVia | [EPushViaOptimization](../REFERENCE/e-push-via-optimization.md) |  | - | Allowed values: OPTIMIZA_OPEN (Enabled), OPTIMIZA_NONE (Disabled) |
| pathOptimization4BePushed | [EPathOptimization](../REFERENCE/e-path-optimization.md) | ✓ | - | Allowed values: NONE (None), SINGLE (Single segment), ALL (Full path) |
| currentPathOptimization4BePushed | [ECurrentPathOptimization](../REFERENCE/e-current-path-optimization.md) |  | - | Allowed values: OPTIMIZA_STRONG (Strong optimization), OPTIMIZA_WEAK (Weak optimization), OPTIMIZA_NONE (No optimization) |
| removeCircuitsContainingVias | `boolean` |  | - | Remove loops that contain vias |
| removeAntenna | `boolean` |  | - | Remove antenna |

## JSON Schema

→ [View JSON Schema](../../schemas/t-preference.json)

## Validation Rules

| Rule | Level | Description |
|------|------|------|
| required | ERROR | `startTrackWidthFollowLast`: required field |
| required | ERROR | `lastTrackWidth`: required field |
| required | ERROR | `startViaSizeFollowLast`: required field |
| required | ERROR | `lastViaInnerDiameter`: required field |
| required | ERROR | `lastViaDiameter`: required field |
| required | ERROR | `snap`: required field |
| required | ERROR | `routingMode`: required field |
| required | ERROR | `routingCorner`: required field |
| required | ERROR | `removeLoop`: required field |
| required | ERROR | `rotatingObject`: required field |
| required | ERROR | `trackFollow`: required field |
| required | ERROR | `stretchTrackMinCorner`: required field |
| required | ERROR | `preferenceConfig`: required field |
| required | ERROR | `realTimeUpdateUnusedLayers`: required field |
| required | ERROR | `unusedPadRange`: required field |
| required | ERROR | `pathOptimization4BePushed`: required field |
| enum | ERROR | `snapScope`: allowed values: ALL_LAYERS, CURRENT_LAYER |
| enum | ERROR | `routingMode`: allowed values: NONE, PUSH, SURROUND, OBSTRUCT, SURROUND&PUSH |
| enum | ERROR | `routingCorner`: allowed values: L45, L90, L, R45, R90, R |
| enum | ERROR | `unusedPadRange`: allowed values: ALL, PAD, VIA |
| enum | ERROR | `pushVia`: allowed values: OPTIMIZA_OPEN, OPTIMIZA_NONE |
| enum | ERROR | `pathOptimization4BePushed`: allowed values: NONE, SINGLE, ALL |
| enum | ERROR | `currentPathOptimization4BePushed`: allowed values: OPTIMIZA_STRONG, OPTIMIZA_WEAK, OPTIMIZA_NONE |

## Related Primitives

_No related primitives_

## Examples

→ [View example](../../examples/FOOTPRINT/t-preference.md)

