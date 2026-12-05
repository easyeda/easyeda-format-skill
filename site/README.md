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

### 改站点脚本的流程（调试 → 同步 → 推送 → 生效）

站点脚本有两个副本：

| 位置 | 作用 | 是否受版本控制 |
|---|---|---|
| `main` 工作区里的 `site/` | 本地调试 / 预览（要读上一级目录的格式资料，只能在这里预览） | 否（`main` 忽略 `site/`） |
| `site` 分支 worktree 里的 `site/` | 唯一受版本控制的副本，CI 取的就是它 | 是 |

所以流程是「在 main 工作区调好 → 同步到 worktree → 提交推送」：

```bash
# 1. 在 main 工作区调试（改动不会出现在 git status）
cd site
npm run docs:dev            # 改 build-docs.mjs 后刷新即可预览

# 2. 把改好的文件同步到 site 分支的 worktree
cp build-docs.mjs ../../easyeda-format-skill-site/site/
cp README.md       ../../easyeda-format-skill-site/site/     # 改了就一起同步
cp -r public       ../../easyeda-format-skill-site/site/     # 站点图标等静态源文件

# 3. 在 worktree 里提交并推送（已跟踪 origin/site，直接 git push）
cd ../../easyeda-format-skill-site
git add -A && git commit -m "..." && git push

# 4. 让线上生效：Actions → docs → Run workflow（或往 main 推一次）
```

首次准备 worktree（只需一次）：

```bash
git worktree add ../easyeda-format-skill-site site
cd ../easyeda-format-skill-site/site && npm install
```

不想用 worktree 时，可以直接在主工作区 `git switch site` 改完提交再 `git switch main`，代价是：

- 切到 `site` 期间 `main` 的格式资料会从工作区消失，**无法本地预览**
- 切回 `main` 后 `site/` 只剩 `node_modules/`、`docs/`，源文件要重新取回：`git checkout site -- site/`

实测要注意的两点：

- 从 `main` 切到 `site`，或执行 `git checkout site -- site/` / `git checkout FETCH_HEAD -- site/`，
  会**静默覆盖** `main` 工作区里 `site/` 的未提交改动（这些文件在 `main` 上是「未跟踪 + 被忽略」，
  git 不给任何提示）。有未提交改动时先备份，或先提交到 `site` 分支。
- `site/node_modules`、`site/docs` 是被忽略的目录，来回切分支不会丢，不用重装依赖。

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

> 注意：脚本读取的是**上一级目录**（仓库根）的格式资料。`site` 分支里没有这些文件，
> 本地预览只能在 `main` 的检出里做（`site/` 已在那里，被忽略）。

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
8. 生成 `.vitepress/theme/index.js` + `custom.css`：覆盖默认布局（取消 1440px 居中限宽与正文 688px 上限，
   左右导航贴边、中间内容区随窗口自适应），并让代码块自动换行（`white-space: pre-wrap`，
   长 JSON 行不再需要横向滚动）。
9. 站点图标与左上角 logo：把 `site/public/favicon.png`（随本分支提交的静态源文件）拷进生成目录的
   `public/`，`head` 里用带 base 的地址引用，导航栏 `logo` 用同一张图；该文件缺失时退回生成 `favicon.svg`。

## 触发

`.github/workflows/docs.yml`：推送到 `main` 时构建并发布；也可在 Actions 里手动触发。

首次启用需要在仓库 **Settings → Pages → Build and deployment → Source** 选择 **GitHub Actions**。
