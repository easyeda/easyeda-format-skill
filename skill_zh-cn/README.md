# EasyEDA 格式 Skill
嘉立创EDA（EasyEDA）格式数据生成技能，供 Claude Code 等 AI Agent 使用。

根据类型定义和 JSON Schema，生成符合 EasyEDA 格式的原理图 / PCB / 符号 / 封装数据，并通过内置验证脚本保证输出格式正确。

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
easyeda-format/
├── SKILL.md            # Skill 主文档（核心流程、行数据格式、LLM 工作流）
├── README.md           # 本文件
├── types-index.md      # 全部图元类型索引（中文名 → 类型名 → 文档层路径）
├── validate.js         # 格式验证脚本（基于 ajv）
├── validate-source.js  # 整文件校验器（任意完整源码文本文件，零依赖 CJS）
├── package.json        # 验证脚本的依赖声明（ajv / ajv-formats）
├── package-lock.json   # 依赖版本锁定
├── .gitignore          # 忽略 node_modules/ 与运行时的 format/ 目录
├── LICENSE             # Apache-2.0
├── documents/          # 文档层：14 个领域的图元索引
├── primitives/         # 图元层：每种图元的字段定义、约束、关联图元说明
├── examples/           # 示例层：真实格式数据参考
├── schemas/            # JSON Schema：字段级约束定义
└── format/             # 生成结果的存档目录（运行时创建）
```

## 安装

推荐从仓库的 Release 下载对应语言的压缩包（无需 git）。仓库地址：<https://github.com/easyeda/easyeda-format-skill>

| 语言 | 下载 |
|------|------|
| 简体中文 | <https://github.com/easyeda/easyeda-format-skill/releases/latest/download/easyeda-format-skill_zh-cn.zip> |
| English | <https://github.com/easyeda/easyeda-format-skill/releases/latest/download/easyeda-format-skill_en.zip> |

步骤：

1. 下载并解压，得到 `easyeda-format/` 目录
2. 把它放到 Claude Code 的技能目录：
   - 用户级（macOS / Linux）：`~/.claude/skills/easyeda-format`
   - 用户级（Windows）：`C:\Users\<用户名>\.claude\skills\easyeda-format`
   - 项目级：`<你的项目>/.claude/skills/easyeda-format`
3. 目录名需与技能名一致（`easyeda-format`），且 `SKILL.md` 必须位于该目录根部

> 已经在本仓库里时，也可以直接把本目录复制过去并重命名为 `easyeda-format`。

### 安装验证依赖

验证脚本依赖 `ajv` 和 `ajv-formats`，在技能目录内执行：

```bash
cd ~/.claude/skills/easyeda-format
npm install ajv ajv-formats
```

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

本仓库的文档与脚本以 [Apache-2.0](LICENSE) 协议发布。

---
