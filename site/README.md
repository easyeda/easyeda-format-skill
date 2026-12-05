# 文档站点（site/）

把仓库里的格式资料（`types-index.md`、`FORMATLOG.md`、`documents/`、`primitives/`、
`examples/`、`schemas/`）构建成 GitHub Pages 在线文档（VitePress）。

## 分支约定

- **站点脚本只存在于 `site` 分支**（本分支，孤儿分支，只含 `site/`）。
- `main` 分支不包含 `site/`，并且 `.gitignore` 忽略整个 `site/`：
  clone `main` 装 skill 的用户不会在技能目录里看到任何站点文件。
- 格式资料（`documents/`、`primitives/`、`examples/`、`schemas/`、`types-index.md`、
  `FORMATLOG.md`）始终在 `main`，本分支不复制它们，构建时从 `main` 的检出读取。
- CI（`main` 上的 `.github/workflows/docs.yml`）在构建前把本分支的 `site/` 取出来：

  ```bash
  git fetch --depth=1 origin site
  git checkout FETCH_HEAD -- site/
  ```

### 改站点脚本的流程

```bash
# 方式一：单独开一个 worktree 编辑 site 分支（推荐）
git worktree add ../easyeda-format-skill-site site
cd ../easyeda-format-skill-site/site && npm install
# 改完 commit / push 到 site 分支

# 方式二：在 main 的检出里临时取出脚本（main 忽略 site/，不会污染工作区）
git fetch origin site
git checkout FETCH_HEAD -- site/
```

脚本改完推 `site` 分支即可；想让线上生效，在 Actions 里手动触发 `docs`，或往 `main` 推一次。

## 站点范围：只展示格式资料

- 仓库的 `README.md`、`SKILL.md`、`CHANGELOG.md` **不发布**（属于 skill / 仓库说明，不是格式资料）。
- 首页 `index.md` 由脚本生成：站点介绍 + 说明 + 建议阅读顺序（普通文档页，左侧导航可见）。
- 正文中指向未发布页面的整行返回链接（如「返回 SKILL.md 入口文档」）会被剔除；
  行内链接则改写为指向站点首页。
- 全站共用一条侧边栏，顺序即阅读顺序：开始（站点介绍 / 类型索引 / 格式更新日志）
  → 文档层 → 图元层 → 示例层 → JSON Schema。

## 不影响 skill 的保证

- 本目录的脚本**只读取**仓库内容，所有改写都发生在生成目录 `site/docs/` 里。
- 仓库中的 `SKILL.md`、`package.json`、`package-lock.json`、`validate.js`、
  `validate-source.js` 以及 `documents|primitives|examples|schemas` 都不会被修改。
- 站点依赖装在 `site/node_modules`（独立的 `site/package.json`），与 skill 的校验脚本依赖互不干扰。
- CI 通过 `actions/deploy-pages` 发布产物，不写回 `main`，也不需要 `gh-pages` 分支。

## 本地使用

```bash
cd site
npm install
npm run docs:dev      # 组装 + 本地预览（http://localhost:5173）
npm run docs:build    # 组装 + 构建到 site/docs/.vitepress/dist
```

> 注意：脚本读取的是**上一级目录**（仓库根）的格式资料。在 `site` 分支里没有这些文件，
> 本地预览要在 `main` 的检出里做（先按上面的「方式二」取出 `site/`）。

本地想按线上的子路径预览：

```bash
# Windows Git Bash 需要加 MSYS_NO_PATHCONV=1，否则 BASE_PATH 会被当成路径改写
MSYS_NO_PATHCONV=1 BASE_PATH=/easyeda-format-skill/ npm run docs:build
```

## 构建做了什么（build-docs.mjs）

1. 拷贝 Markdown：`documents/`、`primitives/`、`examples/`、`types-index.md`、`FORMATLOG.md`。
2. 为 `schemas/*.json` 各生成一个页面（语法高亮 + 复制按钮 + 原始 JSON 链接），并把原始 JSON 放进 `public/`。
3. 为 `documents|primitives|examples|schemas` 各生成一个目录索引页。
4. 生成首页 `index.md`（介绍 / 说明 / 阅读顺序 / 内容规模）。
5. 改写链接：`.json` → 对应页面、`dir/` → `dir/index.md`、未发布页面 → 站点首页；并剔除整行的「返回 SKILL.md」链接。
6. 在代码块 / 行内代码之外把 `<tag>`、`{{ }}` 转成实体，避免被 Vue 当成组件或插值。
7. 生成 `.vitepress/config.mts`：顶部导航、全站统一侧边栏、本地搜索（中文按「单字 + 双字」分词）。

## 触发

`.github/workflows/docs.yml`：推送到 `main` 时构建并发布；也可在 Actions 里手动触发。

首次启用需要在仓库 **Settings → Pages → Build and deployment → Source** 选择 **GitHub Actions**。
