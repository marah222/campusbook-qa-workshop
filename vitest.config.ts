import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    include: ['tests/unit/**/*.test.ts', 'tests/integration/**/*.test.ts'],
    exclude: ['node_modules/**'],
    watch: false,
    coverage: {
      provider: 'v8',
      include: ['src/domain/**/*.ts', 'src/application/**/*.ts'],
      exclude: ['src/domain/types.ts', 'src/application/ports.ts'],
      reporter: ['text', 'json-summary', 'html'],
      // Baseline must be remeasured after introducing the new service layer.
      thresholds: { lines: 60, statements: 60, functions: 60, branches: 50 }
    }
  }
});
