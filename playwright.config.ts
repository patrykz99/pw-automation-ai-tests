import { defineConfig, devices } from '@playwright/test';
import dotenv from 'dotenv';
import path from 'node:path';

dotenv.config({ path: path.resolve(__dirname, '.env') });

const AUTOMATION_EXERCISE_URL =
  process.env.AUTOMATION_EXERCISE_URL ?? 'https://automationexercise.com';
const PARABANK_URL =
  process.env.PARABANK_URL ?? 'https://parabank.parasoft.com/parabank/';


export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 1,
  workers: process.env.CI ? 1 : undefined,
  reporter: process.env.CI
    ? [['html', { open: 'never' }], ['github']]
    : [['html', { open: 'never' }], ['list']],

  /* Shared settings for all the projects below. */
  use: {
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    actionTimeout: Number(process.env.ACTION_TIMEOUT ?? 15_000),
    navigationTimeout: Number(process.env.NAVIGATION_TIMEOUT ?? 30_000),
  },

  outputDir: 'test-results',

  projects: [
    {
      name: 'automationexercise-chromium',
      use: {
        ...devices['Desktop Chrome'],
        baseURL: AUTOMATION_EXERCISE_URL,
        storageState: '.auth/automationexercise.json',
      },
    },
    {
      name: 'parabank-chromium',
      use: {
        ...devices['Desktop Chrome'],
        baseURL: PARABANK_URL,
        storageState: '.auth/parabank.json',
      },
    },
    {
      name: 'automationexercise-firefox',
      use: {
        ...devices['Desktop Firefox'],
        baseURL: AUTOMATION_EXERCISE_URL,
        storageState: '.auth/automationexercise.json',
      },
    },
    {
      name: 'parabank-firefox',
      use: {
        ...devices['Desktop Firefox'],
        baseURL: PARABANK_URL,
        storageState: '.auth/parabank.json',
      },
    },
  ],
});
