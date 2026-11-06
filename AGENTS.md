# @uilo/test-utils — 子项目规则

> 规则源：`docs/uilo-rules/`（submodule）。首次 clone 后执行 `git submodule update --init`。
> 本文件只写子仓特有内容；通用规则以规则源为准，不在此复制。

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

- `docs/uilo-rules/docs/agents/测试框架.md`
- `docs/uilo-rules/docs/agents/测试环境与纪律.md`
- `docs/uilo-rules/docs/agents/代码规范.md`

## 红线

- 子仓只复用，不复制测试基础设施。
- 对外发布暂缓，确认前保持 private。
- 新增能力先补本包测试。

## 独立开发

- 先 `git submodule update --init`；规则在 `docs/uilo-rules/`。
- 内部包依赖走私有 registry（M1 内部包分发后可用）；在此之前请在根 workspace 内开发。
