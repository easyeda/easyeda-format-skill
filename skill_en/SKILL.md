---
name: easyeda-format
description: >-
  Generate EasyEDA format data for schematic/PCB/symbol/footprint.
  Reads type definitions and JSON schemas, outputs to format/{type}_{timestamp}.txt.
  Trigger: "generate via format", "create component", "draw wire", "add pad",
  "generate bus", "create resistor", "create capacitor", "draw polygon",
  "add text annotation", "generate via", "create rectangle"
when_to_use: Use when you need to generate any EasyEDA format data. This covers schematic primitives (TSchLine, TSchPin, TSchComponent, …), PCB primitives (TPcbVia, TPcbPad, TPcbLine, TPcbPoly, …), panel primitives (TPanelPoly, TPanelString, …), rule primitives (TRuleSelector, TRule, TRuleTemplate, …), metadata (TMFont, TMBlob, TMBoard, …) and the formats of all other type definitions.
argument-hint: <type> [field-values]
allowed-tools: Bash Read Write Edit Glob
license: Apache-2.0
metadata:
  author: EasyEDA
  version: 1.5.0
---

# EasyEDA Format SKILL

---

## ⚠️ Core Workflow (strictly required)

After you generate format data, you **must immediately run the validation script**; only return a result once validation passes.

**Required sequence**:
```
1. Look up docs → 2. Check related primitives → 3. Generate → 4. Validate → 5. Archive
                                                       ↓ on failure
                                              fix and retry (up to 3 times)
```

**Checklist that must be completed after every generation**:
- [ ] Looked up the type name in types-index.md
- [ ] Entered the document layer to understand the domain
- [ ] Entered the primitive layer to read the field definitions and constraints
- [ ] (Optional) Checked the example layer for real data
- [ ] (Optional) Checked the JSON Schema for constraints
- [ ] Checked whether related primitives must be generated
- [ ] Generated the format data (including related primitives, if any)
- [ ] Related-primitive coordinates and parameters were inferred automatically (without asking the user)
- [ ] Ran `node validate.js` on every generated primitive
- [ ] Validation result was `valid: true`
- [ ] If the output is a **complete source file** (multiple atoms / multiple DOCHEAD sections; any extension): ran the standalone validator `node validate-source.js <file> --json` (bundled with this skill) and got `ok: true`
- [ ] Saved the format to a file
- [ ] Returned the full format plus the validation result

> **When writing an eprj3 source file, passing `validate.js` for a single primitive does not mean the whole file passes**: atoms also carry references (e.g. `lineGroup → WIRE/BUS`, `groupId → GROUP`, `PAD_NET → COMPONENT`) and grouping constraints. After generating or editing a complete file you **must** run the standalone validator `node validate-source.js <file> --json` (bundled with this skill, zero-dependency) again; deliver only when `"ok": true` (`--lenient` downgrades missing required fields to warnings, for legacy files only).

---

## Line Data Format

All data is line-oriented; each line has an outer frame and an inner payload:

```
{type, id, ticket}||{actual data}
```

**Line terminator**: every line ends with `|` followed by a newline (LF, **not CRLF**). `||` separates the outer frame from the payload; the trailing `|` + newline is what ends the record. A literal `|` immediately followed by a literal newline must never appear inside the frame or payload (JSON serialization guarantees this).

**Outer frame** (eventual-consistency framework):
- `type`: primitive type name (e.g. LINE, PAD, VIA)
- `id`: unique identifier. Ordinary primitives use 16 random lowercase hex characters (`[0-9a-f]`, 64 random bits); singleton atoms (META / CANVAS / UNIVERSAL, …) use the type name directly; FONT uses the font key and BLOB the content hash
- `ticket`: logical clock (increasing integer). **A DOCHEAD line has no `id`**; its outer frame has only `type` and `ticket` — `ticket` is chosen by the writer, and the eprj3 save path writes it (`ProConsistencyManager` does `JSON.stringify({ type: DOCHEAD, ticket })`, and the parser `ProOuterParser` reads it back)

**Inner payload**: the attribute values of the primitive; each primitive has its own field definition.

### Eventual Consistency (which line wins when data appears multiple times)

Storage is **append-only**: inserts, deletes and updates all append another line, so the same datum appears on multiple lines. The eventual-consistency framework picks the winner as follows:

1. **The key is "document + normalized id"** — `type` **does not** participate; the same id competes on the same chain even if its type changes.
2. Different `ticket` → **keep the line with the larger `ticket`**.
3. Same `ticket` → compare the document head's `client`; **keep the line whose `client` is lexicographically larger**.

