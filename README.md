# jkpa 的博客

基于 [VitePress](https://vitepress.dev) + [vitepress-blogs 主题](https://github.com/chunge16/vitepress-blogs)（MIT）搭建的个人博客，部署在 GitHub Pages。

线上地址：https://njx1998.github.io/jkpa/

## 写新文章

在 `docs/blog/posts/` 对应年份目录下新建 Markdown 文件：

```yaml
---
date: 2026-11-17
title: '文章标题'
category: article
tags:
  - blog
---
```

推送到 `main` 分支后，GitHub Actions 会自动构建并发布。

- `category` 取值：`article`（随笔）、`tutorial`（教程）、`document`（文档）
- `description` 可选，用于 SEO 描述与社交分享卡片；不写则自动取正文首段

## 本地开发

```bash
npm install
npm run dev        # 本地预览 http://localhost:5173
npm run build      # 构建到 docs/.vitepress/dist
npm run preview    # 预览构建产物
npm run clean      # 清理 dist 与 cache
```

> `npm run build` 会依次执行：VitePress 构建 → 字体精简 → 生成 RSS。
> 如需只跑 VitePress 构建，用 `npm run build:only`。

## 目录结构

```
docs/
├── .vitepress/
│   ├── config.js          # 站点配置（导航、SEO、搜索、构建钩子）
│   └── theme/
│       ├── index.js       # 主题入口
│       └── style.css      # 视觉变量与自定义样式
├── blog/
│   ├── posts/2026/        # 文章
│   ├── authors/           # 作者信息
│   ├── index.md           # 博客首页
│   ├── tags.md            # 标签页
│   └── archives.md        # 档案页
├── projects/index.md      # 项目页
├── public/
│   ├── images/            # 头像与背景图
│   ├── ipai/              # 知识产权工作台在线演示（单文件，浏览器本地运行）
│   └── studio/            # 可视化风格编辑器
├── index.md               # 首页
└── 404.md                 # 自定义 404
scripts/
├── cleanup-fonts.mjs      # 构建后剔除用不到的 Inter 非拉丁字体子集
└── gen-rss.mjs            # 构建后生成 feed.rss
```

## 构建期脚本

两个脚本都零额外依赖，在 `vitepress build` 之后运行：

**`cleanup-fonts.mjs`** — VitePress 默认主题内置 14 个 Inter 字体分片。中文站点的中文字形由系统字体承担，浏览器只会请求 latin 两片，其余 12 片（cyrillic / greek / vietnamese / latin-ext）永不被请求，却会占用约 490 KB 仓库体积。脚本删除这些文件，并从产物 CSS 中移除对应的 `@font-face` 规则，最后校验剩余字体引用是否都存在。

**`gen-rss.mjs`** — 扫描 `docs/blog/posts/` 下的 frontmatter 生成 `/feed.rss`，供 RSS 阅读器订阅。生成后在 `<head>` 中有 `<link rel="alternate" type="application/rss+xml">` 指向它。

## 部署

`.github/workflows/deploy.yml`：

- 触发：推送到 `main` 或手动 `workflow_dispatch`
- Node 22 + `npm ci`（启用 npm 缓存）
- 构建后在 Actions Summary 输出产物体积与最大的 10 个文件
- 通过 `actions/deploy-pages` 发布

站点挂在 `/jkpa/` 子路径下，`base` 在 `docs/.vitepress/config.js` 中统一配置。换仓库名或域名时只需改 `BASE` 与 `SITE_URL` 两个常量。

## 换域名 / 换仓库名

1. 修改 `docs/.vitepress/config.js` 里的 `SITE_URL` 与 `BASE`
2. 修改 `docs/.vitepress/theme/style.css` 中的 `--jkpa-img-bg*` 四个背景图路径
3. 修改 `docs/public/robots.txt` 里的 `Sitemap:` 地址

## 许可

文章内容版权归作者所有；站点代码遵循 MIT。
