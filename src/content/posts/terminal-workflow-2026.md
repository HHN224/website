---
title: 我的终端工作流（2026 版）
description: WezTerm、tmux、Neovim 与一些小工具，以及背后的取舍。
date: 2026-10-12
tags: [tools, terminal]
---

每年都会重新审视一次自己的工具链。今年的变化不大，但有几个小改动带来了很明显的体验提升。

## 终端：WezTerm

从 iTerm2 换到 WezTerm 已经两年了。最大的理由是**配置即代码** —— 它用 Lua 配置，可以放进 dotfiles 里版本管理。

```lua
local wezterm = require 'wezterm'
return {
  font = wezterm.font 'JetBrains Mono',
  font_size = 14.0,
  color_scheme = 'Vitesse Dark',
  window_decorations = 'RESIZE',
  hide_tab_bar_if_only_one_tab = true,
}
```

## 会话：tmux

我只用 tmux 做两件事：会话持久化和分屏。前缀键改成了 <kbd>Ctrl</kbd> + <kbd>a</kbd>。

## 几个小工具

- `zoxide` —— 比 `cd` 聪明的跳转
- `fzf` —— 一切模糊搜索的基础
- `ripgrep` + `fd` —— 替代 `grep` 和 `find`
- `lazygit` —— 复杂的 rebase 时很省心

```bash
# 一个我每天都用的函数：模糊搜索并打开文件
fe() {
  local file
  file=$(fd --type f | fzf --preview 'bat --color=always {}') && nvim "$file"
}
```

## 原则

工具应该让你**忘记它的存在**。如果一个配置需要我每周都去调，那它大概就不适合我。
