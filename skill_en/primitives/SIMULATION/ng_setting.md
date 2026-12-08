# TNGSetting

> Back to [SIMULATION Primitive Index](../../documents/SIMULATION.md)

## Definition

Simulation page - simulation settings

**Simulation settings specific to a simulation page**, one row per simulation page (`type:"NG_SETTING"`): collects the parameters of the three basic
analysis types AC / DC / TR, the two statistical analysis settings Monte Carlo (`mcSetting`) and worst-case (`wcSetting`), the currently selected analysis
type (`currentSetting`), and the disabled state of each analysis start button in one place.
The payload has 7 fields: `acSetting` / `dcSetting` / `trSetting` / `mcSetting` / `wcSetting` /
`currentSetting` / `startDisable`.
⚠️ Parameter values are **strings with units** (e.g. `500`, `5G`, `25m`) rather than numbers; the polarity of `dcSetting.sourceStatus`
is also easy to get backwards (see the field description).
The shell `id` is **fixed to the type name `NG_SETTING`** (same as CANVAS), not a random 16-character hexadecimal;
for the form of such fixed singleton ids and how to distinguish them, see [TSingletonElementId](../REFERENCE/t-singleton-element-id.md).

## Fields

| Field | Type | Required | Constraints | Description |
|------|------|------|------|------|
| acSetting | `{ acAnalysisType: TAcAnalysisType; freMult: string; startFrequency: string; stopFrequency: string; compatMode?: TCompatMode }` | ✓ | - | AC analysis settings |
| dcSetting | { dcSourceData1: [TDCSourceData](../REFERENCE/tdc-source-data.md); dcSourceData2: [TDCSourceData](../REFERENCE/tdc-source-data.md); sourceStatus: boolean; compatMode?: TCompatMode } | ✓ | - | DC sweep settings |
| trSetting | `{ timeStep: string; stopTime: string; startTime: string; maxTimeStep: string; calcDcBiasPoint: boolean; compatMode?: TCompatMode }` | ✓ | - | Transient analysis settings |
| mcSetting | `TMCSetting` | ✓ | - | Monte Carlo analysis settings |
| wcSetting | `TWCSetting` | ✓ | - | Worst-case analysis settings |
| currentSetting | `TCurrentSetting` | ✓ | - | Currently selected simulation type (values see TCurrentSetting: AC / DC / TR / MONTE CARLO / WORST CASE) |
| startDisable | `{ [key: string]: boolean }` | ✓ | - | Disabled state of each simulation type start button: key is the simulation type (e.g. `DC` / `AC` / `tr`), value true means that type is forbidden to start |

## Object Field Members

The following fields are inline objects; their members are defined below:

### `acSetting`

AC analysis settings

| Member | Type | Required | Description |
|------|------|------|------|
| acAnalysisType | `TAcAnalysisType` | ✓ | Sweep type: DEC decade / OCT octave / LIN linear |
| freMult | `string` | ✓ | Number of sample points per step (**dimensionless**, used directly as the 2nd parameter of `.ac`), e.g. `10` — with DEC this means 10 points per decade |
| startFrequency | `string` | ✓ | Start frequency: a numeric value with a unit, e.g. `500`, `1k` |
| stopFrequency | `string` | ✓ | Stop frequency: a numeric value with a unit, e.g. `5G` |
| compatMode | `TCompatMode` |  | Compatibility mode |

### `dcSetting`

DC sweep settings

| Member | Type | Required | Description |
|------|------|------|------|
| dcSourceData1 | `TDCSourceData` | ✓ | First sweep source: **when `sourceStatus` is `true` only it is swept**; when `false` it participates in the dual-source nested sweep |
| dcSourceData2 | `TDCSourceData` | ✓ | Second sweep source: participates in the sweep only when `sourceStatus` is `false` (dual-source nesting) |
| sourceStatus | `boolean` | ✓ | ⚠️ **Polarity is easy to get backwards**: `true` => **only `dcSourceData1` is swept** (the command contains only `d1.sourceName` / `startValue` / `stopValue` / `increment`); `false` => **the two sources do a nested sweep** (the command has 8 parameters, concatenating `dcSourceData1` and `dcSourceData2`). Basis: the behavior of the `DC` branch when generating the simulation netlist. |
| compatMode | `TCompatMode` |  | Compatibility mode |

### `trSetting`

Transient analysis settings

| Member | Type | Required | Description |
|------|------|------|------|
| timeStep | `string` | ✓ | Simulation step: a numeric value with a unit, e.g. `5u` |
| stopTime | `string` | ✓ | Stop time: a numeric value with a unit, e.g. `25m` |
| startTime | `string` | ✓ | Start time: a numeric value with a unit, usually `0` |
| maxTimeStep | `string` | ✓ | Maximum step: a numeric value with a unit; empty means unlimited |
| calcDcBiasPoint | `boolean` | ✓ |  |
| compatMode | `TCompatMode` |  | Compatibility mode |

## JSON Schema

→ [View JSON Schema](../../schemas/tng-setting.json)

## Validation Rules

| Rule | Level | Description |
|------|------|------|
| required | ERROR | `acSetting`: required field |
| required | ERROR | `dcSetting`: required field |
| required | ERROR | `trSetting`: required field |
| required | ERROR | `mcSetting`: required field |
| required | ERROR | `wcSetting`: required field |
| required | ERROR | `currentSetting`: required field |
| required | ERROR | `startDisable`: required field |
| enum | ERROR | `currentSetting`: allowed values: AC, DC, TR, MONTE CARLO, WORST CASE |

### Embedded Structures

This primitive contains the following embedded structures:

- Embedded types: [TDCSourceData](../../primitives/REFERENCE/tdc-source-data.md)

## Examples

→ [View example](../../examples/SIMULATION/tng-setting.md)

