import cloudflare from '@cloudflare/oxlint-config/vite-plus';
import { defineConfig } from 'vite-plus';

export default defineConfig({
  test: {
    clearMocks: true,
    restoreMocks: true,
    include: ['src/tests/**/*.test.ts'],
    setupFiles: ['src/tests/setup.ts'],
  },
  fmt: {
    printWidth: 100,
    tabWidth: 2,
    useTabs: false,
    semi: true,
    singleQuote: true,
    trailingComma: 'es5',
    bracketSpacing: true,
    arrowParens: 'avoid',
    sortPackageJson: false,
    ignorePatterns: [
      'pnpm-lock.yaml',
      '**/worker-configuration.d.ts',
      '**/.wrangler',
      '.changeset',
      'CHANGELOG.md',
    ],
  },
  lint: {
    extends: [cloudflare],
    env: cloudflare.env,
    ignorePatterns: cloudflare.ignorePatterns,
    rules: {
      // Carried over from the previous ESLint config; the preset does not set these.
      'eslint/no-unassigned-vars': 'error',
      'eslint/no-unused-vars': [
        'error',
        // Oxlint ignores a `_` prefix by default. `^$` matches no name, so those are reported too.
        { args: 'after-used', argsIgnorePattern: '^$', varsIgnorePattern: '^$' },
      ],
      'eslint/no-unused-expressions': ['error', { allowTaggedTemplates: true }], // this.sql`...`
      'typescript/explicit-module-boundary-types': 'warn',
      'typescript/no-namespace': 'error',
      'typescript/no-this-alias': 'error',

      // Style only. Enabling these touches many lines and conflicts with open pull requests.
      'eslint/curly': 'off',
      'eslint/no-promise-executor-return': 'off',
      'typescript/array-type': 'off',
      'unicorn/catch-error-name': 'off',
      'unicorn/numeric-separators-style': 'off',
      'unicorn/prefer-at': 'off',

      // Storage rows, WebSocket messages and runtime APIs that the pinned workers-types floor does
      // not describe are asserted today. Typing them needs its own review.
      'quality/no-chained-type-assertions': 'off',
      'typescript/no-non-null-assertion': 'off',
      'typescript/no-unsafe-argument': 'off',
      'typescript/no-unsafe-assignment': 'off',
      'typescript/no-unsafe-type-assertion': 'off',

      // Part of the published API: `onError` returns `unknown`, outbound params are open records.
      'quality/no-unknown-returns': 'off',
      'quality/no-unsafe-dictionary-type': 'off',

      // Existing patterns: `instanceof` checks on platform classes, and async WebSocket listeners
      // that catch their own errors.
      '@nkzw/no-instanceof': 'off',
      'typescript/no-misused-promises': ['error', { checksVoidReturn: { arguments: false } }],
    },
    overrides: [
      {
        files: ['src/tests/**'],
        rules: {
          'typescript/no-explicit-any': 'error', // The preset turns this off in tests.
          'unicorn/consistent-function-scoping': 'off', // Test classes and helpers stay local.
        },
      },
    ],
  },
});
