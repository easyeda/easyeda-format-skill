# EasyEDA Format Skill

嘉立创EDA（EasyEDA）格式数据生成技能，供 Claude Code 等 AI Agent 使用。
根据类型定义与 JSON Schema 生成符合 EasyEDA 格式的原理图 / PCB / 符号 / 封装数据，并用内置脚本校验。

本仓库同时提供 **简体中文** 与 **English** 两个语言版本。

> 📖 **在线文档**：<https://easyeda.github.io/easyeda-format-skill/> —— 在线浏览与搜索全部格式资料（类型索引 / 文档层 / 图元层 / 示例层 / JSON Schema），右上角可切换中文 / English。
>
> 📖 **Online docs**: <https://easyeda.github.io/easyeda-format-skill/> — browse and search all format references; switch 中文 / English in the top-right corner.

---

## 仓库结构 / Repository layout

| 路径 / Path | 作用 / Purpose |
|------|------|
| `skill_zh-cn/` | 简体中文版 skill：`SKILL.md`、`types-index.md`、`documents/`（文档层）、`primitives/`（图元层）、`examples/`（示例层）、`schemas/`（JSON Schema）、`validate.js`、`validate-source.js`、`package.json` |
| `skill_en/` | English version of the same skill (same file layout) |
| `FORMATLOG.md` | 格式更新日志（中英双语）：各代格式变化与 V3 / V4 差异 / Bilingual format update log |
| `CHANGELOG.md` | 仓库更新日志 / Repository changelog |
| `site/` | 在线文档站点脚本（VitePress），只读取 skill 内容，不进发布包 / Docs site scripts; read-only, not shipped |
| `.github/workflows/` | 自动构建：推送 `main` 后发布两个语言包与文档站点 / CI: release both language archives and the docs site |
| `LICENSE` | MIT |

## 安装 / Install

推荐**下载 Release 产物**安装（无需 git）。每次推送 `main` 都会重新打包两个语言版本：

| 语言 / Language | 下载 / Download |
|------|------|
| 简体中文 | <https://github.com/easyeda/easyeda-format-skill/releases/latest/download/easyeda-format-skill_zh-cn.zip> |
| English | <https://github.com/easyeda/easyeda-format-skill/releases/latest/download/easyeda-format-skill_en.zip> |

> 旧地址 `releases/latest/download/easyeda-format-skill.zip` 仍然可用，内容与英文版相同。
> The legacy URL still works and points at the English archive.

步骤 / Steps:

1. 下载对应语言的 zip 并解压，得到 `easyeda-format/` 目录
   Download the zip for your language and extract it — you get an `easyeda-format/` folder.
2. 把它放到技能目录 `~/.claude/skills/`（Windows：`C:\Users\<用户名>\.claude\skills\`），或项目根目录的 `.claude/skills/`
   Put it into `~/.claude/skills/` (or `<project>/.claude/skills/`).
3. 在该目录内安装校验脚本依赖 / Install the validator dependencies inside it:

   ```bash
   cd ~/.claude/skills/easyeda-format
   npm install ajv ajv-formats
   ```

4. 重启 Claude Code 会话，输入触发语即可 / Restart Claude Code and use a trigger phrase.

> ⚠️ 不要直接把本仓库 clone 到技能目录：仓库里有两个语言版本和站点脚本，而技能目录只需要其中一个 `easyeda-format/`。
> Do not clone this repository into your skills directory — it holds both language versions plus the docs site; a skill directory only needs one `easyeda-format/`.

## 使用 / Usage

触发语示例 / Trigger phrases:

| 领域 / Domain | 中文 | English |
|------|------|------|
| PCB | 「生成过孔」「添加焊盘」 | "generate via", "add pad" |
| 原理图 / Schematic | 「画导线的格式」「添加文字标注」 | "draw wire", "add text annotation" |
| 元件 / Component | 「创建电阻元件」 | "create resistor" |
| 格式查询 / Lookup | 「生成 TBus 的格式」 | "generate TBus format" |

校验脚本 / Validators:

```bash
# 校验单条图元数据 / validate one primitive row
node validate.js [--doc <文档类型>] <type> '<json-data>'

# 校验完整的 eprj3 源码文本文件（零依赖）/ validate a complete source text file
node validate-source.js <file>
```

完整流程、字段定义与读写盘规则见各语言目录内的 `SKILL.md`、`README.md` 与 `types-index.md`。
See `SKILL.md`, `README.md` and `types-index.md` inside each language directory for the full workflow and field definitions.

## 许可证 / License

[MIT](LICENSE)
