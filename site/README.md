# 文档站点（site/）

把仓库里的格式资料构建成 GitHub Pages 在线文档（VitePress），**中英双语**。

## 位置与约定

- 站点脚本、依赖声明与静态源文件都在 `main` 的 `site/` 里：
  `build-docs.mjs`、`package.json`、`package-lock.json`、`README.md`、`public/favicon.png`。
- `site/node_modules`、`site/docs`（生成物）、`site/dist` 被 `.gitignore` 忽略，不进版本控制。
- 内容来源是 `skill_zh-cn/` 与 `skill_en/`；仓库根的格式更新日志按语言分文件：
  `FORMATLOG_zh-cn.md` 给中文站，`FORMATLOG_en.md` 给英文站。
- 站点**只读取**仓库内容，所有改写都发生在生成目录 `site/docs/` 里；
  发布包只打 `skill_zh-cn/`、`skill_en/`，不含 `site/`。

## 语言

| 语言 | 站点路径 | 内容来源 |
|------|------|------|
| English（默认） | `/` | `skill_en/` |
| 简体中文 | `/zh-cn/` | `skill_zh-cn/` |

- 导航栏的语言切换菜单由 VitePress 根据 `locales` 的 `label` 自动生成。
- 每个语言有自己的顶部导航、侧边栏、首页、目录索引页与界面文案（`ZH` / `EN` 两套字符串在 `build-docs.mjs` 里）。

## 站点范围：只展示格式资料

- skill 内的 `README.md`、`SKILL.md` 不发布；仓库根的 `README.md` 也不发布。
- 首页 `index.md`（每种语言一份）由脚本生成：站点介绍 + 说明 + 建议阅读顺序（普通文档页，左侧导航可见）。
- 正文中指向未发布页面的整行返回链接（如「返回 SKILL.md 入口文档」）会被剔除；
  行内链接则改写为指向**该语言**的站点首页。
- 全站共用一条侧边栏，顺序即阅读顺序：开始（站点介绍 / 类型索引 / 格式更新日志）
  → 文档层 → 图元层 → 示例层 → JSON Schema。

## 不影响 skill 的保证

- 本目录的脚本**只读取**仓库内容，所有改写都发生在生成目录 `site/docs/` 里。
- `skill_zh-cn/`、`skill_en/` 下的 `SKILL.md`、`README.md`、`package.json`、`package-lock.json`、
  `validate.js`、`validate-source.js` 以及 `documents|primitives|examples|schemas` 都不会被修改。
- 站点依赖装在 `site/node_modules`（独立的 `site/package.json`），与 skill 的校验脚本依赖互不干扰。
- CI 通过 `actions/deploy-pages` 发布产物，不写回 `main`。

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

对每个语言各做一遍（`skill_en` → `site/docs/`，`skill_zh-cn` → `site/docs/zh-cn/`）：

1. 拷贝 Markdown：`documents/`、`primitives/`、`examples/`、`types-index.md`，
   以及仓库根的 `FORMATLOG_en.md` / `FORMATLOG_zh-cn.md`（各语言取自己那份，生成目录里统一叫 `FORMATLOG.md`）。
2. 为 `schemas/*.json` 各生成一个页面（语法高亮 + 复制按钮 + 原始 JSON 链接），
   并把原始 JSON 放进 `public/`（中文在 `public/zh-cn/`）。
3. 为 `documents|primitives|examples|schemas` 各生成一个目录索引页。
4. 生成首页 `index.md`（介绍 / 说明 / 阅读顺序 / 内容规模 / 查找技巧）。
5. 改写链接：`.json` → 对应页面、`dir/` → `dir/index.md`、未发布页面 → 该语言首页；
   并剔除整行的「返回 SKILL.md」链接。
6. 在代码块 / 行内代码之外把 `<tag>`、`{{ }}` 转成实体，避免被 Vue 当成组件或插值。
7. 生成 `.vitepress/config.mts`：`locales`（root / zh-cn）各自的导航与侧边栏、
   本地搜索（中文按「单字 + 双字」分词，中文界面文案）、favicon。
8. 生成 `.vitepress/theme/index.js` + `custom.css`：覆盖默认布局（取消 1440px 居中限宽与正文 688px 上限，
   左右导航贴边、中间内容区随窗口自适应），并让代码块自动换行（`white-space: pre-wrap`）。
9. 站点图标与左上角 logo：把 `site/public/favicon.png` 拷进生成目录的 `public/`，
   `head` 里用带 base 的地址引用，导航栏 `logo` 用同一张图；该文件缺失时退回生成 `favicon.svg`。

## 触发

`.github/workflows/docs.yml`：推送到 `main` 时构建并发布；也可在 Actions 里手动触发。

首次启用需要在仓库 **Settings → Pages → Build and deployment → Source** 选择 **GitHub Actions**。
