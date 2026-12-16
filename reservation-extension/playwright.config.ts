import { defineConfig } from '@playwright/test';
export default defineConfig({
  testDir: '.',
  testMatch: ['infrastructure/**/*.api.spec.ts', 'tests/api/**/*.spec.ts'],
  reporter: [['list'], ['html', { open: 'never' }]],
  use: { trace: 'off' }
});
