Uilo 共享测试工具：隔离目录、条件等待、重试、脱敏、截图高亮与 HTML 报告。

## 使用

```ts
import { waitFor, withTempDir } from '@uilo/test-utils';

await withTempDir(async (dir) => {
  await waitFor(() => existsSync(join(dir, 'ready')), { timeoutMs: 5_000 });
});
```

## 边界

- 测试基础设施只维护在 `@uilo/test-utils`，各包不重复实现。
- 测试使用隔离数据目录与实例，不触碰用户真实数据。
