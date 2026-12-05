# 文档站点（site/）

把仓库里的 `documents/`、`primitives/`、`examples/`、`schemas/` 与顶层 Markdown 构建成
GitHub Pages 在线文档（VitePress）。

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

本地想按线上的子路径预览：

```bash
# Windows Git Bash 需要加 MSYS_NO_PATHCONV=1，否则 BASE_PATH 会被当成路径改写
MSYS_NO_PATHCONV=1 BASE_PATH=/easyeda-format-skill/ npm run docs:build
```

## 构建做了什么（build-docs.mjs）

1. 拷贝 Markdown：`documents/`、`primitives/`、`examples/`、顶层 5 个文件（`README.md` → 首页 `index.md`）。
2. 为 `schemas/*.json` 各生成一个页面（语法高亮 + 复制按钮 + 原始 JSON 链接），并把原始 JSON 放进 `public/`。
3. 为 `documents|primitives|examples|schemas` 各生成一个目录索引页。
4. 改写链接：`.json` → 对应页面、`dir/` → `dir/index.md`、`README.md` → `index.md`（相对路径结构不变）。
5. 在代码块 / 行内代码之外把 `<tag>`、`{{ }}` 转成实体，避免被 Vue 当成组件或插值。
6. 生成 `.vitepress/config.mts`：导航、分域侧边栏、本地搜索（中文按「单字 + 双字」分词）。

## 触发

`.github/workflows/docs.yml`：推送到 `main` 时构建并发布；也可在 Actions 里手动触发。

首次启用需要在仓库 **Settings → Pages → Build and deployment → Source** 选择 **GitHub Actions**。
