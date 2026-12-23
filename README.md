<div align="center">

# website

克制、耐看的极客简约个人博客合集 —— Astro 5 + 原生 CSS / TypeScript，零 UI 框架。

[![Astro](https://img.shields.io/badge/Astro-5.18-BC52EE?style=for-the-badge&logo=astro&logoColor=white)](https://astro.build)
[![TypeScript](https://img.shields.io/badge/TypeScript-Strict-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![GitHub Stars](https://img.shields.io/github/stars/HHN224/website?style=for-the-badge)](https://github.com/HHN224/website/stargazers)

</div>

## 简介

本仓库使用 **npm workspaces** 收纳了多套风格各异的极客风静态博客主题。所有主题共享根目录依赖、互不干扰，既可以在本地并行预览，也可以任选其一直接部署到任意静态托管平台。

目前包含两套完整主题：

| 主题 | 路径 | 视觉风格 | 配色与字体 | 核心交互 |
| --- | --- | --- | --- | --- |
| **Dotfield** (`~/blog`) | [`themes/dotfield/`](themes/dotfield/) | 极简单栏、现代排版 | 冷白 / 纯黑 + 终端绿<br>`Inter` + `JetBrains Mono` | 首页交互点阵（推开 + 涟漪）、`Ctrl K` 命令面板、圆形扩散切主题 |
| **Terminal** (`mo@blog`) | [`themes/terminal/`](themes/terminal/) | 双栏文件树、Vim 编辑器美学 | 暖纸 / 暖黑 + 琥珀色<br>`IBM Plex Sans` + `IBM Plex Mono` | 可拖拽 ASCII 甜甜圈（`donut.c`）、底部 Vim 状态栏（`/` `:` `j/k` `t` `?`）、`ls -l` 列表 |

---

## 预览

### 1. Dotfield — 极简单栏 + 交互点阵

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/preview/dotfield/home-dark.png">
  <img src="docs/preview/dotfield/home-light.png" width="100%" alt="Dotfield 主题首页，展示交互点阵、个人简介和最近发布的文章">
</picture>

<p align="center">
  <a href="docs/preview/dotfield/home-light.png">浅色首页</a> ·
  <a href="docs/preview/dotfield/home-dark.png">深色首页</a> ·
  <a href="themes/dotfield/README.md">主题文档</a>
</p>

<table>
  <tr>
    <th width="50%">文章页（代码高亮 + 右侧浮动目录）</th>
    <th width="50%">命令面板（Ctrl/⌘ K）</th>
  </tr>
  <tr>
    <td><a href="docs/preview/dotfield/article.png"><img src="docs/preview/dotfield/article.png" width="100%" alt="Dotfield 文章页中的 Go 代码高亮和浮动目录"></a></td>
    <td><a href="docs/preview/dotfield/palette.png"><img src="docs/preview/dotfield/palette.png" width="100%" alt="Dotfield 命令面板模糊搜索结果"></a></td>
  </tr>
</table>

### 2. Terminal — 双栏文件树 + Vim 状态栏

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/preview/terminal/home-dark.png">
  <img src="docs/preview/terminal/home-light.png" width="100%" alt="Terminal 主题首页，展示左侧文件树导航、ASCII 旋转甜甜圈、ls -l 文章列表和底部 Vim 状态栏">
</picture>

<p align="center">
  <a href="docs/preview/terminal/home-light.png">浅色首页</a> ·
  <a href="docs/preview/terminal/home-dark.png">深色首页</a> ·
  <a href="themes/terminal/README.md">主题文档</a>
</p>

<table>
  <tr>
    <th width="50%">文章页（左侧展开目录 + [yank] 代码块）</th>
    <th width="50%">Vim 命令模式（:）</th>
  </tr>
  <tr>
    <td><a href="docs/preview/terminal/article.png"><img src="docs/preview/terminal/article.png" width="100%" alt="Terminal 文章页中的表格、Go 代码块和左侧展开目录"></a></td>
    <td><a href="docs/preview/terminal/command.png"><img src="docs/preview/terminal/command.png" width="100%" alt="Terminal 主题按冒号打开的底部命令模式补全列表"></a></td>
  </tr>
</table>

---

## 快速开始

需要 Node.js 18+。在仓库根目录安装一次依赖即可同时运行两套主题：

```bash
git clone https://github.com/HHN224/website.git
cd website
npm install
```

启动本地开发服务器：

```bash
npm run dev:dotfield   # 启动 Dotfield 主题 -> http://localhost:4321
npm run dev:terminal   # 启动 Terminal 主题 -> http://localhost:4322
```

构建生产静态文件：

```bash
npm run build           # 同时构建所有主题
npm run build:dotfield  # 仅构建 themes/dotfield/dist/
npm run build:terminal  # 仅构建 themes/terminal/dist/
```

---

## 项目结构

```text
website/
├── docs/
│   └── preview/
│       ├── dotfield/          # Dotfield 主题预览截图
│       └── terminal/          # Terminal 主题预览截图
├── themes/
│   ├── dotfield/              # 主题 1：极简单栏 + 交互点阵
│   └── terminal/              # 主题 2：双栏文件树 + Vim 状态栏
├── package.json               # npm workspaces 根配置与快捷脚本
└── README.md
```

---

## 文档与自定义

每套主题都是独立的 Astro 项目，直接修改对应目录下的配置文件和 Markdown 文章即可：

| 资源 | 说明 |
| --- | --- |
| [`themes/dotfield/README.md`](themes/dotfield/README.md) | Dotfield 主题特性、配色变量与写作指南 |
| [`themes/terminal/README.md`](themes/terminal/README.md) | Terminal 主题特性、Vim 快捷键与写作指南 |
| `themes/<theme>/src/config.ts` | 修改站长信息、简介、社交链接与项目列表 |
| `themes/<theme>/src/content/posts/` | 新增或编辑 `.md` 文章 |
| `themes/<theme>/astro.config.mjs` | 修改正式域名（`site`）以生成正确的 RSS 与 canonical 链接 |

### 部署

部署到 Vercel、Cloudflare Pages 或 Netlify 时，将 **Root Directory** 设为你想上线的主题目录（`themes/dotfield` 或 `themes/terminal`），构建命令使用 `npm run build`，输出目录为 `dist`。

---

<div align="center">

[![Star History Chart](https://api.star-history.com/svg?repos=HHN224/website&type=Date)](https://star-history.com/#HHN224/website&Date)

</div>
