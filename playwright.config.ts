import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './e2e',
  testMatch: '**/*.e2e-spec.ts',
  use: { baseURL: 'http://127.0.0.1:4201' },
  webServer: {
    command: 'node server.js',
    env: { PORT: '4201', GOOGLE_MAPS_BROWSER_API_KEY: '' },
    url: 'http://127.0.0.1:4201',
  },
});
