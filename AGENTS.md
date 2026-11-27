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

<!-- RULES-INDEX:BEGIN -->

## 规则索引（必读，常驻）

- 新会话：先 `uilo-rules validate`，再 `uilo-rules index --check`；索引不一致时 `uilo-rules index --write`，再按本区块读取。
- 路径：`docs/agents/<id>.md`（id 即相对路径）；结束前 `uilo-rules ensure`。
- 独立克隆：`git clone --recurse-submodules`；规则以本仓 `docs/agents/` 为准。

### 始终必读

- core/代码规范 — 在写代码、配置 lint 或提交前检查时使用。
- core/架构与仓库 — 在改包结构、子仓边界或规则挂载方式时使用。
- core/规则体系 — 在新会话开始、规则冲突或修改规则时使用。

### 按改动面必读（命中后再读）

- core/函数拆分规范 — 在拆分函数/组件或评审实现结构时使用。
- core/版本与兼容 — 在改 API 版本、弃用或兼容策略时使用。
- testing/发布前必测 — 在发布前或改发布门禁场景时使用。
- testing/测试框架 — 在新增测试、选框架或配置测试环境时使用。
- testing/测试环境与纪律 — 在运行测试、E2E 或处理测试现场时使用。

<!-- RULES-INDEX:END -->
