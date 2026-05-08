// @ts-check
import { defineConfig, devices } from '@playwright/test';
import { trace } from 'node:console';
import { permission } from 'node:process';


/**
 * @see https://playwright.dev/docs/test-configuration
 */
const config = ({
  testDir: './tests',
  retries: 1,
  workers: 3,
  timeout: 40 * 1000,
  expect: {
    timeout: 40 * 1000
  },
  reporter: 'html', 
  
  projects: [
  
    {
    name: 'safari',      
    use: {
    browserName: 'webkit',
    headless: false,
    screenshot: 'on',
    trace: 'on',
    ...devices['iPhone 11']    
    }
      
    },

    {  
    name: 'chrome',
    use: {
    browserName: 'chromium',
    headless: false,
    screenshot: 'on',
    ignoreHttpsErrors:true,
    permissions: ['geolocation'],
    // video: 'retain-on-failure',
    trace: 'on',
    // viewport: {width: 720, height: 720}    
    }
    }
  ]
  

  });

module.exports = config