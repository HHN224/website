---
title: TypeScript 类型体操的边界在哪里
description: 类型系统很强大，但不是所有逻辑都应该写进类型里。
date: 2026-08-03
tags: [typescript, thoughts]
---

前几天 review 代码时看到一段 80 行的条件类型，用来从路由字符串里推导参数。它确实能用，但没有人看得懂。

## 一个合理的例子

从路径模板里提取参数，这是类型体操的经典用法，也是**值得**的：

```ts
type Params<T extends string> =
  T extends `${string}:${infer P}/${infer Rest}`
    ? { [K in P | keyof Params<Rest>]: string }
    : T extends `${string}:${infer P}`
      ? { [K in P]: string }
      : {};

type A = Params<'/users/:id/posts/:postId'>;
//   ^? { id: string; postId: string }
```

它短、意图清晰、调用方受益巨大。

## 什么时候该停下

我的经验法则：

1. 如果类型报错信息比代码本身还难读，停下。
2. 如果需要写注释解释「这个类型是怎么工作的」，考虑换个方式。
3. 如果运行时校验更简单（比如 `zod`），就用运行时校验。

类型是写给人看的文档，顺便让编译器检查。不要本末倒置。
