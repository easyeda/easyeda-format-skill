# EasyEDA Format Skill

**English** · [简体中文](#简体中文)

An EasyEDA (JLCEDA) format data generation skill for AI agents such as Claude Code.
It generates schematic / PCB / symbol / footprint data conforming to the EasyEDA format from type definitions and JSON Schemas, and validates the output with a built-in script.

This repository ships the skill in two languages: **English** and **简体中文**.

> 📖 **Online docs**: <https://easyeda.github.io/easyeda-format-skill/> — browse and search every format reference (type index / document layer / primitive layer / examples / JSON Schema). English is the default; switch to 简体中文 in the top-right corner.

## Repository layout

| Path | Purpose |
|------|------|
| `skill_en/` | English version of the skill: `SKILL.md`, `types-index.md`, `documents/` (document layer), `primitives/` (primitive layer), `examples/` (example layer), `schemas/` (JSON Schema), `validate.js`, `validate-source.js`, `package.json` |
| `skill_zh-cn/` | 简体中文 version of the same skill (same file layout) |
| `FORMATLOG_en.md` | Format update log (English): how the format evolved across generations, and how V3 and V4 differ |
| `FORMATLOG_zh-cn.md` | Format update log (Simplified Chinese): the same entries in Chinese |
| `site/` | Docs site scripts (VitePress); they only read the skill content and are never shipped in the archives |
| `.github/workflows/` | CI: every push to `main` publishes both language archives and the docs site |
| `LICENSE` | Apache-2.0 |

## Install

Install from the **release archives** (no git needed). Every push to `main` repackages both languages:

| Language | Download |
|------|------|
| English | <https://github.com/easyeda/easyeda-format-skill/releases/latest/download/easyeda-format-skill_en.zip> |
| 简体中文 | <https://github.com/easyeda/easyeda-format-skill/releases/latest/download/easyeda-format-skill_zh-cn.zip> |

> The legacy URL `releases/latest/download/easyeda-format-skill.zip` still works and points at the English archive.

Steps:

1. Download the zip for your language and extract it — you get an `easyeda-format/` folder.
2. Put it into `~/.claude/skills/` (Windows: `C:\Users\<user>\.claude\skills\`), or `<your-project>/.claude/skills/`.
3. Install the validator dependencies inside it:

   ```bash
   cd ~/.claude/skills/easyeda-format
   npm install ajv ajv-formats
   ```

4. Restart Claude Code and use a trigger phrase.

> ⚠️ Do not clone this repository into your skills directory — it holds both language versions plus the docs site, while a skill directory only needs one `easyeda-format/`.

## Usage

Trigger phrases:

| Domain | English | 中文 |
|------|------|------|
| PCB | "generate via", "add pad" | 「生成过孔」「添加焊盘」 |
| Schematic | "draw wire", "add text annotation" | 「画导线的格式」「添加文字标注」 |
| Component | "create resistor" | 「创建电阻元件」 |
| Lookup | "generate TBus format" | 「生成 TBus 的格式」 |

Validators:

```bash
# validate one primitive row
node validate.js [--doc <docType>] <type> '<json-data>'

# validate a complete eprj3 source text file (zero dependencies)
node validate-source.js <file>
```

See `SKILL.md`, `README.md` and `types-index.md` inside each language directory for the full workflow, field definitions and read/write rules.

## License

The documentation and scripts in this repository are released under the [Apache-2.0](LICENSE) license.

---

## 简体中文

[English](#easyeda-format-skill) · **简体中文**

嘉立创EDA（EasyEDA）格式数据生成技能，供 Claude Code 等 AI Agent 使用。
根据类型定义与 JSON Schema 生成符合 EasyEDA 格式的原理图 / PCB / 符号 / 封装数据，并用内置脚本校验。

本仓库同时提供 **简体中文** 与 **English** 两个语言版本。

> 📖 **在线文档**：<https://easyeda.github.io/easyeda-format-skill/> —— 在线浏览与搜索全部格式资料（类型索引 / 文档层 / 图元层 / 示例层 / JSON Schema）。默认英文，右上角可切换到简体中文。

### 仓库结构

| 路径 | 作用 |
|------|------|
| `skill_en/` | English 版 skill：`SKILL.md`、`types-index.md`、`documents/`（文档层）、`primitives/`（图元层）、`examples/`（示例层）、`schemas/`（JSON Schema）、`validate.js`、`validate-source.js`、`package.json` |
| `skill_zh-cn/` | 简体中文版 skill（文件结构相同） |
| `FORMATLOG_zh-cn.md` | 格式更新日志（简体中文）：各代格式变化与 V3 / V4 差异 |
| `FORMATLOG_en.md` | 格式更新日志（English）：同样的条目，英文版 |
| `site/` | 在线文档站点脚本（VitePress），只读取 skill 内容，不进发布包 |
| `.github/workflows/` | 自动构建：推送 `main` 后发布两个语言包与文档站点 |
| `LICENSE` | Apache-2.0 |

### 安装

推荐**下载 Release 产物**安装（无需 git）。每次推送 `main` 都会重新打包两个语言版本：

| 语言 | 下载 |
|------|------|
| 简体中文 | <https://github.com/easyeda/easyeda-format-skill/releases/latest/download/easyeda-format-skill_zh-cn.zip> |
| English | <https://github.com/easyeda/easyeda-format-skill/releases/latest/download/easyeda-format-skill_en.zip> |

> 旧地址 `releases/latest/download/easyeda-format-skill.zip` 仍然可用，内容与英文版相同。

步骤：

1. 下载对应语言的 zip 并解压，得到 `easyeda-format/` 目录
2. 把它放到技能目录 `~/.claude/skills/`（Windows：`C:\Users\<用户名>\.claude\skills\`），或项目根目录的 `.claude/skills/`
3. 在该目录内安装校验脚本依赖：

   ```bash
   cd ~/.claude/skills/easyeda-format
   npm install ajv ajv-formats
   ```

4. 重启 Claude Code 会话，输入触发语即可

> ⚠️ 不要直接把本仓库 clone 到技能目录：仓库里有两个语言版本和站点脚本，而技能目录只需要其中一个 `easyeda-format/`。

### 使用

触发语示例：

| 领域 | 中文 | English |
|------|------|------|
| PCB | 「生成过孔」「添加焊盘」 | "generate via", "add pad" |
| 原理图 | 「画导线的格式」「添加文字标注」 | "draw wire", "add text annotation" |
| 元件 | 「创建电阻元件」 | "create resistor" |
| 格式查询 | 「生成 TBus 的格式」 | "generate TBus format" |

校验脚本：

```bash
# 校验单条图元数据
node validate.js [--doc <文档类型>] <type> '<json-data>'

# 校验完整的 eprj3 源码文本文件（零依赖）
node validate-source.js <file>
```

完整流程、字段定义与读写盘规则见各语言目录内的 `SKILL.md`、`README.md` 与 `types-index.md`。

### 许可证

本仓库的文档与脚本以 [Apache-2.0](LICENSE) 协议发布。
