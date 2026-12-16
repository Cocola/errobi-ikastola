import { defineConfig } from '@playwright/test';

const baseURL = 'http://127.0.0.1:4849';

export default defineConfig({
  testDir: './tests',
  use: {
    baseURL,
    channel: 'chrome',
    reducedMotion: 'reduce',
    viewport: { width: 390, height: 844 },
  },
  webServer: {
    command: 'npm run preview -- --ignore-lock --host 127.0.0.1 --port 4849',
    url: baseURL,
  },
});
