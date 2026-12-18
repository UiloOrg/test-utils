# Test Utils @uilo/test-utils

English | [简体中文](https://github.com/UiloOrg/test-utils/blob/main/README.zh-CN.md)

> Auto-generated. Edit `content/zh-CN.md` in this package, then run `pnpm docs:gen`.

Shared test infrastructure: isolated directories, condition waiting, retries, redaction, screenshot highlights and HTML reports.

**When to use**：Use when writing unit tests or GUI E2E tests.

- Category: Testing & Runtime
- Since: 0.1.2
- Repository: [UiloOrg/test-utils](https://github.com/UiloOrg/test-utils)
- Documentation: [uiloorg.github.io/cli/packages/test-utils](https://uiloorg.github.io/cli/packages/test-utils)

## Install

```bash
pnpm add @uilo/test-utils
```

## Usage

```ts
import { waitFor, withTempDir } from '@uilo/test-utils';

await withTempDir(async (dir) => {
  await waitFor(() => existsSync(join(dir, 'ready')), { timeoutMs: 5_000 });
});
```

## Boundaries

- Test infrastructure lives only in `@uilo/test-utils`; packages must not reimplement it.
- Tests use isolated data directories and instances and never touch real user data.

## API

### Functions

#### `shotCss`

```ts
shotCss(): string
```

**Returns**：`string`

#### `highlight`

```ts
highlight(page: Page, selector: string, kind?: ShotKind, timeoutMs?: number): Promise<void>
```

| Parameter    | Type       | Default   | Description |
| ------------ | ---------- | --------- | ----------- |
| `page`       | `Page`     | —         | —           |
| `selector`   | `string`   | —         | —           |
| `kind?`      | `ShotKind` | `'focus'` | —           |
| `timeoutMs?` | `number`   | `10_000`  | —           |

**Returns**：`Promise<void>`

#### `clearHighlights`

```ts
clearHighlights(page: Page): Promise<void>
```

| Parameter | Type   | Default | Description |
| --------- | ------ | ------- | ----------- |
| `page`    | `Page` | —       | —           |

**Returns**：`Promise<void>`

#### `captureStep`

```ts
captureStep(page: Page, testInfo: TestInfo, name: string, options?: CaptureStepOptions): Promise<string>
```

| Parameter  | Type                 | Default | Description |
| ---------- | -------------------- | ------- | ----------- |
| `page`     | `Page`               | —       | —           |
| `testInfo` | `TestInfo`           | —       | —           |
| `name`     | `string`             | —       | —           |
| `options?` | `CaptureStepOptions` | `{}`    | —           |

**Returns**：`Promise<string>`

#### `maskEmail`

```ts
maskEmail(value: string): string
```

| Parameter | Type     | Default | Description |
| --------- | -------- | ------- | ----------- |
| `value`   | `string` | —       | —           |

**Returns**：`string`

#### `redact`

```ts
redact<T>(value: T): T
```

| Parameter | Type | Default | Description |
| --------- | ---- | ------- | ----------- |
| `value`   | `T`  | —       | —           |

**Returns**：`T`

#### `retry`

```ts
retry<T>(task: (attempt: number) => Promise<T>, options?: RetryOptions): Promise<T>
```

| Parameter  | Type                              | Default | Description |
| ---------- | --------------------------------- | ------- | ----------- |
| `task`     | `(attempt: number) => Promise<T>` | —       | —           |
| `options?` | `RetryOptions`                    | `{}`    | —           |

**Returns**：`Promise<T>`

#### `createTempDir`

```ts
createTempDir(options?: TempDirOptions): Promise<string>
```

| Parameter  | Type             | Default | Description |
| ---------- | ---------------- | ------- | ----------- |
| `options?` | `TempDirOptions` | `{}`    | —           |

**Returns**：`Promise<string>`

#### `removeTempDir`

```ts
removeTempDir(dir: string): Promise<void>
```

| Parameter | Type     | Default | Description |
| --------- | -------- | ------- | ----------- |
| `dir`     | `string` | —       | —           |

**Returns**：`Promise<void>`

#### `withTempDir`

```ts
withTempDir<T>(task: (dir: string) => Promise<T>, options?: TempDirOptions): Promise<T>
```

| Parameter  | Type                          | Default | Description |
| ---------- | ----------------------------- | ------- | ----------- |
| `task`     | `(dir: string) => Promise<T>` | —       | —           |
| `options?` | `TempDirOptions`              | `{}`    | —           |

**Returns**：`Promise<T>`

#### `waitFor`

```ts
waitFor<T>(probe: () => T | Promise<T>, options?: WaitForOptions): Promise<T>
```

| Parameter  | Type                    | Default | Description |
| ---------- | ----------------------- | ------- | ----------- |
| `probe`    | `() => T \| Promise<T>` | —       | —           |
| `options?` | `WaitForOptions`        | `{}`    | —           |

**Returns**：`Promise<T>`

### Classes

#### `HtmlReporter`

```ts
new HtmlReporter(options?: Options)
```

| Parameter  | Type      | Default | Description |
| ---------- | --------- | ------- | ----------- |
| `options?` | `Options` | `{}`    | —           |

| Member         | Type         | Description |
| -------------- | ------------ | ----------- |
| `config`       | `FullConfig` | —           |
| `cases`        | `unknown`    | —           |
| `failedBefore` | `unknown`    | —           |
| `startedAt`    | `unknown`    | —           |
| `onBegin`      | `void`       | —           |
| `projectRoot`  | `string`     | —           |
| `onTestEnd`    | `void`       | —           |
| `onEnd`        | `void`       | —           |
| `onError`      | `void`       | —           |

### Type definitions

#### `ShotKind`

```ts
'focus' | 'before' | 'after';
```

#### `CaptureStepOptions`

| Field        | Type       | Default | Description |
| ------------ | ---------- | ------- | ----------- |
| `selector?`  | `string`   | `—`     | —           |
| `kind?`      | `ShotKind` | `—`     | —           |
| `fullPage?`  | `boolean`  | `—`     | —           |
| `timeoutMs?` | `number`   | `—`     | —           |

#### `RetryOptions`

| Field          | Type                          | Default | Description |
| -------------- | ----------------------------- | ------- | ----------- |
| `attempts?`    | `number`                      | `—`     | —           |
| `delayMs?`     | `number`                      | `—`     | —           |
| `signal?`      | `AbortSignal`                 | `—`     | —           |
| `shouldRetry?` | `(error: unknown) => boolean` | `—`     | —           |

#### `TempDirOptions`

| Field     | Type     | Default | Description |
| --------- | -------- | ------- | ----------- |
| `prefix?` | `string` | `—`     | —           |

#### `WaitForOptions`

| Field          | Type          | Default | Description |
| -------------- | ------------- | ------- | ----------- |
| `timeoutMs?`   | `number`      | `—`     | —           |
| `intervalMs?`  | `number`      | `—`     | —           |
| `signal?`      | `AbortSignal` | `—`     | —           |
| `description?` | `string`      | `—`     | —           |
