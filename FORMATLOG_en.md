# EasyEDA Pro Format Update Log

This file summarizes the file-format(V3+) changes between generations of EasyEDA Pro.

---

## 2026-12-24

V4 validation relaxation and color-encoding extensions: id hard checks become recommendations, a batch of fields allows null, PCB special colors accept 8-digit hex.

### Hard id checks relaxed to recommendations

- `DOCHEAD.client`, `LINE.lineGroup`, table-cell `id` (both `TTableCell` and `TSchTable.tableCell[]`), and `CONFIG`'s `defaultSheet` used to be hard-validated in the Schema with a 16-hex-character pattern; the pattern is now removed
- New wording for `client`: "a string with no length/charset restriction; **recommended** 16 random lowercase hex characters"
- New wording for `lineGroup`: the recommended form is `TElementId` (16 lowercase hex characters) but it is **not hard-enforced**; an empty string or `null` is allowed, and an id pointing nowhere makes the `LINE` fall back to its default style
- Wording across the corpus is now "16 random lowercase hex characters (`[0-9a-f]`)"; keep writing the recommended form when generating data

### A batch of fields relaxed to nullable (`null` = not set)

- Across 19 schemas, field `type` widened from `"string"` / `"boolean"` / `"number"` to forms like `["string","null"]`; `required` unchanged everywhere
- Schematic side: `ATTR` `value` / `keyVisible` / `valueVisible`, `rotation` on shapes (`null` treated as `0`), fields of `CIRCLE` / `ELLIPSE` / `RECT` / `TEXT` and `FONT_STYLE`
- PCB / panel side: batches of fields in `PAD`, `ATTR`, `IMAGE`, `STRING`, `DIMENSION`, `FILL`, `POLY`, `SHELL_ENTITY`, `PANELIZE` / `PANELIZE_STAMP`, `LAYER_PHYS`, `PAD_NET`, `TM_PCB_COMPONENT` and others
- Enums gained `null` too: the text-alignment `align` enum (nine positions, in `FONT_STYLE.align` and the `text.align` of text primitives) and `SHELL_ENTITY.entityBelong` — `null` means not set / use the default

### PCB special colors accept 8-digit hex (with alpha)

- The `specialColor` family (`NET` / `ATTR` / `DIMENSION` / `FILL` / `IMAGE` / `POLY` / `STRING` / `TM_PCB_COMPONENT`) widened its pattern from `^$|^#RRGGBB$` to `^$|^#RRGGBB$|^#RRGGBBAA$`
- The last two hex digits of `#RRGGBBAA` are alpha; the fields are nullable and `null` means "no special color"

### D3 attribute colors accept color names

- `D3_ATTRIBUTE` `boardColor` / `sprayColor` widened from `^$|^#RRGGBB$` to `^$|^#RRGGBB$|^[A-Za-z]+$`, so a bare color name (like `white` on panel canvases) is now valid

### Panel-side color patterns re-anchored

- The old patterns of `AUXLINE.color`, `PANEL_CANVAS.coverColor` / `backgroundColor`, and the `strokeColor` / `fillColor` of `PANEL_POLY` / `PANEL_STRING` were written as `^(A)|(B)|(C)|$` — the top-level `|$` alternative made them **match any string**, so the check was a no-op
- They are now rewritten properly anchored as `^$|^A$|^B$|^C$`; the allowed value set is unchanged (empty string / `#RRGGBB` / `rgb(...)` / `cmyk(...)`), but validation actually bites — do not rely on junk values passing

### Validators synced

- `validate.js` / `validate-source.js` updated along with the schemas and wording above

---

## 2026-12-04

V4 detail additions: snap scope, degenerate primitives and optional fields.

### Snap Scope

- `TPreference` (the `PREFERENCE` row in PCB / FOOTPRINT) gains an optional `snapScope` field
- Values:
  - `ALL_LAYERS`: objects on any visible layer can be snap targets
  - `CURRENT_LAYER`: only objects on the active layer can be snap targets
- The disk value is the **member string itself**, never a numeric `0` / `1`
- When absent it defaults to `ALL_LAYERS`, matching the editor default
- The enum is exposed as `ESnapScope`

### Degenerate Primitives and Closure Requirements

