#!/usr/bin/env node
/**
 * 组装 VitePress 文档源目录 site/docs。
 *
 * 约束：**只读取**仓库内容，绝不改动仓库里的任何源文件（SKILL.md / package.json /
 * validate*.js / documents|primitives|examples|schemas 全部原样保留）。
 * 所有改写（链接、Schema 页面、目录页、侧边栏）都只发生在 site/docs 这个生成目录里。
 *
 * 用法：node build-docs.mjs
 * 环境变量：
 *   BASE_PATH  部署子路径，例如 /easyeda-format-skill/（默认 /）
 */

import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const SITE_DIR = path.dirname(fileURLToPath(import.meta.url))
const REPO = path.resolve(SITE_DIR, '..')
const OUT = path.join(SITE_DIR, 'docs')
const BASE = normalizeBase(process.env.BASE_PATH)

/**
 * 站点图标：优先用随 site 分支提交的 site/public/favicon.png，缺失时退回脚本生成的 SVG。
 * site/public/ 是源文件目录，生成目录里的 public/ 由 writeFavicon() 负责。
 */
const FAVICON_PNG = path.join(SITE_DIR, 'public', 'favicon.png')
const FAVICON = fs.existsSync(FAVICON_PNG)
  ? { file: 'favicon.png', type: 'image/png' }
  : { file: 'favicon.svg', type: 'image/svg+xml' }

/** 整棵拷贝的 Markdown 目录 */
const MD_TREES = ['documents', 'primitives', 'examples']
/**
 * 顶层 Markdown：只发布格式资料。
 * 仓库 README.md、SKILL.md、CHANGELOG.md 属于 skill / 仓库说明，不在站点展示。
 */
const ROOT_MD = ['types-index.md', 'FORMATLOG.md']
/** 不发布的顶层页面：正文里指向它们的链接会被改写或剔除 */
const DROPPED = new Set(['README.md', 'SKILL.md', 'CHANGELOG.md'])

const stats = { md: 0, schemaPages: 0, indexPages: 0, rewritten: 0, stripped: 0 }

// ───────────────────────── 工具函数 ─────────────────────────

function normalizeBase(v) {
  if (!v) return '/'
  let b = String(v).trim()
  if (!b.startsWith('/')) b = '/' + b
  if (!b.endsWith('/')) b += '/'
  return b
}

/** 仓库内相对路径（posix 分隔） */
const rel = (abs) => path.relative(REPO, abs).split(path.sep).join('/')
const abs = (r) => path.join(REPO, r.split('/').join(path.sep))
const outAbs = (r) => path.join(OUT, r.split('/').join(path.sep))

function listFiles(relDir, filter) {
  return walk(abs(relDir), REPO, filter)
}

/** 列出生成目录 site/docs 里的文件（Schema 页面等是生成物，只能从这里列） */
function listOutFiles(relDir, filter) {
  return walk(outAbs(relDir), OUT, filter)
}

/** 返回相对 root 的 posix 路径列表 */
function walk(start, root, filter) {
  const out = []
  const visit = (dir) => {
    for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
      const p = path.join(dir, e.name)
      if (e.isDirectory()) visit(p)
      else if (!filter || filter(p)) out.push(path.relative(root, p).split(path.sep).join('/'))
    }
  }
  if (fs.existsSync(start)) visit(start)
  return out.sort()
}

function writeOut(r, content) {
  const target = outAbs(r)
  fs.mkdirSync(path.dirname(target), { recursive: true })
  fs.writeFileSync(target, content)
}

// ───────────────────────── Markdown 变换 ─────────────────────────

/** 拆出 YAML frontmatter（VitePress 会自己解析，这里只用于跳过转义） */
function splitFrontmatter(text) {
  if (!text.startsWith('---')) return { fm: '', body: text }
  const end = text.indexOf('\n---', 3)
  if (end === -1) return { fm: '', body: text }
  const lineEnd = text.indexOf('\n', end + 1)
  if (lineEnd === -1) return { fm: '', body: text }
  return { fm: text.slice(0, lineEnd + 1), body: text.slice(lineEnd + 1) }
}

