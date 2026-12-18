const { defineConfig, devices } = require('@playwright/test')

// start the backend (npm run start:test) and the frontend (npm run dev) first
module.exports = defineConfig({
  testDir: './tests',
  timeout: 10000,
  // all tests use the same database so they can not run at the same time
  fullyParallel: false,
  workers: 1,
  reporter: 'list',
  use: {
    baseURL: 'http://localhost:5173'
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] }
    }
  ]
})
