import { defineUiloConfig } from '@uilo/config/docs';
import { cli } from '@uilo/config/rules';

export default defineUiloConfig({
  rules: cli,
  docs: {
    package: {
      title: { 'zh-CN': '测试基础设施', 'en-US': 'Test Utils' },
      summary: {
        'zh-CN': '提供隔离目录、条件等待、重试、脱敏、截图高亮与 HTML 报告等共享测试能力。',
        'en-US':
          'Shared test infrastructure: isolated directories, condition waiting, retries, redaction, screenshot highlights and HTML reports.',
      },
      whenToUse: {
        'zh-CN': '编写单元测试或 GUI E2E 测试时使用。',
        'en-US': 'Use when writing unit tests or GUI E2E tests.',
      },
      kind: 'library',
      name: '@uilo/test-utils',
      slug: 'test-utils',
      siteId: 'cli',
      sitePath: 'packages/test-utils',
      category: { 'zh-CN': '测试与运行时', 'en-US': 'Testing & Runtime' },
    },
  },
});