- The V4 decoder handles degenerate geometry by **silently dropping the whole record** (no error, the document continues); the docs now spell this out per type
- PCB `ARC` is dropped when:
  - start and end coincide (a one-arc full circle)
  - `angle` is missing / non-finite, or within `0.01°` of 0 or 360
  - the two-point radius is ≤ 0 or > `1e6`
  - the center is non-finite
  - key fields are missing
  - any coordinate has an absolute value > `1e15`
- PCB `LINE` is dropped when its endpoints are less than about `0.1` mil apart, or `width ≤ 0`
- Text is dropped when PCB `STRING.text` or schematic `TEXT.value` is an empty string
- `ARC` / `CARC` instructions inside `POLY` are more forgiving: an `angle` of 0 / ±360 only skips that segment and keeps the `POLY`
- Closure-required primitives (`POUR` / `REGION` / `TEARDROP` / `PROHIBITAREA` / `SLOT` / `FPC_STIFFENER` / `D3_*`):
  - dropped whole when the `path` endpoints are more than about `0.1` mil apart or the shape cannot close
- An ordinary-layer `POLY` need not close (except on the board-outline `SHEETFRAME` layer)

### Optional Fields and PRIMITIVE Layer Encoding

- Based on real export corpora, V4 relaxes a set of fields that the decoder **already allowed to be absent** from required to optional, so generated data may omit them:
  - Schematic side: `groupId` (the writer does not emit the key when ungrouped), `locked` (systematically missing in existing exports), `strikeout`, `startShape` / `endShape`
  - PCB / panel side: `VIA.zIndex` (no encoder branch), `unusedInnerLayers`, `propagationDelay`, `zIndex` of `IMAGE` / `REGION` / `SHELL_ENTITY`, `CANVAS.altSnapXSize` / `altSnapYSize` / `multiGridRatio`, several `PREFERENCE` routing options, `PANELIZE`'s mirror / rotation / V-cut fields and `panelizeVersion`, `PANELIZE_SIDE.borderRadius`, `PANEL_CANVAS.backgroundColor`, `PANEL_STRING.italic` / `underline`
- The outer id of the `PRIMITIVE` config row:
  - on write the layer number always goes into the id (`["PRIMITIVE", name, layer]`) and `layerId` is removed from the payload
  - legacy FOOTPRINT files still carry the two-segment id with `layerId` in the payload, so readers must accept both forms
  - deletion tombstones must match the write form exactly

---

## 2026-10-22

V4 detail additions: statistical simulation, holes and slots, multi-part.

### NG_SETTING Simulation Settings Expanded

- The simulation-settings row grows from 5 to 7 fields
- Alongside the three base analyses (AC / DC / TR) it adds two statistical analyses:
  - **Monte Carlo** (`mcSetting`)
  - **worst case** (`wcSetting`)
- A statistical setting carries:
  - `toleranceList`: parameter type `device` / `model`, tolerance kind `percent` / `absolute`, distribution `gaussian` / `uniform`
  - `baseAnalysis`: `transient` / `ac` / `dc`
  - the output variable
  - the expected range / phase
- `currentSetting` grows from 3 to 5 values (adding `MONTE CARLO` / `WORST CASE`)
- `trSetting` gains `calcDcBiasPoint`
- AC / DC / TR each gain an optional `compatMode` (`hsa` / `lta` / `psa` / `ltpsa`)
- The simulation domain as a whole is new in V4; V3 has no counterpart document type

### Hole Definitions and Slot Regions

- V4 abstracts pad openings into `THoleDef`: **not a primitive and not a row of its own** — it is the structure of a pad's `hole` field
- `holeType` is `ROUND` / `RECT` / `SLOT` / `ROUND_RECT`
- `width` / `height` are in mil:
  - for `SLOT`, `width` is the slot length and `height` the hole diameter
  - for `ROUND`, both are the hole diameter
  - both zero means no hole
  - `ROUND_RECT` adds `cornerRadius`
- Pad holes are **normally written only on multi-layer pads** (`layerId` 12)
- Metallization is decided solely by the sibling `plated` (`true` = PTH, `false` = NPTH); vias lack the field and are always plated
- Board-level **slots / board-outline cutouts** have no dedicated primitive:
  - a slot is simply a `FILL` with `layerId` 12 and `fillStyle` `SOLID`, identified by layer number on read
  - non-plated locating holes inside footprints are stored the same way as multi-layer `FILL`s

