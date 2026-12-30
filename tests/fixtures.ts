import { rm } from 'fs/promises';
import { test as base, expect, BrowserContext, Page } from '@playwright/test';
import { CartPage } from './pages/CartPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { LoginPage } from './pages/LoginPage';

type Credentials = { email: string; password: string };

type Fixtures = {
  credentials: Credentials;
  loginPage: LoginPage;
  authedPage: Page;
  cartPage: CartPage;
  checkoutPage: CheckoutPage;
  restartBrowser: () => Promise<Page>;
};

const requiredEnv = (name: string) => {
  const value = process.env[name];
  if (!value) throw new Error(`${name} is not set. Copy .env.example to .env and fill it in.`);
  return value;
};

const logIn = async (loginPage: LoginPage, { email, password }: Credentials) => {
  await loginPage.login(email, password);
  await expect(loginPage.catalogHeading).toBeVisible();
};

export const test = base.extend<Fixtures>({
  credentials: async ({}, use) => {
    await use({ email: requiredEnv('TEST_EMAIL'), password: requiredEnv('TEST_PASSWORD') });
  },
  loginPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await use(loginPage);
  },
  authedPage: async ({ page, loginPage, credentials }, use) => {
    await logIn(loginPage, credentials);
    await use(page);
  },
  cartPage: async ({ authedPage }, use) => {
    await use(new CartPage(authedPage));
  },
  checkoutPage: async ({ authedPage }, use) => {
    await use(new CheckoutPage(authedPage));
  },
  restartBrowser: async ({ playwright, browserName, baseURL, credentials }, use, testInfo) => {
    const profile = testInfo.outputPath('browser-profile');
    let context: BrowserContext | undefined;
    await use(async () => {
      await context?.close();
      context = await playwright[browserName].launchPersistentContext(profile, { baseURL });
      const page = await context.newPage();
      const loginPage = new LoginPage(page);
      await loginPage.goto();
      await logIn(loginPage, credentials);
      return page;
    });
    await context?.close();
    await rm(profile, { recursive: true, force: true });
  },
});

export { expect };
