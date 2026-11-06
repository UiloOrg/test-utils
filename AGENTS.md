# @uilo/test-utils — 子项目规则

> 共享规则：`docs/agents/`（由根仓生成，勿手改）；独立规则：`docs/agents.local/`。
> 本文件写子仓定位、命令与独立规则；共享规则按需生成。

## 定位

共享测试工具：隔离目录、等待/重试、脱敏、截图高亮、HTML 报告。

## 命令

```bash
pnpm install
pnpm build
pnpm test
pnpm typecheck
pnpm lint
```

## 改动面 → 先读

- `docs/agents/测试框架.md`
- `docs/agents/测试环境与纪律.md`
- `docs/agents/代码规范.md`

## 红线

- 子仓只复用，不复制测试基础设施。
- 对外发布暂缓，确认前保持 private。
- 新增能力先补本包测试。

## 独立开发

- 共享规则已随仓生成在 `docs/agents/`；独立规则写 `docs/agents.local/`。
- 内部包依赖走私有 registry（M1 内部包分发后可用）；在此之前请在根 workspace 内开发。
