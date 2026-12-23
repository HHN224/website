---
title: 用 2000 行 Go 理解 LSM-Tree
description: 从 MemTable 到 SSTable，再到 Compaction —— 一个能跑的极简实现。
date: 2026-11-28
tags: [storage, go]
---

LSM-Tree（Log-Structured Merge-Tree）几乎是现代写密集型存储的标配：LevelDB、RocksDB、Cassandra、TiKV 底下都是它。但大多数介绍停留在「顺序写快」这一句话。这篇文章试着用一个能跑的小实现，把它拆开来看。

## 为什么是顺序写

磁盘（哪怕是 SSD）对顺序写和随机写的表现差异巨大。B+Tree 每次更新都可能触发随机 I/O，而 LSM-Tree 的思路很朴素：**先写内存，攒够了一次性刷盘**。

| 结构     | 写放大 | 读放大 | 空间放大 |
| -------- | ------ | ------ | -------- |
| B+Tree   | 中     | 低     | 低       |
| LSM-Tree | 高     | 中     | 中       |

代价是读路径变复杂了，以及后台需要不停地合并文件。

## MemTable

内存里的有序结构。我用了跳表，因为实现简单、并发友好：

```go
type MemTable struct {
	mu   sync.RWMutex
	sl   *skiplist.SkipList
	size int
}

func (m *MemTable) Put(key, value []byte) {
	m.mu.Lock()
	defer m.mu.Unlock()
	m.sl.Set(key, value)
	m.size += len(key) + len(value)
}
```

当 `size` 超过阈值（比如 4 MB），它就变成 *immutable*，由后台协程刷成 SSTable。

### WAL

内存会丢，所以每次写 MemTable 之前先追加一条 WAL 记录：

```go
func (w *WAL) Append(op byte, key, val []byte) error {
	buf := encode(op, key, val)
	if _, err := w.f.Write(buf); err != nil {
		return err
	}
	return w.f.Sync() // 真实系统里会做 group commit
}
```

## SSTable

SSTable 是不可变的有序文件。一个最小可用的布局：

```text
+-------------+-------------+-----+-------------+--------+
| data block  | data block  | ... | index block | footer |
+-------------+-------------+-----+-------------+--------+
```

- **data block**：按 key 排序的 kv 对，默认 4 KB
- **index block**：每个 data block 的最后一个 key 和偏移
- **footer**：index 的位置 + magic number

## Compaction

文件越来越多，读就越来越慢。Compaction 把多个 SSTable 归并成更少、更大的文件，同时丢掉被覆盖和被删除的 key。

> 所有的 LSM 调优，本质上都是在写放大、读放大、空间放大三者之间做取舍。

我实现的是最简单的 size-tiered 策略，大约 200 行。leveled 策略留到下一篇。

## 小结

把这些拼起来，一个支持 `Put / Get / Delete / Scan` 的 KV 存储就有了。代码在 [tiny-kv](https://github.com/)，欢迎拍砖。
