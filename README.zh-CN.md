# 测试基础设施 @uilo/test-utils

[English](https://github.com/UiloOrg/test-utils/blob/main/README.md) | 简体中文

> 自动生成，请修改包内 `content/zh-CN.md` 后运行 `pnpm docs:gen`。

提供隔离目录、条件等待、重试、脱敏、截图高亮与 HTML 报告等共享测试能力。

**何时使用**：编写单元测试或 GUI E2E 测试时使用。

- 分类：测试与运行时
- 起始版本：0.1.2
- 仓库：[UiloOrg/test-utils](https://github.com/UiloOrg/test-utils)
- 文档：[uiloorg.github.io/cli/zh-CN/packages/test-utils](https://uiloorg.github.io/cli/zh-CN/packages/test-utils)

## 安装

```bash
pnpm add @uilo/test-utils
```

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

## API

### 函数

#### `shotCss`

```ts
shotCss(): string
```

**返回值**：`string`

#### `highlight`

```ts
highlight(page: Page, selector: string, kind?: ShotKind, timeoutMs?: number): Promise<void>
```

| 参数         | 类型       | 默认值    | 说明 |
| ------------ | ---------- | --------- | ---- |
| `page`       | `Page`     | —         | —    |
| `selector`   | `string`   | —         | —    |
| `kind?`      | `ShotKind` | `'focus'` | —    |
| `timeoutMs?` | `number`   | `10_000`  | —    |

**返回值**：`Promise<void>`

#### `clearHighlights`

```ts
clearHighlights(page: Page): Promise<void>
```

| 参数   | 类型   | 默认值 | 说明 |
| ------ | ------ | ------ | ---- |
| `page` | `Page` | —      | —    |

**返回值**：`Promise<void>`

#### `captureStep`

```ts
captureStep(page: Page, testInfo: TestInfo, name: string, options?: CaptureStepOptions): Promise<string>
```

| 参数       | 类型                 | 默认值 | 说明 |
| ---------- | -------------------- | ------ | ---- |
| `page`     | `Page`               | —      | —    |
| `testInfo` | `TestInfo`           | —      | —    |
| `name`     | `string`             | —      | —    |
| `options?` | `CaptureStepOptions` | `{}`   | —    |

**返回值**：`Promise<string>`

#### `maskEmail`

```ts
maskEmail(value: string): string
```

| 参数    | 类型     | 默认值 | 说明 |
| ------- | -------- | ------ | ---- |
| `value` | `string` | —      | —    |

**返回值**：`string`

#### `redact`

```ts
redact<T>(value: T): T
```

| 参数    | 类型 | 默认值 | 说明 |
| ------- | ---- | ------ | ---- |
| `value` | `T`  | —      | —    |

**返回值**：`T`

#### `retry`

```ts
retry<T>(task: (attempt: number) => Promise<T>, options?: RetryOptions): Promise<T>
```

| 参数       | 类型                              | 默认值 | 说明 |
| ---------- | --------------------------------- | ------ | ---- |
| `task`     | `(attempt: number) => Promise<T>` | —      | —    |
| `options?` | `RetryOptions`                    | `{}`   | —    |

**返回值**：`Promise<T>`

#### `createTempDir`

```ts
createTempDir(options?: TempDirOptions): Promise<string>
```

| 参数       | 类型             | 默认值 | 说明 |
| ---------- | ---------------- | ------ | ---- |
| `options?` | `TempDirOptions` | `{}`   | —    |

**返回值**：`Promise<string>`

#### `removeTempDir`

```ts
removeTempDir(dir: string): Promise<void>
```

| 参数  | 类型     | 默认值 | 说明 |
| ----- | -------- | ------ | ---- |
| `dir` | `string` | —      | —    |

**返回值**：`Promise<void>`

#### `withTempDir`

```ts
withTempDir<T>(task: (dir: string) => Promise<T>, options?: TempDirOptions): Promise<T>
```

| 参数       | 类型                          | 默认值 | 说明 |
| ---------- | ----------------------------- | ------ | ---- |
| `task`     | `(dir: string) => Promise<T>` | —      | —    |
| `options?` | `TempDirOptions`              | `{}`   | —    |

**返回值**：`Promise<T>`

#### `waitFor`

```ts
waitFor<T>(probe: () => T | Promise<T>, options?: WaitForOptions): Promise<T>
```

| 参数       | 类型                    | 默认值 | 说明 |
| ---------- | ----------------------- | ------ | ---- |
| `probe`    | `() => T \| Promise<T>` | —      | —    |
| `options?` | `WaitForOptions`        | `{}`   | —    |

**返回值**：`Promise<T>`

### 类

#### `HtmlReporter`

```ts
new HtmlReporter(options?: Options)
```

| 参数       | 类型      | 默认值 | 说明 |
| ---------- | --------- | ------ | ---- |
| `options?` | `Options` | `{}`   | —    |

| 成员           | 类型         | 说明 |
| -------------- | ------------ | ---- |
| `config`       | `FullConfig` | —    |
| `cases`        | `unknown`    | —    |
| `failedBefore` | `unknown`    | —    |
| `startedAt`    | `unknown`    | —    |
| `onBegin`      | `void`       | —    |
| `projectRoot`  | `string`     | —    |
| `onTestEnd`    | `void`       | —    |
| `onEnd`        | `void`       | —    |
| `onError`      | `void`       | —    |

### 类型定义

#### `ShotKind`

```ts
'focus' | 'before' | 'after';
```

#### `CaptureStepOptions`

| 字段         | 类型       | 默认值 | 说明 |
| ------------ | ---------- | ------ | ---- |
| `selector?`  | `string`   | `—`    | —    |
| `kind?`      | `ShotKind` | `—`    | —    |
| `fullPage?`  | `boolean`  | `—`    | —    |
| `timeoutMs?` | `number`   | `—`    | —    |

#### `RetryOptions`

| 字段           | 类型                          | 默认值 | 说明 |
| -------------- | ----------------------------- | ------ | ---- |
| `attempts?`    | `number`                      | `—`    | —    |
| `delayMs?`     | `number`                      | `—`    | —    |
| `signal?`      | `AbortSignal`                 | `—`    | —    |
| `shouldRetry?` | `(error: unknown) => boolean` | `—`    | —    |

#### `TempDirOptions`

| 字段      | 类型     | 默认值 | 说明 |
| --------- | -------- | ------ | ---- |
| `prefix?` | `string` | `—`    | —    |

#### `WaitForOptions`

| 字段           | 类型          | 默认值 | 说明 |
| -------------- | ------------- | ------ | ---- |
| `timeoutMs?`   | `number`      | `—`    | —    |
| `intervalMs?`  | `number`      | `—`    | —    |
| `signal?`      | `AbortSignal` | `—`    | —    |
| `description?` | `string`      | `—`    | —    |
