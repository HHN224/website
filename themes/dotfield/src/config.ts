// 站点全局配置 —— 改这里就能换成你自己的信息
export const SITE = {
  title: 'Lin',
  handle: 'lin',
  description: '写代码，也写字。关于工程、工具与一些慢思考。',
  author: 'Lin',
  bio: '软件工程师。喜欢终端、类型系统和把复杂的东西讲简单。',
  location: 'Shanghai, CN',
  email: 'hi@example.com',
  lang: 'zh-CN',
};

export const SOCIALS = [
  { name: 'GitHub', href: 'https://github.com/' },
  { name: 'X', href: 'https://x.com/' },
  { name: 'Email', href: `mailto:${SITE.email}` },
  { name: 'RSS', href: '/rss.xml' },
];

export const NAV = [
  { name: 'posts', href: '/posts' },
  { name: 'projects', href: '/projects' },
  { name: 'about', href: '/about' },
];

export const PROJECTS = [
  {
    name: 'termdeck',
    desc: '在终端里做幻灯片。Markdown 进，ANSI 出。',
    tags: ['Rust', 'CLI'],
    href: 'https://github.com/',
    stars: '1.2k',
  },
  {
    name: 'tiny-kv',
    desc: '一个用来学习 LSM-Tree 的极简 KV 存储，约 2000 行。',
    tags: ['Go', 'Storage'],
    href: 'https://github.com/',
    stars: '640',
  },
  {
    name: 'dotfiles',
    desc: '我的 zsh / neovim / tmux 配置，开箱即用。',
    tags: ['Shell', 'Lua'],
    href: 'https://github.com/',
    stars: '310',
  },
  {
    name: 'this-blog',
    desc: '你正在看的这个站点。Astro + 零 JS 框架 + 一点点 Canvas。',
    tags: ['Astro', 'CSS'],
    href: 'https://github.com/',
    stars: '—',
  },
];
