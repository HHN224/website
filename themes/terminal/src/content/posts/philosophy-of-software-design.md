---
title: 读《A Philosophy of Software Design》
description: 深模块、信息隐藏，以及「战术编程」的代价。
date: 2025-12-20
tags: [reading, design]
---

John Ousterhout 这本书很薄，但几乎每一章都能对应上我在工作中踩过的坑。

## 深模块

> The best modules are those whose interfaces are much simpler than their implementations.

一个好的模块应该**接口简单、实现深厚**。Unix 的文件 I/O 是经典例子：五个系统调用，背后是整个文件系统。

## 战术 vs 战略

战术编程追求「先让它跑起来」，每次只增加一点点复杂度。问题是复杂度是累积的，而且几乎不可逆。

书里建议把 10%–20% 的时间花在设计改进上。听起来不多，但长期看收益巨大。

## 我不太同意的地方

作者对「短函数」的批评有点矫枉过正。拆分函数的价值不只在于复用，也在于**命名** —— 一个好名字本身就是文档。
