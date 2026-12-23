// 站点全局配置 —— 改这里就能换成你自己的信息
export const SITE = {
  title: 'Mo',
  handle: 'mo',
  description: '一个后端工程师的工作笔记：系统、工具、以及偶尔的胡思乱想。',
  author: 'Mo',
  bio: '后端 / 基础设施工程师。相信好的软件像好的文章：短句、清晰、没有多余的字。',
  location: 'Hangzhou, CN',
  timezone: 'Asia/Shanghai',
  email: 'mo@example.com',
  lang: 'zh-CN',
  now: '在重写一个 Raft 实现，顺便读《Designing Data-Intensive Applications》第二遍。',
};

export const SOCIALS = [
  { name: 'github', href: 'https://github.com/' },
  { name: 'mastodon', href: 'https://mastodon.social/' },
  { name: 'mail', href: `mailto:${SITE.email}` },
  { name: 'rss', href: '/rss.xml' },
];

// 侧边栏文件树
export const NAV = [
  { name: 'posts/', href: '/posts' },
  { name: 'projects/', href: '/projects' },
  { name: 'about.md', href: '/about' },
];

export const PROJECTS = [
  { name: 'raft-lite', desc: '教学用 Raft 实现，带可视化的日志复制过程', lang: 'Go', stars: 842, year: 2026, href: 'https://github.com/' },
  { name: 'tq', desc: '像 jq 一样查询 TOML 文件', lang: 'Rust', stars: 1530, year: 2025, href: 'https://github.com/' },
  { name: 'pgwatch.nvim', desc: '在 Neovim 里看 Postgres 慢查询', lang: 'Lua', stars: 276, year: 2025, href: 'https://github.com/' },
  { name: 'mini-redis', desc: '用 1500 行 C 实现的 Redis 子集，支持 RESP', lang: 'C', stars: 401, year: 2024, href: 'https://github.com/' },
  { name: 'blog', desc: '这个站点。Astro + 一个 ASCII 甜甜圈', lang: 'Astro', stars: 0, year: 2026, href: 'https://github.com/' },
];
