# @uilo/test-utils — 子项目规则

> 共用规则与加载顺序：`docs/agents/AGENTS.md`；独立规则：`docs/agents.project/`。
> 本文件只写差异与强制项，不复制通用规则。

## 差异

- 定位：共享测试工具：隔离目录、等待/重试、脱敏、截图高亮、HTML 报告。
- 命令：`pnpm install`、`pnpm build`、`pnpm test`、`pnpm typecheck`、`pnpm lint`

## 强制读取

- `docs/agents/core/规则体系.md`（必读：规则分层、读取顺序、归属判定）
- `docs/agents/testing/测试框架.md`
- `docs/agents/testing/测试环境与纪律.md`
- `docs/agents/core/代码规范.md`

## 强制红线

- 子仓只复用，不复制测试基础设施。
- 对外发布暂缓，确认前保持 private。
- 新增能力先补本包测试。
