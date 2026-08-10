//this is the configurations for all tests

// export default {
//   testDir:'./tests',
//   timeout:60*1000, //if we get a error(failed), it waits 60000 milli seconds and stops wait time
//   expect: {
//     timeout:40*1000 //wait time for assertion error
//   },
//   reporter:'html',   //Report in html format
//   use:{
//     browserName: 'chromium', //use chrome for tests
//     headless: false,     //browser opens automatically
//     testIdAttribute: 'data-test'

//   }
// }

const { defineConfig, devices } = require('@playwright/test');

const config = ({ //create config object
  testDir:'./tests', //executes all test files under test folder
  retries:1, //how many times u can run if failure happens
  workers:2,
  timeout:60*1000, //if we get a error(failed), it waits 40000 milli seconds and stops wait time
  expect: {
    timeout:40*1000 //wait time for assertion error
  },
  reporter:'html',   //Report in html format
  projects : [
    { 
      name : 'safari', //name of the project name of webkit
  use:{
    browserName: 'webkit', //use chrome for tests
    headless: true, //browser opens automatically
    testIdAttribute: 'data-test',
    screenshot: 'on',
    trace: 'on'
    }
  },
  {
    name: 'chrome', //name of the second project name
    use:{
     browserName : 'chromium',
     headless: false,
     screenshot: 'off',
     trace: 'on',
     //viewport : { //browser width during execution
      //width : 720,
      //height: 720
     //}
    //...devices['iPhone 11'], //will run in iphone emulator
     ignoreHttpsErrors: true, //it will ignore if the site is not http secure
     Permissions : ['geolocation'], //to allows the site to know our location
     video : 'retain-on'
    //video : 'retain-on-failure'
    }
  }
  ]
})
module.exports = config;









// // @ts-check
// import { defineConfig, devices } from '@playwright/test';

// /**
//  * Read environment variables from file.
//  * https://github.com/motdotla/dotenv
//  */
// // import dotenv from 'dotenv';
// // import path from 'path';
// // dotenv.config({ path: path.resolve(__dirname, '.env') });

// /**
//  * @see https://playwright.dev/docs/test-configuration
//  */
// export default defineConfig({
//   testDir: './tests',
//   /* Run tests in files in parallel */
//   fullyParallel: true,
//   /* Fail the build on CI if you accidentally left test.only in the source code. */
//   forbidOnly: !!process.env.CI,
//   /* Retry on CI only */
//   retries: process.env.CI ? 2 : 0,
//   /* Opt out of parallel tests on CI. */
//   workers: process.env.CI ? 1 : undefined,
//   /* Reporter to use. See https://playwright.dev/docs/test-reporters */
//   reporter: 'html',
//   /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
//   use: {
//     /* Base URL to use in actions like `await page.goto('')`. */
//     // baseURL: 'http://localhost:3000',

//     /* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */
//     trace: 'on-first-retry',
//   },

//   /* Configure projects for major browsers */
//   projects: [
//     {
//       name: 'chromium',
//       use: { ...devices['Desktop Chrome'] },
//     },

//     {
//       name: 'firefox',
//       use: { ...devices['Desktop Firefox'] },
//     },

//     {
//       name: 'webkit',
//       use: { ...devices['Desktop Safari'] },
//     },

//     /* Test against mobile viewports. */
//     // {
//     //   name: 'Mobile Chrome',
//     //   use: { ...devices['Pixel 5'] },
//     // },
//     // {
//     //   name: 'Mobile Safari',
//     //   use: { ...devices['iPhone 12'] },
//     // },

//     /* Test against branded browsers. */
//     // {
//     //   name: 'Microsoft Edge',
//     //   use: { ...devices['Desktop Edge'], channel: 'msedge' },
//     // },
//     // {
//     //   name: 'Google Chrome',
//     //   use: { ...devices['Desktop Chrome'], channel: 'chrome' },
//     // },
//   ],

//   /* Run your local dev server before starting the tests */
//   // webServer: {
//   //   command: 'npm run start',
//   //   url: 'http://localhost:3000',
//   //   reuseExistingServer: !process.env.CI,
//   // },
// });

