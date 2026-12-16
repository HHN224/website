# ~/blog

极简、偏极客风格的个人博客。Astro 5 + 原生 CSS/TS，无 UI 框架。

## 开发

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # 输出到 dist/，任意静态托管均可
```

## 自定义

| 想改什么             | 位置                                   |
| -------------------- | -------------------------------------- |
| 名字 / 简介 / 社交链接 / 项目 | `src/config.ts`                 |
| 配色（明 / 暗 / 强调色）   | `src/styles/global.css` 顶部变量     |
| 正文排版             | `src/styles/prose.css`                 |
| 域名（RSS / canonical） | `astro.config.mjs` 的 `site`         |
| 首页点阵效果         | `src/components/DotField.astro`        |

## 写文章

在 `src/content/posts/` 新建 `xxx.md`：

```md
---
title: 标题
description: 一句话摘要
date: 2026-12-15
tags: [go, thoughts]
draft: false
---

正文……
```

## 特性

- 明暗主题（跟随系统 + 手动切换，圆形扩散过渡）
- `Ctrl/⌘ K` 或 `/` 打开命令面板：模糊搜索文章、页面、操作
- 首页交互点阵（光标推开 / 点击涟漪），不可见时自动暂停，尊重 `prefers-reduced-motion`
- 文章页：阅读进度条、浮动目录高亮、标题锚点、代码一键复制、Shiki 双主题高亮
- 页面切换 View Transitions + hover 预取
- 归档按年份分组、标签页、RSS、404
