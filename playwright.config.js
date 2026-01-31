const { defineConfig, devices } = require('@playwright/test');

module.exports = defineConfig({
  testDir: './',
  testMatch: '**/*.spec.js',
  
  timeout: 60000,
  expect: {
    timeout: 10000
  },
  
  fullyParallel: false,
  workers: 1,
  
  retries: 0,
  
  reporter: [
    ['html', { outputFolder: 'test-results/html-report' }],
    ['json', { outputFile: 'test-results/test-results.json' }],
    ['list']
  ],
  
  use: {
    baseURL: 'https://www.swifttranslator.com/',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    
    viewport: { width: 1280, height: 720 },
    ignoreHTTPSErrors: true,
    
    navigationTimeout: 30000,
    actionTimeout: 15000
  },

  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    }
  ],
  
  outputDir: 'test-results/artifacts',
});