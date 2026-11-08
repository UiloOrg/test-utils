# @uilo/test-utils

> Uilo 共享测试工具：隔离目录、条件等待、重试、脱敏、截图高亮与 HTML 报告

## 安装

```bash
pnpm add -D @uilo/test-utils
```

## 使用

```ts
import { waitFor, withTempDir } from '@uilo/test-utils';

await withTempDir(async (dir) => {
  await waitFor(() => existsSync(join(dir, 'ready')), { timeoutMs: 5_000 });
});
```

## 用途

测试基础设施：隔离目录、条件等待、重试、脱敏、截图高亮与 HTML 报告。

## 命令

| 命令             | 说明     |
| ---------------- | -------- |
| `pnpm build`     | 构建     |
| `pnpm typecheck` | 类型检查 |
| `pnpm lint`      | 代码检查 |
| `pnpm test`      | 运行测试 |
| `pnpm format`    | 格式化   |

## 环境变量

无。

## 规则与克隆

- 共用规则：`docs/agents/AGENTS.md`；本仓差异：`AGENTS.md`。
- 独立克隆需带规则 submodule：`git clone --recurse-submodules <repo>`。
- 规则只在规则子仓修改，本仓只更新 submodule 指针。
