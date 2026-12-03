import { defineConfig, devices } from '@playwright/test'

const BASE_URL = 'http://localhost:5181'

export default defineConfig({
  testDir: './test/e2e',
  retries: process.env.CI ? 2 : 0,
  use: { baseURL: BASE_URL },
  webServer: { command: 'npm run preview', url: BASE_URL },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'] } },
    { name: 'mobile', use: { ...devices['Pixel 7'] } },
    { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
    { name: 'safari', use: { ...devices['Desktop Safari'] } },
    { name: 'iphone', use: { ...devices['iPhone 15'] } },
  ],
})
