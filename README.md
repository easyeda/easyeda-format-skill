# EasyEDA Format Skill

[English](#english) | [简体中文](#简体中文)

# English

An EasyEDA (嘉立创EDA) format data generation skill for AI agents such as Claude Code.

It generates schematic / PCB / symbol / footprint data conforming to the EasyEDA format from type definitions and JSON Schemas, with a built-in validation script to guarantee correct output.

> 📖 **Online documentation**: <https://easyeda.github.io/easyeda-format-skill/> — browse and search all format references (document layer / primitive layer / examples / JSON Schema).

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
easyeda-format-skill/
├── SKILL.md            # Main skill document (core workflow, line data format, LLM workflow)
├── README.md           # This file
├── types-index.md      # Index of all primitive types (Chinese name → type name → document path)
├── validate.js         # Format validation script (based on ajv)
├── validate-source.js  # Whole-file validator for complete eprj3 source text files (any extension, zero-dependency, CJS)
├── package.json        # Dependencies for the validation script (ajv / ajv-formats)
├── package-lock.json   # Locked dependency versions
├── .gitignore          # Ignores node_modules/ and the runtime format/ directory
├── LICENSE             # MIT
├── documents/          # Document layer: primitive indexes for the 14 domains
├── primitives/         # Primitive layer: field definitions, constraints, related primitives
├── examples/           # Example layer: real format data for reference
├── schemas/            # JSON Schema: field-level constraints
└── format/             # Archive directory for generated output (created at runtime)
```

## Installation

### Option 1: Global installation (available in all projects)

Clone this repository into the Claude Code personal skills directory `~/.claude/skills/`:

```bash
# macOS / Linux
git clone https://github.com/easyeda/easyeda-format-skill.git \
  ~/.claude/skills/easyeda-format-skill

# Windows (PowerShell)
git clone https://github.com/easyeda/easyeda-format-skill.git `
  "$env:USERPROFILE\.claude\skills\easyeda-format-skill"
```

> On Windows this corresponds to `C:\Users\<username>\.claude\skills\easyeda-format-skill`

### Option 2: Project-level installation (current project only)

Clone into `.claude/skills/` under the project root:

```bash
git clone https://github.com/easyeda/easyeda-format-skill.git \
  <your-project>/.claude/skills/easyeda-format-skill
```

### Option 3: Download the release package (no git required)

Every push to `main` publishes a GitHub Release with the packaged skill:

1. Download the latest package: [easyeda-format-skill.zip](https://github.com/easyeda/easyeda-format-skill/releases/latest/download/easyeda-format-skill.zip) (permanent link, always points to the newest release). Each release is tagged with the latest `FORMATLOG.md` entry date, e.g. `v2026-12-04`; further pushes on the same day update that same tag.
2. Unzip it — you get an `easyeda-format-skill/` folder.
3. Move that folder into either skills directory above (`~/.claude/skills/` or `<your-project>/.claude/skills/`).

> Note: the directory name must match the skill name (`easyeda-format-skill`), and `SKILL.md` must be located at the root of that directory.

### Install validation dependencies

The validation script depends on `ajv` and `ajv-formats`. Run inside the skill directory:

```bash
cd ~/.claude/skills/easyeda-format-skill
npm install ajv ajv-formats
```

### Verify the installation

After restarting the Claude Code session, type a trigger phrase in the conversation, for example:

```
生成过孔的格式
```

Or use the slash command:

```
/easyeda-format-skill 过孔
```

You can also run the validation script directly to confirm the dependencies work:

```bash
node validate.js FONT '{"width":50,"height":40,"path":[[2,5,"L",2,35,48,35,48,5,2,5]]}'
```

Output `{"valid": true, "errors": []}` means the installation succeeded.

## Usage

### Trigger examples

Any of the following descriptions triggers this skill:

| Domain | Example trigger phrases |
|--------|------------------------|
| PCB | 「生成过孔」 (generate via), 「添加焊盘」 (add pad), 「画一段 PCB 走线」 (draw a PCB trace) |
| Schematic | 「画导线的格式」 (draw wire), 「创建总线」 (create bus), 「添加文字标注」 (add text annotation) |
| Components | 「创建电阻元件」 (create resistor), 「创建电容元件」 (create capacitor) |
| Format lookup | 「生成 TBus 的格式」, 「生成 TSchText 的格式」 |
| English | 「generate via format」「draw wire」「add pad」 |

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

[MIT](LICENSE)

---

# 简体中文

嘉立创EDA（EasyEDA）格式数据生成技能，供 Claude Code 等 AI Agent 使用。

根据类型定义和 JSON Schema，生成符合 EasyEDA 格式的原理图 / PCB / 符号 / 封装数据，并通过内置验证脚本保证输出格式正确。

> 📖 **在线文档**：<https://easyeda.github.io/easyeda-format-skill/> —— 在线浏览与搜索全部格式资料（文档层 / 图元层 / 示例层 / JSON Schema）。

## 功能特性

- **全领域覆盖**：原理图（SCH_PAGE / SYMBOL）、PCB（PCB / FOOTPRINT）、面板（PANEL / PANEL_LIB）、仿真（SIMULATION / SIMULATION_SCH）、字体、规则与元数据等 14 个文档领域
- **渐进式资料加载**：类型索引 → 文档层 → 图元层 → 示例层 / JSON Schema，按需加载，避免上下文爆炸
- **关联图元自动推断**：生成主图元时自动推断并生成关联图元（父子、容器成员、内嵌结构、引用关联），无需用户干预
- **强制验证**：每次生成后必须调用 `validate.js` 校验，`valid: true` 才允许返回结果
- **整文件校验**：生成/修改**完整的** eprj3 源码文本文件后（后缀不限），用 `node validate-source.js <file>` 检查结构、JSON、文档头、必填字段、跨原子引用与成组关系（零依赖）
- **同名图元按文档类型区分**：`LINE` 在原理图页是导线、在 PCB 是走线，校验时用 `<文档类型>_<图元名>` 前缀名或 `--doc` 指定
- **自动存档**：验证通过后保存到 `format/{type}_{timestamp}.txt`

## 目录结构

```
easyeda-format-skill/
├── SKILL.md            # Skill 主文档（核心流程、行数据格式、LLM 工作流）
├── README.md           # 本文件
├── types-index.md      # 全部图元类型索引（中文名 → 类型名 → 文档层路径）
├── validate.js         # 格式验证脚本（基于 ajv）
├── validate-source.js  # 整文件校验器（任意完整源码文本文件，零依赖 CJS）
├── package.json        # 验证脚本的依赖声明（ajv / ajv-formats）
├── package-lock.json   # 依赖版本锁定
├── .gitignore          # 忽略 node_modules/ 与运行时的 format/ 目录
├── LICENSE             # MIT
├── documents/          # 文档层：14 个领域的图元索引
├── primitives/         # 图元层：每种图元的字段定义、约束、关联图元说明
├── examples/           # 示例层：真实格式数据参考
├── schemas/            # JSON Schema：字段级约束定义
└── format/             # 生成结果的存档目录（运行时创建）
```

## 安装

### 方式一：全局安装（所有项目可用）

将本仓库克隆到 Claude Code 个人技能目录 `~/.claude/skills/`：

```bash
# macOS / Linux
git clone https://github.com/easyeda/easyeda-format-skill.git \
  ~/.claude/skills/easyeda-format-skill

# Windows (PowerShell)
git clone https://github.com/easyeda/easyeda-format-skill.git `
  "$env:USERPROFILE\.claude\skills\easyeda-format-skill"
```

> Windows 下对应路径为 `C:\Users\<用户名>\.claude\skills\easyeda-format-skill`

### 方式二：项目级安装（仅当前项目可用）

克隆到项目根目录的 `.claude/skills/` 下：

```bash
git clone https://github.com/easyeda/easyeda-format-skill.git \
  <你的项目>/.claude/skills/easyeda-format-skill
```

### 方式三：下载发布包（无需 git）

每次推送 `main` 都会自动发布一个 GitHub Release，内含打包好的 skill：

1. 下载最新发布包：[easyeda-format-skill.zip](https://github.com/easyeda/easyeda-format-skill/releases/latest/download/easyeda-format-skill.zip)（固定链接，始终指向最新一次 Release）。每个 Release 的 tag 为 `FORMATLOG.md` 最新条目日期，例如 `v2026-12-04`；同一天再次推送会更新同一个 tag。
2. 解压后得到 `easyeda-format-skill/` 目录。
3. 把该目录放到上面任一 skills 目录（`~/.claude/skills/` 或 `<你的项目>/.claude/skills/`）。

> 注意：目录名需与技能名一致，即 `easyeda-format-skill`，且 `SKILL.md` 必须位于该目录根部。

### 安装验证依赖

验证脚本依赖 `ajv` 和 `ajv-formats`，在技能目录内执行：

```bash
cd ~/.claude/skills/easyeda-format-skill
npm install ajv ajv-formats
```

### 验证安装

重启 Claude Code 会话后，在对话中输入触发语，例如：

```
生成过孔的格式
```

或使用斜杠命令：

```
/easyeda-format-skill 过孔
```

也可以直接运行验证脚本确认依赖正常：

```bash
node validate.js FONT '{"width":50,"height":40,"path":[[2,5,"L",2,35,48,35,48,5,2,5]]}'
```

输出 `{"valid": true, "errors": []}` 即安装成功。

## 使用方法

### 触发示例

以下任意描述都会触发本技能：

| 领域 | 触发语示例 |
|------|-----------|
| PCB | 「生成过孔」「添加焊盘」「画一段 PCB 走线」 |
| 原理图 | 「画导线的格式」「创建总线」「添加文字标注」 |
| 元件 | 「创建电阻元件」「创建电容元件」 |
| 格式查询 | 「生成 TBus 的格式」「生成 TSchText 的格式」 |
| 英文 | 「generate via format」「draw wire」「add pad」 |

### 验证脚本

```bash
node validate.js [--doc <文档类型>] <type> '<json-data>'

# 示例
node validate.js FONT '{"width":50,"height":40,"path":[[2,5,"L",2,35,48,35,48,5,2,5]]}'
```

- `<type>`：图元类型名（如 `FONT`、`LINE`、`PAD`、`VIA`），详见 [types-index.md](types-index.md)
- `<json-data>`：图元属性 JSON
- `--doc <文档类型>`：可选，显式指定文档类型

> **同名图元在不同文档类型下 schema 不同**：`LINE` 在原理图页是导线，在 PCB 是走线。
> 跨文档类型校验时必须用 `<文档类型>_<图元名>` 前缀名，或用 `--doc` 指定：
>
> ```bash
> node validate.js PCB_LINE '{"netName":"+5V",...}'
> node validate.js LINE '{"netName":"+5V",...}' --doc PCB
> ```
>
> 直接用裸名会按 `SCH_PAGE > SCH > SYMBOL > PCB > 其他` 的优先级解析，仅在原理图类文档下可靠。

### 工作流程

```
1. 查询资料 → 2. 检查关联图元 → 3. 生成格式 → 4. 验证格式 → 5. 存档
                                                    ↓ 失败
                                              修复并重试（最多3次）
```

生成的行数据格式为 `{type, id, ticket}||{实际数据}`，每个文档必须以 `DOCHEAD` 开头，且仅含画布的文档类型（SCH_PAGE / SYMBOL / SIMULATION / PCB / FOOTPRINT / PANEL / PANEL_LIB）才有 `CANVAS` 行。完整规则见 [SKILL.md](SKILL.md)。

## 许可证

[MIT](LICENSE)

---
