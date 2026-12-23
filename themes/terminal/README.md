# mo@blog

偏终端与编辑器美学（Vim / Unix）的极简个人博客。Astro 5 + 原生 CSS/TS，无 UI 框架。

## 页面预览

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../../docs/preview/terminal/home-dark.png">
  <img src="../../docs/preview/terminal/home-light.png" width="100%" alt="mo@blog 首页，展示左侧文件树导航、ASCII 旋转甜甜圈、ls -l 风格文章列表和底部 Vim 状态栏">
</picture>

<p align="center">
  <a href="../../docs/preview/terminal/home-light.png">浅色首页</a> ·
  <a href="../../docs/preview/terminal/home-dark.png">深色首页</a>
</p>

<table>
  <tr>
    <th width="50%">文章页（左侧目录展开 + 代码块）</th>
    <th width="50%">Vim 命令模式（:）</th>
  </tr>
  <tr>
    <td><a href="../../docs/preview/terminal/article.png"><img src="../../docs/preview/terminal/article.png" width="100%" alt="文章页中的表格、Go 代码块和左侧展开目录"></a></td>
    <td><a href="../../docs/preview/terminal/command.png"><img src="../../docs/preview/terminal/command.png" width="100%" alt="按冒号打开底部 Vim 命令模式补全列表"></a></td>
  </tr>
</table>

## 开发

```bash
# 在仓库根目录安装一次依赖即可
npm install
npm run dev:terminal     # http://localhost:4322
npm run build:terminal   # 输出到 themes/terminal/dist/
```

## 自定义

| 想改什么                     | 位置                                   |
| ---------------------------- | -------------------------------------- |
| 名字 / 简介 / now / 社交 / 项目 | `src/config.ts`                     |
| 配色（暖纸 / 暖黑 / 琥珀色） | `src/styles/global.css` 顶部变量       |
| 正文与代码块样式             | `src/styles/prose.css`                 |
| 域名（RSS / canonical）      | `astro.config.mjs` 的 `site`           |
| 首页 ASCII 甜甜圈            | `src/components/AsciiDonut.astro`      |

## 写文章

在 `src/content/posts/` 新建 `xxx.md`：

```md
---
title: 标题
description: 一句话摘要
date: 2026-12-21
tags: [go, systems]
draft: false
---

正文……
```

## 特性

- **左侧文件树导航 + 右侧阅读区**：阅读文章时目录会直接展开在左侧 `posts/` 下方并高亮当前章节
- **底部 Vim 状态栏**：显示当前模式、路径、滚动百分比与时钟
  - `/` 或 `Ctrl/⌘ K`：进入 `SEARCH` 模式模糊搜索文章与页面
  - `:`：进入 `COMMAND` 模式（`:theme`、`:posts`、`:projects`、`:about`、`:mail`、`:top`、`:help`、`:q`）
  - `j` / `k`、`d` / `u`、`gg` / `G`：滚动导航
  - `t`：切换明暗主题（终端逐行刷新过渡）
  - `?`：查看快捷键帮助
- **首页交互 ASCII 甜甜圈（`donut.c`）**：跟随光标轻微偏转，可鼠标拖拽旋转，离开视口自动暂停，尊重 `prefers-reduced-motion`
- **`ls -l` 风格文章列表**与**表格化项目列表**
- **文章页**：YAML Frontmatter 头部、Markdown `#` 标题锚点、终端顶栏代码块 + `[yank]` 复制、Rose Pine 双主题高亮、`:bprev` / `:bnext` 翻页