### Layer-Type Naming Correction

- The Chinese glosses in `e-layer-type` were previously swapped and are corrected in V4:
  - `TOP_SOLDER_MASK` / `BOT_SOLDER_MASK` are **solder mask** layers
  - `TOP_PASTE_MASK` / `BOT_PASTE_MASK` are **paste** (stencil) layers
- Pick values by the English enum name, never by the Chinese gloss

### Multi-Part and Attribute Semantics

- Multi-part symbols:
  - in a SYMBOL document each `PART` row is one part, `title` is the part name, and the row id *is* the `partId`
  - on a sheet a multi-part component becomes several `COMPONENT` rows pointing at the same SYMBOL, sharing a designator, each selecting its part via `partId`
  - all those `COMPONENT` rows must share the same `Unique ID`
  - the editor automatically adds `ATTR.key = "Multi-Part Group"` for grouping
  - the designator displays as `{designator}.{part index}` (index = 1-based position of `partId` among the PART rows)
- In schematic attribute `value`, `~` marks **overline / active-low**:
  - a leading `~` strikes through to end of line
  - a paired `~…~` covers only the enclosed text
  - the raw text stays in `value`
- In PCB `fontFamily`, `default` / `default2` / `Serif` / `Sans Serif` are editor built-ins:
  - stored by name only, without glyph paths
  - do not look for a FONT document or `path`

---

## 2026-09-22

V3 (the lceda-pro-file-format-v3 spec, 2025.10.21) → V4 comparison; the V4 entries were created on 2026-09-22.

### Overall Architecture: mostly unchanged

- Both generations share the same architecture: log-based incremental project storage
- Each line is `{ "type": "...", "id": "...", "ticket": N }||{ inner key-value data }|`:
  - `||` splits the outer eventual-consistency frame from the inner primitive atom
  - lines end with `|`
  - keys are camelCase
- Tie-break rules:
  - the V3 spec says the **smaller** DOCHEAD `client` wins
  - V4 documents the full resolution and **corrects the direction**: the key is "document + normalized id" (`type` excluded), larger `ticket` wins, and on a tie the **lexicographically larger** `client` wins
  - the old 2.0 spec's "smaller wins" is the opposite of the implementation and must not be copied

### Document Head and Edit Head

- In V3 the DOCHEAD carries only `docType` / `uuid` / `client`
- V4 adds `updateTime` (millisecond timestamp) and `version` (usually equal to updateTime)
- Outer frame:
  - V3's example DOCHEAD line is just `{ "type": "DOCHEAD" }` (no ticket at all)
  - V4 writes `{ "type":"DOCHEAD","ticket":1 }` (no id; the ticket is chosen by the writer)
  - V4 constrains `client` / `uuid` to **16 lowercase hex characters**
- V4 introduces a new **EDIT_HEAD** block (`uuid` / `username` / `nickname` / `updateTime`) recording the last editor of a document; no counterpart exists in V3

### Document Types Expanded

- V3 defines 11 docTypes: `PROJECT_CONFIG`, `BOARD`, `SCH`, `SCH_PAGE`, `PCB`, `PANEL`, `SYMBOL`, `FOOTPRINT`, `DEVICE`, `BLOB`, `INSTANCE` (with VARIANT and COMPONENT_GROUP documented separately)
- V4's `t-doc-head` enum grows to **20 values**:
  - `PROJECT_CONFIG` is renamed `CONFIG`
  - added: `EDIT_HEAD`, `PANEL_LIB` (panel library), `FONT`, `VARIANT`, `COMPONENT_GROUP` / `COMPONENT_GROUP_DATA` (component groups and their properties), `SIMULATION` (simulation page), `SIMULATION_SCH` (simulation schematic)

### Canvas

- In both generations CANVAS is a standalone line right after DOCHEAD with largely the same fields:
  - schematic: only `originX` / `originY`
  - PCB: `unit`, grid / snap / alt-snap sizes, `gridType`, `multiGridType` / `multiGridRatio`, etc.
- Differences:
  - V3 **omits the outer id** (singleton row); V4 always writes `"id":"CANVAS"` with `ticket:1`
  - V4 documents the full PCB canvas field set, including `highlightValue` and `layerBrightness`
  - V4's `unit` accepts only lowercase `mm` / `mil` — uppercase values cause the whole CANVAS row to be dropped by the decoder

