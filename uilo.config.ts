import { defineUiloConfig } from '@uilo/config/docs';

export default defineUiloConfig({
  docs: {
    package: {
      kind: 'library',
      name: '@uilo/test-utils',
      slug: 'test-utils',
      siteId: 'cli',
      sitePath: 'packages/test-utils',
      category: {"zh-CN":"工具","en-US":"Tools"},
    },
  },
});
