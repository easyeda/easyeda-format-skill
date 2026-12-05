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

/** 整棵拷贝的 Markdown 目录 */
const MD_TREES = ['documents', 'primitives', 'examples']
/** 顶层 Markdown：README.md 映射为站点首页 index.md */
const ROOT_MD = ['README.md', 'SKILL.md', 'CHANGELOG.md', 'FORMATLOG.md', 'types-index.md']

const stats = { md: 0, schemaPages: 0, indexPages: 0, rewritten: 0 }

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
 * 链接改写。目录结构在 site/docs 中原样镜像，所以相对路径只需改「目标形态」：
 *   x.json  → x.md      （每个 Schema 生成一个可读页面）
 *   dir/    → dir/index.md（每个目录生成一个索引页）
 *   README.md → index.md
 * 绝对路径 / 外链 / 纯锚点一律不动。
 */
function rewriteLinks(text) {
  let count = 0
  const out = text.replace(/\]\(([^)\s]+)((?:\s+"[^"]*")?)\)/g, (all, target, title = '') => {
    if (/^(https?:|mailto:|tel:|#|\/)/i.test(target)) return all
    const cut = target.search(/[?#]/)
    const p = cut === -1 ? target : target.slice(0, cut)
    const suffix = cut === -1 ? '' : target.slice(cut)
    if (!p) return all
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
  return { text: out, count }
}

function transformMarkdown(src) {
  const normalized = src.replace(/\r\n/g, '\n')
  const { fm, body } = splitFrontmatter(normalized)
  const escaped = escapeVue(body)
  const { text, count } = rewriteLinks(escaped)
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
    const { text, count } = transformMarkdown(src)
    stats.rewritten += count
    const target = f === 'README.md' ? 'index.md' : f
    writeOut(target, text)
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

// ───────────────────────── 4. VitePress 配置 ─────────────────────────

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
  const sidebar = {}

  const docFiles = listOutFiles('documents', (p) => p.endsWith('.md')).filter((f) => f !== 'documents/index.md')
  sidebar['/documents/'] = [
    { text: '文档层', items: [{ text: '总览', link: '/documents/' }, ...groupItems(docFiles, titleMap)] }
  ]

  for (const tree of ['primitives', 'examples']) {
    const files = listOutFiles(tree, (p) => p.endsWith('.md')).filter((f) => f !== `${tree}/index.md`)
    const byDomain = new Map()
    for (const f of files) {
      const domain = f.split('/')[1]
      if (!byDomain.has(domain)) byDomain.set(domain, [])
      byDomain.get(domain).push(f)
    }
    sidebar[`/${tree}/`] = [
      { text: TREE_LABEL[tree], items: [{ text: '总览', link: `/${tree}/` }] },
      ...[...byDomain.entries()]
        .sort((a, b) => a[0].localeCompare(b[0]))
        .map(([domain, list]) => ({
          text: domain,
          collapsed: true,
          items: groupItems(list, titleMap)
        }))
    ]
  }

  const schemaFiles = listOutFiles('schemas', (p) => p.endsWith('.md')).filter((f) => f !== 'schemas/index.md')
  const buckets = new Map(SCHEMA_GROUPS.map(([, label]) => [label, []]))
  for (const f of schemaFiles) {
    const base = path.basename(f)
    const hit = SCHEMA_GROUPS.find(([re]) => re.test(base))
    buckets.get(hit[1]).push(f)
  }
  sidebar['/schemas/'] = [
    { text: 'JSON Schema', items: [{ text: '总览', link: '/schemas/' }] },
    ...[...buckets.entries()]
      .filter(([, list]) => list.length)
      .map(([label, list]) => ({ text: `${label}（${list.length}）`, collapsed: true, items: groupItems(list, titleMap) }))
  ]

  sidebar['/'] = [
    {
      text: '项目',
      items: [
        { text: '首页', link: '/' },
        { text: '类型索引', link: '/types-index' },
        { text: 'SKILL 说明', link: '/SKILL' },
        { text: '格式更新日志', link: '/FORMATLOG' },
        { text: '更新日志', link: '/CHANGELOG' }
      ]
    }
  ]

  return sidebar
}

function writeConfig(sidebar) {
  const nav = [
    { text: '首页', link: '/' },
    { text: '类型索引', link: '/types-index' },
    { text: '文档层', link: '/documents/' },
    { text: '图元层', link: '/primitives/' },
    { text: '示例层', link: '/examples/' },
    { text: 'Schema', link: '/schemas/' },
    { text: '更新日志', link: '/CHANGELOG' }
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
  title: 'EasyEDA Format Skill',
  description: '嘉立创EDA（EasyEDA）格式资料在线文档：文档层 / 图元层 / 示例层 / JSON Schema',
  ignoreDeadLinks: [(url) => !/\\.md(\\?|#|$)/.test(url)],
  themeConfig: {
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

// ───────────────────────── 5. 原始资源 ─────────────────────────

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

fs.rmSync(OUT, { recursive: true, force: true })
fs.mkdirSync(OUT, { recursive: true })

copyMarkdown()

const titleMap = new Map()
for (const tree of MD_TREES) {
  for (const f of listFiles(tree, (p) => p.endsWith('.md'))) titleMap.set(f, titleOfSource(f))
}
for (const f of ROOT_MD) {
  if (f === 'README.md') continue
  titleMap.set(f, titleOfSource(f))
}
for (const [k, v] of buildSchemaPages()) titleMap.set(k, v)
buildDirIndexes(titleMap)
writeConfig(buildSidebar(titleMap))
copyRawAssets()

console.log(
  `[build-docs] base=${BASE} markdown=${stats.md} schemaPages=${stats.schemaPages} ` +
    `indexPages=${stats.indexPages} linksRewritten=${stats.rewritten} -> ${path.relative(REPO, OUT)}`
)