/**
 * VitePress 把 Markdown 编译成 Vue 模板，正文里的 `{{ }}` 与 `<tag>` 会被当成
 * 插值 / 组件。这里在**代码块与行内代码之外**把它们转成实体，避免构建报错。
 * 代码块（``` / ~~~）与行内代码（`...`）内部保持原样。
 */
function escapeVue(text) {
  const lines = text.split('\n')
  let inFence = false
  let fenceChar = ''
  return lines
    .map((line) => {
      const m = line.match(/^\s{0,3}(`{3,}|~{3,})/)
      if (m) {
        const ch = m[1][0]
        if (!inFence) {
          inFence = true
          fenceChar = ch
        } else if (ch === fenceChar) {
          inFence = false
        }
        return line
      }
      if (inFence) return line
      return line
        .split(/(`+[^`]*`+)/)
        .map((seg) => {
          if (seg.startsWith('`')) return seg
          return seg
            .replace(/<\/?[A-Za-z][A-Za-z0-9_-]*[^<>]*>/g, (s) =>
              s.replace(/</g, '&lt;').replace(/>/g, '&gt;')
            )
            .replace(/\{\{/g, '&#123;&#123;')
            .replace(/\}\}/g, '&#125;&#125;')
        })
        .join('')
    })
    .join('\n')
}

/**
 * 剔除「返回 SKILL.md 入口文档」这类只指向未发布页面的整行链接。
 * 只作用于生成目录里的副本，仓库源文件不动。
 */
const DROPPED_BACKLINK =
  /^\s*(?:>\s*|[-*]\s+)?(?:\*\*)?(?:返回|回到|Back to)?\s*\[[^\]]*\]\((?:\.{1,2}\/)*(?:SKILL|README|CHANGELOG)\.md\)\s*(?:入口文档)?\s*$/

function stripDroppedLinks(text) {
  const lines = text.split('\n')
  const out = []
  let removed = 0
  for (let i = 0; i < lines.length; i++) {
    if (DROPPED_BACKLINK.test(lines[i])) {
      removed++
      if (lines[i + 1] === '') i++ // 顺带吃掉紧随其后的空行，避免留下多余空行
      continue
    }
    out.push(lines[i])
  }
  return { text: out.join('\n'), removed }
}

/**
 * 链接改写。目录结构在 site/docs 中原样镜像，所以相对路径只需改「目标形态」：
 *   x.json  → x.md      （每个 Schema 生成一个可读页面）
 *   dir/    → dir/index.md（每个目录生成一个索引页）
 *   README.md → index.md
 *   指向未发布页面（README / SKILL / CHANGELOG）的链接 → 站点首页
 * 绝对路径 / 外链 / 纯锚点一律不动。
 */
