Shared Uilo test utilities: isolated directories, condition waits, retries, redaction, screenshot highlights and HTML reports.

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
