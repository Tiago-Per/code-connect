import { defineConfig, devices } from '@playwright/test'

const baseURL = 'http://localhost:4174'

export default defineConfig({
  testDir: './a11y',
  testMatch: '**/*.a11y.ts',
  fullyParallel: true,
  reporter: [['list'], ['html', { open: 'never' }]],
  // Uses the Google Chrome installed on the machine, so nothing extra is downloaded.
  use: { baseURL, channel: 'chrome' },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'] } },
    { name: 'mobile', use: { ...devices['Pixel 7'] } },
  ],
  webServer: {
    command: 'pnpm dev --port 4174 --strictPort --bypass-lock',
    url: baseURL,
    reuseExistingServer: !process.env.CI,
  },
})
