import path from 'node:path';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    env: {
      SKIP_ENV_VALIDATION: '1',
    },
    environment: 'node',
    globals: true,
    passWithNoTests: true,
    include: ['tests/**/*.{test,spec}.{ts,tsx}'],
    setupFiles: ['./tests/setup.ts'],
    coverage: {
      provider: 'v8',
      include: ['src/**/*.ts'],
      exclude: ['src/**/*.d.ts', 'src/app/**'],
      thresholds: {
        lines: 50,
        functions: 45,
        branches: 46,
        statements: 50,
      },
    },
    exclude: [
      'node_modules',
      '.next',
      'coverage',
      'e2e',
      'playwright-report',
      'test-results',
    ],
  },
  resolve: {
    alias: {
      '@': path.resolve(import.meta.dirname, './src'),
      'server-only': path.resolve(
        import.meta.dirname,
        './tests/__mocks__/server-only.ts',
      ),
    },
  },
});
