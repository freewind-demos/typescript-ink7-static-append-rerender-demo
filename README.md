# typescript-ink7-static-append-rerender-demo

## 简介

精准触发 Ink 7 **路径 B**：`<Static items>` 长度增加 → `hasStaticOutput` → `log.clear()` + 追加 static + 重写 dynamic。

**不是** `clearTerminal`，但 Static 区会跳；dynamic 故意只有 3 行，排除 A1-A4 超屏路径。

## 快速开始

```bash
pnpm install
pnpm start
```

3 秒后自动追加第二条 Static 行；也可按 `a` 手动追加。观察绿色 Static 区在追加瞬间是否闪/跳。

按 `q` 退出。

## 如何判断 Static 是否被刷新

1. **Command A 全选**或鼠标拖选绿色 STATIC 行，保持选区
2. 等 3s 自动追加或按 `a` 手动追加
3. **选区消失** → Static 区被重写（本 demo：路径 B 追加 static 时会 `write(staticOutput)`）
4. **选区保留** → Static 未重写

**本 demo 预期**：追加 Static 行瞬间选区应消失；仅 tick 更新 dynamic、未追加 Static 时选区应保留。

## 教程

`<Static>` 内部 `index` 随 `items.length` 推进，只渲染 `items.slice(index)` 新条目。Ink 在写新 static 前先 `log.clear()` 擦掉 dynamic，再 `log(dynamic)` 写回。

freewind-agent 里 Recent commit 进 Static 走的就是这条路径。