> ⚠️ The direction of rule 3 is **"larger wins"**. The old 2.0 spec says "the *smaller* `client` is kept", which is **the opposite of the implementation** (see `compareFn` in `lc-protocol`'s `3.0/consistency/utils/list.ts` and its unit tests). **Do not copy the old spec.**

There is also a **pend / revoke** mechanism that temporarily overrides the above (when the same `(client, ticket)` matches, only the pend flag is toggled without overwriting with the new value; `revoke` can make a smaller-ticket decided node take effect again). That is the internal state of collaborative editing and is irrelevant when generating static format data.

### How Deletion Is Expressed

- **Delete one atom**: append another line and set the **inner payload to the empty string** — `{"type":"…","id":"…","ticket":N}||` (nothing after `||`). This is **not** removing the line from the log.
- **Delete a document**: write a `{"type":"DELETE_DOC","ticket":N}||{"isDelete":true}` line. It only **adds a deletion marker**; the original document data stays in the log and is therefore **undoable** (overwrite with `{"isDelete":false}`).
- ⚠️ **The two deletion payloads are not interchangeable**; give the right one per type:
  - `DELETE_DOC` with an empty string ⇒ judged "not deleted" and **resurrects** the deleted document; it wants `{"isDelete":true}` / `{"isDelete":false}`.
  - `META` must **never** take an empty string — consumers read `dataObj.title` directly; a null parsed from the empty string throws and aborts the whole replay. Delete META via `DELETE_DOC`.
  - An empty string **is** the correct payload for `INSTANCE_ATTR` (its meaning is "remove this attribute").

## ⚠️ Type Names and Document-Type Prefixes (required for validation)

**The same primitive name has a different schema under different document types**: `LINE` is a "wire" on a schematic page (with lineGroup/strokeColor…) but a "track" on a PCB (with netName/layerId/width…). The validator must know which document type applies, or it picks the wrong schema — showing up as "a pile of missing fields you do not need" or "the error that should be reported is not".

**Option 1 (recommended)**: validate with a `<DOCTYPE>_<PRIMITIVE>` prefixed name:

```bash
node validate.js PCB_LINE '{"netName":"+5V",...}'
node validate.js PANEL_POLY '{...}'
node validate.js BOARD_META '{"title":"Board1",...}'
```

**Option 2**: pass `--doc` to name the document type explicitly (clearer with bare names):

```bash
node validate.js LINE '{"netName":"+5V",...}' --doc PCB
```

**Option 3**: use a bare name — it resolves by the priority `SCH_PAGE > SCH > SYMBOL > PCB > others`, so **across document types the result is not what you want**; it is only reliable for schematic-family documents.

Common mapping (see `TYPE_MAP` in `validate.js` for the full list):

| Document type | Wire / track | Polygon | Component | Arc | Metadata | Canvas |
|---------------|--------------|---------|-----------|-----|----------|--------|
| SCH_PAGE / SYMBOL | SCH_PAGE_LINE | SCH_PAGE_POLY | SCH_PAGE_COMPONENT | SCH_PAGE_ARC | SCH_PAGE_META | SCH_PAGE_CANVAS |
| PCB / FOOTPRINT | PCB_LINE | PCB_POLY | PCB_COMPONENT | PCB_ARC | PCB_META | PCB_CANVAS |
| PANEL / PANEL_LIB | PANEL_AUXLINE | PANEL_POLY | — | — | PANEL_META | PANEL_CANVAS |
| SIMULATION | SIMULATION_LINE | SIMULATION_POLY | SIMULATION_COMPONENT | SIMULATION_ARC | SIMULATION_META | SIMULATION_CANVAS |
| BOARD / CONFIG / DEVICE / SCH / SIMULATION_SCH | — | — | — | — | BOARD_META / CONFIG_META / SCH_META / SIMULATION_SCH_META … | — |

## Required Format: DOCHEAD and CANVAS

**Important**: when generating the format of any primitive you **must** start with **DOCHEAD**; the order is DOCHEAD → CANVAS → other primitives. **CANVAS exists only for document types that have a canvas** (SCH_PAGE / SYMBOL / SIMULATION / PCB / FOOTPRINT / PANEL / PANEL_LIB, see the table below); FONT / BLOB / CONFIG / BOARD / DEVICE / SCH / SIMULATION_SCH have no CANVAS — do not add one.

### DOCHEAD (document head)

DOCHEAD is the first line of every document and defines its type and metadata.

**Format**:
```
{"type":"DOCHEAD","ticket":1}||{docType, client, uuid, updateTime, version}
```

**Fields**:
| Field | Type | Required | Description |
|-------|------|----------|-------------|
| docType | string | ✓ | document type, e.g. `SCH_PAGE`, `PCB`, `SYMBOL`, `FOOTPRINT` |
| client | string | ✓ | client id - **16 random lowercase hex characters** (e.g. `1f0f511a4641034c`); may be user-specified, otherwise inferred by the AI |
| uuid | string | ✓ | document unique id - **16 random lowercase hex characters**; may be user-specified, otherwise inferred by the AI |
| updateTime | number | - | update timestamp (ms) - may be user-specified, otherwise inferred by the AI (current time) |
| version | string | - | version number - may be user-specified, otherwise inferred by the AI (usually equal to updateTime) |

**User-supplied field rules**:
- If the user supplies `client`, `uuid`, `updateTime` or `version` in the request, use it (`client` / `uuid` must still be 16 random lowercase hex characters)
- If not supplied, the AI infers reasonable defaults:
  - `client`: generate 16 random lowercase hex characters
  - `uuid`: generate 16 random lowercase hex characters
  - `updateTime`: use the current timestamp (ms)
  - `version`: same as `updateTime`

**Example (SCH_PAGE)**:
```json
{"type":"DOCHEAD","ticket":1}||{"docType":"SCH_PAGE","client":"1f0f511a4641034c","uuid":"81ace96648894616","updateTime":1777537222142,"version":"1777537222142"}|
```

**Example (user-supplied client, still 16 random lowercase hex characters)**:
```json
{"type":"DOCHEAD","ticket":1}||{"docType":"SCH_PAGE","client":"a1b2c3d4e5f60718","uuid":"81ace96648894616","updateTime":1777537222142,"version":"1777537222142"}|
```

**Example (PCB)**:
```json
{"type":"DOCHEAD","ticket":1}||{"docType":"PCB","client":"1f0f511a4641034c","uuid":"81ace96648894616","updateTime":1777537222142,"version":"1777537222142"}|
```

### CANVAS (canvas configuration)

CANVAS is the second line of every document and defines the canvas origin and configuration. Its format differs by document type.

#### SCH_PAGE / SYMBOL canvas (simplified)

**Format**:
```
{"type":"CANVAS","ticket":1,"id":"CANVAS"}||{originX, originY}
```

**Fields**:
| Field | Type | Required | Description |
|-------|------|----------|-------------|
| originX | number | ✓ | canvas origin X |
| originY | number | ✓ | canvas origin Y |

**Example**:
```json
{"type":"CANVAS","ticket":1,"id":"CANVAS"}||{"originX":0,"originY":0}
```

#### PCB / FOOTPRINT canvas (full)

**Format**:
```
{"type":"CANVAS","ticket":1,"id":"CANVAS"}||{originX, originY, unit, gridXSize, gridYSize, ...}
```

**Fields**:
| Field | Type | Required | Description |
|-------|------|----------|-------------|
| originX | number | ✓ | canvas origin X |
| originY | number | ✓ | canvas origin Y |
| unit | string | ✓ | display unit (e.g. "mm", "mil") |
| gridXSize | number | ✓ | grid size X |
| gridYSize | number | ✓ | grid size Y |
| snapXSize | number | ✓ | snap size X |
| snapYSize | number | ✓ | snap size Y |
| altSnapXSize | number | ✓ | Alt snap size X |
| altSnapYSize | number | ✓ | Alt snap size Y |
| gridType | EGridType | ✓ | grid type (e.g. "GRID") |
| multiGridType | EGridType | ✓ | emphasized grid type |
| multiGridRatio | number | ✓ | emphasized grid ratio |
| highlightValue | number | ✓ | highlight brightness |
| layerBrightness | ELayerBrightness | ✓ | layer brightness (e.g. "NORMAL") |

**Example (PCB / FOOTPRINT)**:
```json
{"type":"CANVAS","ticket":1,"id":"CANVAS"}||{"originX":0,"originY":0,"unit":"mm","gridXSize":10,"gridYSize":10,"snapXSize":1,"snapYSize":1,"altSnapXSize":0.1,"altSnapYSize":0.1,"gridType":"NONE","multiGridType":"NONE","multiGridRatio":10,"highlightValue":0.5,"layerBrightness":"NORMAL"}
```

**Example (PANEL / PANEL_LIB, the fields differ completely from the grid canvas above)**:
```json
{"type":"CANVAS","ticket":1,"id":"CANVAS"}||{"material":"acrylic","thickness":"0.8mm","print":"Bottom Side","craft":"Transparent","desc":"","coverColor":"white","width":"393mm","height":"579mm","originX":0,"originY":0,"orderWidth":"393mm","orderHeight":"579mm","backgroundColor":""}
```

### Generation Order and Rules

**Generation order**:
1. DOCHEAD (line 1) - fixed type "DOCHEAD"
2. CANVAS (line 2, **only for the document types listed below**) - fixed ticket 1 and id "CANVAS"
3. Other primitives (from line 3) - ticket increases from 2

**Document type ↔ CANVAS type table**:
| Document type | CANVAS type | CANVAS format | Validation type name |
|---------------|-------------|---------------|----------------------|
| SCH_PAGE | TSchCanvas | simplified (originX, originY only) | SCH_PAGE_CANVAS |
| SYMBOL | TSchCanvas | simplified (originX, originY only) | SYMBOL_CANVAS |
| SIMULATION | TSchCanvas | simplified (originX, originY only) | SIMULATION_CANVAS |
| PCB | TCanvas | full | PCB_CANVAS |
| FOOTPRINT | TCanvas | full | FOOTPRINT_CANVAS |
| PANEL | TPanelCanvas | panel canvas (material/thickness/print/color…) | PANEL_CANVAS |
| PANEL_LIB | TPanelCanvas | panel canvas (material/thickness/print/color…) | PANEL_LIB_CANVAS |

**Document types without CANVAS**: FONT, BLOB, CONFIG, BOARD, DEVICE, SCH, SIMULATION_SCH — these documents have only DOCHEAD + primitives; do not add a CANVAS line.

## LLM Workflow

### Receiving a generation task

When you receive a format-generation request (e.g. "generate a via format", "create a resistor", "draw a wire"):

1. **Understand the request**: identify the primitive type to generate (via/component/wire) and the concrete parameters
2. **Look up the type** (first step, required):
   - Search types-index.md by the user's description (e.g. "via", "component", "wire")
   - Find the type name (e.g. TPcbVia, TSchComponent, TSchLine) and the document-layer path
3. **Load docs progressively** (on demand, to avoid reading too many files at once):
   - Enter the document layer: read the domain doc (e.g. documents/PCB.md)
     → the document layer indexes all primitives of the domain
   - Enter the primitive layer: pick the primitive from the index and read its definition (e.g. primitives/PCB/via.md)
     → the primitive layer holds field definitions, JSON Schema constraints and related-primitive notes
   - (Optional) Enter the example layer: follow the link for real data if needed (e.g. examples/PCB/t-pcb-via.md)
   - (Optional) Check the Schema: the primitive layer links to the JSON Schema; read it on demand
4. **Check related primitives**:
   - Read the "Related primitives" section of the primitive layer (parent/child, container members, embedded structures, references)
   - If related primitives are described, you must generate them too
   - Related-field values must point at the main primitive correctly
   - ⚠️ Do not ask the user: infer related primitives from the main primitive's coordinates and attributes
5. **Generate the format**:
   - Prefer user-supplied field values
   - When not supplied but the field has a default, use the default
   - When there is no default, infer a reasonable value from the document constraints
   - Validate user-supplied attribute values as well (adjust on conflict)
   - Generate related primitives too if needed (one primitive per line)
   - ⚠️ Related-primitive coordinates and parameters are inferred by the AI; do not ask the user
6. **Validate the format**:
   - Run `validate.js` on every generated primitive
   - Both the main primitive and all related primitives must pass
   - **If the output is a complete source file** (multiple atoms / multiple DOCHEAD sections): run the standalone validator `node validate-source.js <file> --json` (bundled with this skill, zero-dependency) and require `ok: true`
7. **Archive**:
   - Once validation passes, save all formats to a file
   - Save one format per file, or several formats in one file

**⚠️ Important**:
- Do not skip the doc lookup; gather enough information before generating!
- When related primitives exist, generate them together — never only the main primitive!
- Related-primitive coordinates and parameters are inferred by the AI; do not ask the user!

### Related-primitive example (DOCHEAD + CANVAS + TBus + LINE + ATTR)

Below is a complete SCH_PAGE file example (every line in the code block can be copied as-is):

It contains the file head, the canvas, the BUS primitive and its related primitives (4 LINE and 1 ATTR):

```json
{"type":"DOCHEAD","ticket":1}||{"docType":"SCH_PAGE","client":"1f0f511a4641034c","uuid":"81ace96648894616","updateTime":1777537222142,"version":"1777537222142"}|
{"type":"CANVAS","ticket":1,"id":"CANVAS"}||{"originX":0,"originY":0}|
{"type":"BUS","ticket":35,"id":"917cf8401f113481"}||{"busEntry":{},"zIndex":6,"groupId":"","locked":false}|
{"type":"LINE","ticket":36,"id":"899f254f57c290ca"}||{"fillColor":null,"fillStyle":null,"strokeColor":null,"strokeStyle":null,"strokeWidth":null,"startX":600,"startY":-570,"endX":680,"endY":-570,"lineGroup":"917cf8401f113481"}|
{"type":"LINE","ticket":37,"id":"0cbf6fa91e809769"}||{"fillColor":null,"fillStyle":null,"strokeColor":null,"strokeStyle":null,"strokeWidth":null,"startX":680,"startY":-570,"endX":680,"endY":-500,"lineGroup":"917cf8401f113481"}|
{"type":"LINE","ticket":38,"id":"133a0ef467701da4"}||{"fillColor":null,"fillStyle":null,"strokeColor":null,"strokeStyle":null,"strokeWidth":null,"startX":680,"startY":-500,"endX":505,"endY":-500,"lineGroup":"917cf8401f113481"}|
{"type":"LINE","ticket":39,"id":"e7c73f80b9a41723"}||{"fillColor":null,"fillStyle":null,"strokeColor":null,"strokeStyle":null,"strokeWidth":null,"startX":505,"startY":-500,"endX":505,"endY":-565,"lineGroup":"917cf8401f113481"}|
{"type":"ATTR","ticket":40,"id":"fd36cf31312bbfcd"}||{"x":592.5,"y":-500,"rotation":0,"color":null,"fontFamily":null,"fontSize":null,"fontWeight":null,"italic":null,"underline":null,"align":"LEFT_BOTTOM","value":"BUS[0:5]","keyVisible":false,"valueVisible":true,"key":"NET","fillColor":null,"parentId":"917cf8401f113481","zIndex":4,"groupId":"","locked":false,"strikeout":null}
```

> In the code block above, the trailing `|` on each line is a line separator: every line except the last needs one.

Key points:
- DOCHEAD defines the document type and metadata
- CANVAS defines the canvas origin
- Primitives in the same group reference each other by id: LINE's `lineGroup` and ATTR's `parentId` both point at the BUS id
- Later primitives have a larger ticket
- Each line ends with a `|` separator (except the last)

### 🔍 Validation steps (core workflow)

After generating the format you **must validate immediately**:

**Step 1**: run the validation script
```bash
# Use a "<DOCTYPE>_<PRIMITIVE>" prefixed name (recommended; required for same-name primitives across document types)
node ./validate.js PCB_LINE '{"netName":"+5V",...}'
# Or pass --doc to name the document type
node ./validate.js LINE '{"netName":"+5V",...}' --doc PCB
```

**Step 2**: check the result
```json
{
  "valid": true,
  "errors": []
}
```
- If `valid: true` and `errors: []` → passed; save the format to a file
- If `valid: false` → failed; fix the fields

**Step 3**: save the format to a file (required after validation passes)
```bash
# Save under the format directory
# Format: {outer JSON}||{inner JSON}
# Example: {"type":"LINE","id":"abc123","ticket":0}||{"startX":100,"startY":200}
```
Saving rules:
- Directory: `./format` (next to SKILL.md)
- File name: `{type}_{timestamp}.txt`
- Content: multiple primitive formats separated by newlines, each ending with `|` (except the last)
- Note: the file format is plain text

**Important format rules**:
- Each primitive format string needs a trailing `|` separator (except the last primitive)
- For example, a backtick-wrapped format string needs a trailing | separator
- The last primitive format string needs **no** trailing `|`

**Step 4**: if validation fails
1. Parse the error messages in the `errors` array
2. Fix the field indicated by `field` and `message`
3. Re-run the validation script
4. Retry at most 3 times

⚠️ **Important**: do not skip the validation and saving steps; do not assume the result is correct!

**Validation command example**:
```bash
node ./validate.js FONT '{"width":50,"height":40,"path":[[2,5,"L",2,35,48,35,48,5,2,5]]}'
```

## JSON Schemas

- [schemas/](schemas/) - validation schemas directory

