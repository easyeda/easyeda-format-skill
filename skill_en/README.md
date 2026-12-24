# EasyEDA Format Skill

# English

An EasyEDA (JLCEDA) format data generation skill for AI agents such as Claude Code.

It generates schematic / PCB / symbol / footprint data conforming to the EasyEDA format from type definitions and JSON Schemas, with a built-in validation script to guarantee correct output.

## Features

- **Full domain coverage**: 14 document domains including schematic (SCH_PAGE / SYMBOL), PCB (PCB / FOOTPRINT), panels (PANEL / PANEL_LIB), simulation (SIMULATION / SIMULATION_SCH), fonts, rules, and metadata
- **Progressive context loading**: type index → document layer → primitive layer → examples / JSON Schema, loaded on demand to avoid context explosion
- **Automatic related primitives**: related primitives (parent-child, container members, embedded structures, references) are inferred together with the main primitive — no user intervention needed
- **Mandatory validation**: every generation must be validated with `validate.js`; results may only be returned when `valid: true`
- **Whole-file validation**: after generating or editing a complete eprj3 source text file (any extension), run `node validate-source.js <file>` to check structure, JSON, document headers, required fields, cross-atom references and grouping (zero-dependency)
- **Document-type-aware type names**: `LINE` is a wire in SCH_PAGE but a track in PCB — validate with a `<DOCTYPE>_<PRIMITIVE>` prefixed name or `--doc`
- **Automatic archiving**: validated results are saved to `format/{type}_{timestamp}.txt`

## Directory Structure

```
easyeda-format/
├── SKILL.md            # Main skill document (core workflow, line data format, LLM workflow)
├── README.md           # This file
├── types-index.md      # Index of all primitive types (Chinese name → type name → document path)
├── validate.js         # Format validation script (based on ajv)
├── validate-source.js  # Whole-file validator for complete eprj3 source text files (any extension, zero-dependency, CJS)
├── package.json        # Dependencies for the validation script (ajv / ajv-formats)
├── package-lock.json   # Locked dependency versions
├── .gitignore          # Ignores node_modules/ and the runtime format/ directory
├── LICENSE             # Apache-2.0
├── documents/          # Document layer: primitive indexes for the 14 domains
├── primitives/         # Primitive layer: field definitions, constraints, related primitives
├── examples/           # Example layer: real format data for reference
├── schemas/            # JSON Schema: field-level constraints
└── format/             # Archive directory for generated output (created at runtime)
```

## Installation

The recommended way is to download the release archive for your language (no git needed).
Repository: <https://github.com/easyeda/easyeda-format-skill>

| Language | Download |
|------|------|
| English | <https://github.com/easyeda/easyeda-format-skill/releases/latest/download/easyeda-format-skill_en.zip> |
| 简体中文 | <https://github.com/easyeda/easyeda-format-skill/releases/latest/download/easyeda-format-skill_zh-cn.zip> |

Steps:

1. Download and extract the zip — you get an `easyeda-format/` folder
2. Put it into a Claude Code skills directory:
   - User-level (macOS / Linux): `~/.claude/skills/easyeda-format`
   - User-level (Windows): `C:\Users\<user>\.claude\skills\easyeda-format`
   - Project-level: `<your-project>/.claude/skills/easyeda-format`
3. The directory name must match the skill name (`easyeda-format`), and `SKILL.md` must be at
   its root

> If you already have this repository checked out, you can also copy this folder and rename it
> to `easyeda-format`.

### Install validation dependencies

The validation script depends on `ajv` and `ajv-formats`. Run inside the skill directory:

```bash
cd ~/.claude/skills/easyeda-format
npm install ajv ajv-formats
```

## Usage

### Trigger examples

Any of the following descriptions triggers this skill:

| Domain | Example trigger phrases |
|--------|------------------------|
| PCB | "generate via format", "add pad", "draw a PCB trace" |
| Schematic | "draw wire", "create bus", "add text annotation" |
| Components | "create resistor", "create capacitor" |
| Format lookup | "generate Bus format", "generate text format" |


### Validation script

```bash
node validate.js [--doc <docType>] <type> '<json-data>'

# Example
node validate.js FONT '{"width":50,"height":40,"path":[[2,5,"L",2,35,48,35,48,5,2,5]]}'
```

- `<type>`: primitive type name (e.g. `FONT`, `LINE`, `PAD`, `VIA`). See [types-index.md](types-index.md)
- `<json-data>`: primitive properties as JSON
- `--doc <docType>`: optional, explicitly specify the document type

> **The same primitive name has a different schema per document type**: `LINE` is a wire in SCH_PAGE but a track in PCB.
> Cross-document validation must use a `<DOCTYPE>_<PRIMITIVE>` prefixed name, or `--doc`:
>
> ```bash
> node validate.js PCB_LINE '{"netName":"+5V",...}'
> node validate.js LINE '{"netName":"+5V",...}' --doc PCB
> ```
>
> A bare name resolves by the priority `SCH_PAGE > SCH > SYMBOL > PCB > others` and is only reliable for schematic-family documents.

### Workflow

```
1. Look up docs → 2. Check related primitives → 3. Generate format → 4. Validate → 5. Archive
                                                          ↓ failure
                                                    fix and retry (up to 3 times)
```

The generated line format is `{type, id, ticket}||{data}`. Every document must start with a `DOCHEAD` line; a `CANVAS` line follows only for the canvas-bearing document types (SCH_PAGE / SYMBOL / SIMULATION / PCB / FOOTPRINT / PANEL / PANEL_LIB). See [SKILL.md](SKILL.md) for the complete rules.

## License

The documentation and scripts in this repository are released under the [Apache-2.0](LICENSE) license.
