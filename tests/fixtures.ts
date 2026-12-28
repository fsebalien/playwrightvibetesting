import { test as base } from '@playwright/test';
import { LoginPage } from './pages/LoginPage';

type Credentials = { email: string; password: string };

const requiredEnv = (name: string) => {
  const value = process.env[name];
  if (!value) throw new Error(`${name} is not set. Copy .env.example to .env and fill it in.`);
  return value;
};

export const test = base.extend<{ credentials: Credentials; loginPage: LoginPage }>({
  credentials: async ({}, use) => {
    await use({ email: requiredEnv('TEST_EMAIL'), password: requiredEnv('TEST_PASSWORD') });
  },
  loginPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await use(loginPage);
  },
});

export { expect } from '@playwright/test';
