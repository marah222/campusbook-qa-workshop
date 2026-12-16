import { defineConfig } from 'vitest/config';
export default defineConfig({
  test: { include: ['infrastructure/**/*.test.ts', 'tests/unit/**/*.test.ts', 'tests/integration/**/*.test.ts'] },
  coverage: { provider: 'v8', include: ['src/**/*.ts'], reporter: ['text', 'html', 'json-summary'] }
});