### Units and Y-Axis Direction

- V3 mandates a **global unit of 0.01 inch** (same for PCB and schematic; the canvas `unit` is display-only)
- V4 switches **PCB coordinates to mil**: grid / snap sizes are stored ×10 on write and ÷10 on read
- The schematic keeps the 0.01-inch scale (not restated in V4 docs, but consistent with example magnitudes and the API units)
- V4 (for the eprj3 folder-based local project format) introduces the **`yAxisDirection`** flag (`up` / `down`):
  - local files are always written with the Y axis pointing up
  - a per-primitive, per-field flip table is provided
  - `rotation`, `isMirror`, `zIndex` and magnitude fields are never flipped
  - V3 has no such mechanism

### Boolean and Color Encoding

- Booleans:
  - V3 specifies `1` / `0` (though its own examples mix in `true` / `false`)
  - V4 unifies on JSON booleans `true` / `false` (enforced by `type: boolean` in the schemas)
- Colors:
  - V3 only allows `"#RRGGBB"` with `""` for transparent
  - V4 adds **`null` meaning "use theme default"** on the schematic side (`""` still means "no fill")
  - V4 accepts `rgb(r,g,b)`, `cmyk(...)`, inline `data:` base64 images and `blob:` external references on the PCB / panel side

### Atom Types and Deletion

- Deletion works the same way:
  - an atom is deleted by setting its inner data to the empty string `||""`
  - a document is deleted by appending a `DELETE_DOC` marker row (`{ "isDelete": true }`)
  - records stay in the log and can be purged by cloning the project
- V4 additionally spells out the pitfalls:
  - `META` must **never** be deleted with an empty string (consumers read `dataObj.title` directly; a null from an empty string throws and aborts the whole replay — use `DELETE_DOC` for META)
  - an empty string **is** the correct payload for `INSTANCE_ATTR` (meaning "remove this attribute")
  - the `DELETE_DOC` payload must be an `isDelete` object (an empty string is judged "not deleted" and would resurrect the document)
- V4 folds `DELETE_DOC` and more control rows into the **`e-atom-type` enum**:
  - already in V3: `META` / `META_CREATE` / `META_MODIFY` / `INSTANCE_ATTR`
  - added in V4: `META_SORT`, `META_Z_INDEX`, `VARIANT_GROUPED`, `GROUP_INDEX`, `GROUP_DATA`, `ELE_PLACEHOLDER`, `META_PLACEHOLDER`, etc., notably expanding the metadata control surface

### Primitive Type Differences

- The outer-type naming style is unchanged (all caps, a few with underscores)
- Key differences:
  - V3 PCB arcs use two outer types, `ARC` (two-point) and `CARC` (center-based); V4 unifies them into a single `ARC` discriminated by the `arcType` field (`DOT` two-point / `CENT` center)
  - the V3 PCB types `ITEM_ORDER`, `CONNECT`, `PROP` and `REUSE_BLOCK` do not appear in V4's `e-pcb-data-type` enum (removed, renamed, or internalized — V4 docs do not say)
  - V4 adds outer types such as `X_NET` / `X_NET_GROUP` (xNet logical length matching) and `D3_ATTRIBUTE` (3D attributes)
  - dimension types are identical in both (`LENGTH` / `RADIUS` / `ANGLE`)

### New Domains: Simulation and Panel Library

- V4 adds two new document domains — **SIMULATION** (simulation page) and **SIMULATION_SCH** (simulation schematic):
  - they reuse the schematic primitive set (BUS, WIRE, PART and the SCH drawing primitives all have examples)
  - a new `tdc-source-data` (simulation source data) primitive is added
- The **PANEL_LIB** (panel library) domain is also completed with its primitives and examples
- In V4 the META row is defined per document type by the `tm-*` schema family (`tm-sheet`, `tm-pcb`, `tm-schematic`, `tm-simulation`, …), while the outer type remains `META`

### Validation Notes

- This repository's `validate.js` maps the full V4 type set
- Because outer names like LINE / POLY / ARC / META resolve to different schemas per document domain, target a schema precisely with:
  - domain-prefixed aliases: `PCB_LINE`, `PANEL_POLY`, `PCB_META`, …
  - lowercase kebab-case schema names: `t-pcb-line`
