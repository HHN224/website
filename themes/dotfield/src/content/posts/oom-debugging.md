---
title: 一次线上 OOM 排查记录
description: 从 pprof 火焰图到一个被遗忘的全局 map。
date: 2025-09-14
tags: [go, debugging]
---

某个周五下午，监控报警：一个服务的内存以每小时 200 MB 的速度稳定上涨。

## 第一步：确认是泄漏

先排除 GC 行为导致的「假上涨」。看 `go_memstats_heap_inuse_bytes`，确实单调递增，不是锯齿状。

## 第二步：抓 heap profile

```bash
curl -s http://localhost:6060/debug/pprof/heap > heap.out
go tool pprof -http=:8080 heap.out
```

火焰图里一个函数占了 70% 的 `inuse_space`：`(*Cache).Set`。

## 第三步：找到根因

```go
var sessions = map[string]*Session{} // 只写不删

func track(id string, s *Session) {
	sessions[id] = s
}
```

一个为了调试临时加的全局 map，上线时忘了删。每个请求都往里塞一个 session。

## 教训

- 临时代码要加 `// TODO(remove-before-merge)` 并在 CI 里检查
- 任何无界增长的集合都是潜在的泄漏
- pprof 永远值得默认开启（内网）
