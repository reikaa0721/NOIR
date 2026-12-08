import { defineConfig, devices } from '@playwright/test'

const baseURL = process.env.BASE_URL || 'http://127.0.0.1:3000'
const executablePath = process.env.CHROMIUM_PATH || undefined

export default defineConfig({
  testDir: './tests',
  use: { baseURL, launchOptions: { executablePath }, trace: 'retain-on-failure' },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'] } },
    { name: 'mobile', use: { ...devices['Pixel 7'] } },
  ],
  webServer: process.env.BASE_URL ? undefined : {
    command: 'npm run build && npm run preview',
    url: baseURL,
    reuseExistingServer: true,
  },
})