function rewriteLinks(text, relPath) {
  let count = 0
  let dropped = 0
  const dir = path.posix.dirname(relPath)
  const homeLink = dir === '.' ? 'index.md' : path.posix.relative(dir, 'index.md')
  const out = text.replace(/\]\(([^)\s]+)((?:\s+"[^"]*")?)\)/g, (all, target, title = '') => {
    if (/^(https?:|mailto:|tel:|#|\/)/i.test(target)) return all
    const cut = target.search(/[?#]/)
    const p = cut === -1 ? target : target.slice(0, cut)
    const suffix = cut === -1 ? '' : target.slice(cut)
    if (!p) return all

    // 指向未发布页面的行内链接：改成站点首页，保住可点性
    const resolved = path.posix.normalize(path.posix.join(dir, p))
    if (DROPPED.has(resolved)) {
      dropped++
      return `](${homeLink}${title})`
    }

    let np = p
    if (/\.md$/i.test(p)) {
      np = p.replace(/README\.md$/i, 'index.md')
    } else if (/\.json$/i.test(p)) {
      np = p.replace(/\.json$/i, '.md')
    } else if (p.endsWith('/')) {
      np = p + 'index.md'
    }
    if (np !== p) count++
    return `](${np}${suffix}${title})`
  })
  return { text: out, count: count + dropped }
}

function transformMarkdown(src, relPath) {
  const normalized = src.replace(/\r\n/g, '\n')
  const { fm, body } = splitFrontmatter(normalized)
  const stripped = stripDroppedLinks(body)
  const escaped = escapeVue(stripped.text)
  const { text, count } = rewriteLinks(escaped, relPath)
  stats.stripped += stripped.removed
  return { text: fm + text, count }
}

// ───────────────────────── 标题提取 ─────────────────────────

/** 取页面标题：优先 `# 标题`，兼容 `#Title`（无空格）写法，兜底文件名 */
function titleOfSource(relPath) {
  let txt = ''
  try {
    txt = fs.readFileSync(abs(relPath), 'utf8')
  } catch {
    return fallbackTitle(relPath)
  }
  const { body } = splitFrontmatter(txt.replace(/\r\n/g, '\n'))
  const m = body.match(/^#\s+(.+)$/m) || body.match(/^#([A-Za-z][^\s]*)[ \t]*(.*)$/m)
  if (!m) return fallbackTitle(relPath)
  const raw = (m[2] ? `${m[1]} ${m[2]}` : m[1]).trim()
  const cleaned = raw
    .replace(/`/g, '')
    .replace(/\*\*/g, '')
    .replace(/\s*案例$/, '')
    .trim()
  return cleaned || fallbackTitle(relPath)
}

function fallbackTitle(relPath) {
  return path.basename(relPath, '.md')
}

// ───────────────────────── 1. 拷贝 Markdown ─────────────────────────

function copyMarkdown() {
  const files = [...ROOT_MD, ...MD_TREES.flatMap((d) => listFiles(d, (p) => p.endsWith('.md')))]
  for (const f of files) {
    const src = fs.readFileSync(abs(f), 'utf8')
    const { text, count } = transformMarkdown(src, f)
    stats.rewritten += count
    writeOut(f, text)
    stats.md++
  }
  return files
}

// ───────────────────────── 2. Schema 页面 ─────────────────────────

function fenceFor(content) {
  let longest = 2
  for (const m of content.matchAll(/`+/g)) longest = Math.max(longest, m[0].length)
  return '`'.repeat(longest + 1)
}

function buildSchemaPages() {
  const jsonFiles = listFiles('schemas', (p) => p.endsWith('.json'))
  const nameByFile = new Map()
  try {
    const index = JSON.parse(fs.readFileSync(abs('schemas/index.json'), 'utf8'))
    for (const e of index.entries ?? []) {
      if (e && e.file && e.name) nameByFile.set(`${e.file}.json`, e.name)
    }
  } catch {
    /* index.json 缺失时退化为文件名标题 */
  }

  const titles = new Map()
  for (const f of jsonFiles) {
    const base = path.basename(f)
    // schemas/index.json 是 Schema 注册索引，不是类型 Schema；
    // 它的页面位置与目录索引页 schemas/index.md 冲突，交给目录索引页承载。
    if (base === 'index.json') continue
    const title = nameByFile.get(base) ?? base.replace(/\.json$/, '')
    let pretty
    try {
      pretty = JSON.stringify(JSON.parse(fs.readFileSync(abs(f), 'utf8')), null, 2)
    } catch (e) {
      pretty = `// 无法解析为 JSON：${e.message}\n` + fs.readFileSync(abs(f), 'utf8')
    }
    const fence = fenceFor(pretty)
    const md =
      `---\ntitle: ${title}\n---\n\n` +
      `# ${title}\n\n` +
      `> 原始文件：[${base}](./${base})\n\n` +
      `${fence}json\n${pretty}\n${fence}\n`
    writeOut(`schemas/${base.replace(/\.json$/, '.md')}`, md)
    titles.set(`schemas/${base.replace(/\.json$/, '.md')}`, title)
    stats.schemaPages++
  }
  return titles
}

// ───────────────────────── 3. 目录索引页 ─────────────────────────

const TREE_LABEL = {
  documents: '文档层',
  primitives: '图元层',
  examples: '示例层',
  schemas: 'JSON Schema'
}

function buildDirIndexes(titleMap) {
  const dirs = ['documents', 'primitives', 'examples', 'schemas']
  for (const dir of dirs) {
    const files = listOutFiles(dir, (p) => p.endsWith('.md')).filter((f) => f !== `${dir}/index.md`)
    const bySub = new Map()
    for (const f of files) {
      const parts = f.split('/')
      const sub = parts.length > 2 ? parts[1] : ''
      if (!bySub.has(sub)) bySub.set(sub, [])
      bySub.get(sub).push(f)
    }
    let md = `# ${TREE_LABEL[dir]} / ${dir}\n\n共 ${files.length} 个页面。\n`
    if (dir === 'schemas') {
      md += `\n> Schema 注册索引（原始 JSON）：[index.json](./index.json)\n`
    }
    for (const [sub, list] of [...bySub.entries()].sort((a, b) => a[0].localeCompare(b[0]))) {
      md += sub ? `\n## ${sub}\n\n` : '\n## 顶层\n\n'
      for (const f of list) {
        const title = titleMap.get(f) ?? fallbackTitle(f)
        const link = './' + f.slice(dir.length + 1)
        md += `- [${title}](${link})\n`
      }
    }
    writeOut(`${dir}/index.md`, md)
    titleMap.set(`${dir}/index.md`, `${TREE_LABEL[dir]}总览`)
    stats.indexPages++
  }
}

// ───────────────────────── 4. 站点首页 ─────────────────────────

/** 站点首页：介绍 + 说明 + 阅读顺序（仓库 README 不发布，首页由脚本生成） */
function buildHome(titleMap) {
  const count = (dir) =>
    listOutFiles(dir, (p) => p.endsWith('.md')).filter((f) => f !== `${dir}/index.md`).length
  const domains = new Set(
    listOutFiles('primitives', (p) => p.endsWith('.md'))
      .map((f) => f.split('/')[1])
      .filter(Boolean)
  ).size
  const nDoc = count('documents')
  const nPrim = count('primitives')
  const nExam = count('examples')
  const nSchema = count('schemas')

  const md = `# EasyEDA 格式资料

嘉立创EDA（EasyEDA）文件格式在线文档，由仓库内容自动构建。

## 这个站点是什么

本站点**只收录格式资料**：类型索引、文档层、图元层、示例层、JSON Schema 与格式更新日志。

skill 的安装与使用说明、仓库 README、仓库更新日志不属于格式资料，不在本站展示。

内容来自 GitHub 仓库 [easyeda/easyeda-format-skill](https://github.com/easyeda/easyeda-format-skill)（\`main\` 分支），每次推送后自动重新构建；skill 本体与发布包也在该仓库。

## 建议的阅读顺序

左侧导航按下面的顺序排列，可以从「开始」一路往下看：

1. **[类型索引](/types-index)** —— 用中文名或类型名定位目标，查清它属于哪个文档领域
2. **[文档层](/documents/)** —— 读该领域的图元索引与整体约定，知道一个文档由哪些图元行组成
3. **[图元层](/primitives/)** —— 读具体图元的字段定义、约束、关联图元与读写盘规则
4. **[示例层](/examples/)** —— 对照真实格式数据，确认字段写法与取值形态
5. **[JSON Schema](/schemas/)** —— 需要字段级约束（必填、枚举、范围）时查这里，每页可复制原始 JSON
6. **[格式更新日志](/FORMATLOG)** —— 了解各代格式变化与 V3 / V4 差异

## 内容规模

| 层级 | 数量 | 内容 |
|------|------|------|
| 文档层 | ${nDoc} 页 / ${domains} 个领域 | 各文档领域的图元索引与领域约定 |
| 图元层 | ${nPrim} 页 | 每种图元的字段定义、取值约束、关联图元与读写盘规则 |
| 示例层 | ${nExam} 页 | 真实格式数据示例 |
| JSON Schema | ${nSchema} 份 | 字段级约束（类型 / 枚举 / 必填 / 取值范围），每页附原始 JSON |

## 查找技巧

- 顶部搜索框支持中文关键词（如「过孔」「吸附范围」「槽孔」）与类型名（如 \`TVia\`、\`ESnapScope\`）
- 每个页面右侧的「本页目录」可快速跳到字段表
- 目录索引页（[文档层](/documents/)、[图元层](/primitives/)、[示例层](/examples/)、[Schema](/schemas/)）按领域列出全部页面
`
  writeOut('index.md', md)
  titleMap.set('index.md', '站点介绍')
}

// ───────────────────────── 5. VitePress 配置 ─────────────────────────

const SCHEMA_GROUPS = [
  [/^e/, '枚举（e*）'],
  [/^tm-/, 'META 行（tm-*）'],
  [/^tp-/, '文档属性（tp-*）'],
  [/^t-pcb-/, 'PCB（t-pcb-*）'],
  [/^t-sch-/, '原理图（t-sch-*）'],
  [/^t-panel-/, '面板（t-panel-*）'],
  [/^t-footprint-/, '封装（t-footprint-*）'],
  [/^td/, '3D / 仿真源（td*）'],
  [/^te/, '等长（te*）'],
  [/^t(ng|mc|wc)-/, '仿真设置（tng/tmc/twc）'],
  [/^tb-/, '字体（tb-*）'],
  [/^tr-/, '规则（tr-*）'],
  [/^ty-/, '坐标轴（ty-*）'],
  [/^t-/, '通用类型（t-*）'],
  [/^./, '其他']
]

const linkOf = (relPath) => {
  const noExt = relPath.replace(/\.md$/, '')
  return noExt.endsWith('/index') ? `/${noExt.slice(0, -'index'.length)}` : `/${noExt}`
}

function groupItems(files, titleMap) {
  return files.map((f) => ({ text: titleMap.get(f) ?? fallbackTitle(f), link: linkOf(f) }))
}

function buildSidebar(titleMap) {
  const treeItems = (tree) => {
    const files = listOutFiles(tree, (p) => p.endsWith('.md')).filter((f) => f !== `${tree}/index.md`)
    const byDomain = new Map()
    for (const f of files) {
      const domain = f.split('/')[1]
      if (!byDomain.has(domain)) byDomain.set(domain, [])
      byDomain.get(domain).push(f)
    }
    return [
      { text: '总览', link: `/${tree}/` },
      ...[...byDomain.entries()]
        .sort((a, b) => a[0].localeCompare(b[0]))
        .map(([domain, list]) => ({
          text: domain,
          collapsed: true,
          items: groupItems(list, titleMap)
        }))
    ]
  }

  const docFiles = listOutFiles('documents', (p) => p.endsWith('.md')).filter((f) => f !== 'documents/index.md')

  const schemaFiles = listOutFiles('schemas', (p) => p.endsWith('.md')).filter((f) => f !== 'schemas/index.md')
  const buckets = new Map(SCHEMA_GROUPS.map(([, label]) => [label, []]))
  for (const f of schemaFiles) {
    const base = path.basename(f)
    const hit = SCHEMA_GROUPS.find(([re]) => re.test(base))
    buckets.get(hit[1]).push(f)
  }

  // 全站共用一条侧边栏：介绍 → 类型索引 → 格式更新日志 → 文档层 → 图元层 → 示例层 → Schema
  return [
    {
      text: '开始',
      items: [
        { text: '站点介绍', link: '/' },
        { text: '类型索引', link: '/types-index' },
        { text: '格式更新日志', link: '/FORMATLOG' }
      ]
    },
    {
      text: '文档层',
      // collapsed: false —— 可折叠但默认展开（省略 collapsed 则完全不可折叠）
      collapsed: false,
      items: [{ text: '总览', link: '/documents/' }, ...groupItems(docFiles, titleMap)]
    },
    { text: '图元层', collapsed: true, items: treeItems('primitives') },
    { text: '示例层', collapsed: true, items: treeItems('examples') },
    {
      text: 'JSON Schema',
      collapsed: true,
      items: [
        { text: '总览', link: '/schemas/' },
        ...[...buckets.entries()]
          .filter(([, list]) => list.length)
          .map(([label, list]) => ({
            text: `${label}（${list.length}）`,
            collapsed: true,
            items: groupItems(list, titleMap)
          }))
      ]
    }
  ]
}

function writeConfig(sidebar) {
  const nav = [
    { text: '首页', link: '/' },
    { text: '类型索引', link: '/types-index' },
    { text: '文档层', link: '/documents/' },
    { text: '图元层', link: '/primitives/' },
    { text: '示例层', link: '/examples/' },
    { text: 'Schema', link: '/schemas/' },
    { text: '格式更新日志', link: '/FORMATLOG' }
  ]

  const config = `// 由 site/build-docs.mjs 生成，请勿手改。
import { defineConfig } from 'vitepress'

const BASE = ${JSON.stringify(BASE)}
const NAV = ${JSON.stringify(nav, null, 2)}
const SIDEBAR = ${JSON.stringify(sidebar, null, 2)}

/**
 * 中英混合分词：中文按「单字 + 相邻双字」切分，拉丁字母 / 数字按整词切分。
 * VitePress 默认分词对中文几乎无效（整句会变成一个 token），这里换成可用实现。
 */
function tokenize(text: string): string[] {
  const out: string[] = []
  const re = /[\\u3400-\\u4dbf\\u4e00-\\u9fff\\uf900-\\ufaff]+|[A-Za-z0-9_]+/g
  let m: RegExpExecArray | null
  while ((m = re.exec(text)) !== null) {
    const t = m[0]
    if (/^[\\u3400-\\u4dbf\\u4e00-\\u9fff\\uf900-\\ufaff]+$/.test(t)) {
      for (let i = 0; i < t.length; i++) {
        out.push(t[i])
        if (i + 1 < t.length) out.push(t.slice(i, i + 2))
      }
    } else {
      out.push(t.toLowerCase())
    }
  }
  return out
}

export default defineConfig({
  lang: 'zh-CN',
  base: BASE,
  title: 'EasyEDA 格式资料',
  description: '嘉立创EDA（EasyEDA）文件格式在线文档：类型索引 / 文档层 / 图元层 / 示例层 / JSON Schema / 格式更新日志',
  ignoreDeadLinks: [(url) => !/\\.md(\\?|#|$)/.test(url)],
  head: [['link', { rel: 'icon', type: ${JSON.stringify(FAVICON.type)}, href: BASE + ${JSON.stringify(FAVICON.file)} }]],
  themeConfig: {
    // 左上角 logo：与 favicon 同一张图（VitePress 会自动加上 base）
    logo: ${JSON.stringify('/' + FAVICON.file)},
    nav: NAV,
    sidebar: SIDEBAR,
    outline: { level: [2, 3], label: '本页目录' },
    search: {
      provider: 'local',
      options: {
        miniSearch: {
          options: { tokenize },
          searchOptions: {
            fuzzy: 0.2,
            prefix: true,
            boost: { title: 4, text: 2, titles: 1 }
          }
        }
      }
    },
    footer: {
      message: '由仓库内容自动构建',
      copyright: 'MIT'
    }
  }
})
`
  writeOut('.vitepress/config.mts', config)
}

// ───────────────────────── 6. 主题样式覆盖 ─────────────────────────

/**
 * 布局：左侧导航与右侧「本页目录」贴边，中间内容区随窗口自适应铺满。
 * VitePress 默认在 ≥1440px 时把整页居中限宽 1440px、正文限宽 688px，
 * 宽屏上导航会离开边缘、内容区偏窄，这里全部放开。
 * 用 !important 是因为主题的 scoped 样式带 [data-v-*]，特异性更高。
 */
function writeTheme() {
  writeOut(
    '.vitepress/theme/index.js',
    `// 由 site/build-docs.mjs 生成，请勿手改。
import DefaultTheme from 'vitepress/theme'
import './custom.css'

export default DefaultTheme
`
  )
  writeOut(
    '.vitepress/theme/custom.css',
    `/* 由 site/build-docs.mjs 生成，请勿手改。 */

/* 整页铺满：默认 1440px 居中会把侧边栏和右侧目录挤到中间 */
:root {
  --vp-layout-max-width: 100% !important;
}

/* 正文不再限制 688px，随窗口自适应 */
.VPDoc .content-container,
.VPDoc.has-aside .content-container {
  max-width: none !important;
}

/* 收窄正文左右留白，把空间让给内容 */
@media (min-width: 960px) {
  .VPDoc {
    padding: 48px 16px 0 !important;
  }

  .VPDoc .content {
    padding: 0 16px 128px !important;
  }
}

/* 右侧「本页目录」贴近右边缘 */
.VPDoc .aside {
  padding-left: 24px !important;
  padding-right: 8px !important;
}

/* 代码块自动换行：站内代码块都是 JSON / 格式数据，长行不再需要横向滚动。
   主题默认 white-space: pre + code 宽度 fit-content，这里改成 pre-wrap 并让 code 跟随容器宽度。
   无语言标注的代码块外层是 <div class="language-">，同样能被 [class*='language-'] 命中。 */
.vp-doc [class*='language-'] pre,
.vp-doc [class*='language-'] code {
  white-space: pre-wrap !important;
  overflow-wrap: anywhere !important;
  word-break: normal !important;
}

.vp-doc [class*='language-'] code {
  width: auto !important;
  max-width: 100% !important;
}
`
  )
}

/** 站点图标：site/public/favicon.png 存在就拷贝，否则生成 SVG（蓝底白色 E） */
function writeFavicon() {
  fs.mkdirSync(outAbs('public'), { recursive: true })
  if (fs.existsSync(FAVICON_PNG)) {
    fs.copyFileSync(FAVICON_PNG, outAbs('public/favicon.png'))
    return
  }
  fs.writeFileSync(
    outAbs('public/favicon.svg'),
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" role="img" aria-label="EasyEDA 格式资料">
  <rect width="64" height="64" rx="14" fill="#1f6feb" />
  <path d="M18 16h28v7H26v7h17v7H26v7h20v7H18z" fill="#ffffff" />
</svg>
`
  )
}

// ───────────────────────── 7. 原始资源 ─────────────────────────

function copyRawAssets() {
  for (const f of listFiles('schemas', (p) => p.endsWith('.json'))) {
    const target = outAbs(`public/${f}`)
    fs.mkdirSync(path.dirname(target), { recursive: true })
    fs.copyFileSync(abs(f), target)
  }
  const license = abs('LICENSE')
  if (fs.existsSync(license)) {
    fs.mkdirSync(outAbs('public'), { recursive: true })
    fs.copyFileSync(license, outAbs('public/LICENSE'))
  }
}

// ───────────────────────── 主流程 ─────────────────────────

fs.rmSync(OUT, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 })
fs.mkdirSync(OUT, { recursive: true })

copyMarkdown()

const titleMap = new Map()
for (const tree of MD_TREES) {
  for (const f of listFiles(tree, (p) => p.endsWith('.md'))) titleMap.set(f, titleOfSource(f))
}
for (const f of ROOT_MD) {
  titleMap.set(f, titleOfSource(f))
}
for (const [k, v] of buildSchemaPages()) titleMap.set(k, v)
buildDirIndexes(titleMap)
buildHome(titleMap)
writeConfig(buildSidebar(titleMap))
writeTheme()
writeFavicon()
copyRawAssets()

console.log(
  `[build-docs] base=${BASE} markdown=${stats.md} schemaPages=${stats.schemaPages} ` +
    `indexPages=${stats.indexPages} linksRewritten=${stats.rewritten} backlinksStripped=${stats.stripped} ` +
    `-> ${path.relative(REPO, OUT)}`
)
