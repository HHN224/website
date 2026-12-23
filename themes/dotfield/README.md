# ~/blog

极简、偏极客风格的个人博客。Astro 5 + 原生 CSS/TS，无 UI 框架。

## 页面预览

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../../docs/preview/dotfield/home-dark.png">
  <img src="../../docs/preview/dotfield/home-light.png" width="100%" alt="博客首页，展示交互点阵、个人简介和最近发布的文章">
</picture>

<p align="center">
  <a href="../../docs/preview/dotfield/home-light.png">浅色首页</a> ·
  <a href="../../docs/preview/dotfield/home-dark.png">深色首页</a>
</p>

<table>
  <tr>
    <th width="50%">文章页</th>
    <th width="50%">命令面板</th>
  </tr>
  <tr>
    <td><a href="../../docs/preview/dotfield/article.png"><img src="../../docs/preview/dotfield/article.png" width="100%" alt="文章页中的 Go 代码高亮和浮动目录"></a></td>
    <td><a href="../../docs/preview/dotfield/palette.png"><img src="../../docs/preview/dotfield/palette.png" width="100%" alt="在命令面板输入 go，找到两篇相关文章"></a></td>
  </tr>
</table>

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
