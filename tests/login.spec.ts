import { Locator } from '@playwright/test';
import { test, expect } from './fixtures';
import { LoginPage } from './pages/LoginPage';

const expectRejected = async (loginPage: LoginPage, ...errors: Locator[]) => {
  for (const error of errors) await expect(error).toBeVisible();
  await expect(loginPage.heading).toBeVisible();
  await expect(loginPage.catalogHeading).toBeHidden();
};

test.describe('Login: positive', () => {
  test('LOGIN-P01: Login with valid credentials opens the product catalog', async ({ loginPage, credentials }) => {
    await loginPage.login(credentials.email, credentials.password);

    await expect(loginPage.catalogHeading).toBeVisible();
    await expect(loginPage.heading).toBeHidden();
  });

  test('LOGIN-P02: Password field masks the characters typed', async ({ loginPage, credentials }) => {
    await loginPage.password.fill(credentials.password);

    await expect(loginPage.password).toHaveAttribute('type', 'password');
  });

  test('LOGIN-P03: Login is kept after a page refresh', async ({ loginPage, credentials }) => {
    await loginPage.login(credentials.email, credentials.password);
    await expect(loginPage.catalogHeading).toBeVisible();

    await loginPage.refresh();

    await expect(loginPage.navigation).toBeVisible();
    await expect(loginPage.heading).toBeHidden();
  });
});

test.describe('Login: negative', () => {
  test('LOGIN-N01: Login rejects empty username and password', async ({ loginPage }) => {
    await loginPage.login('', '');

    await expectRejected(loginPage, loginPage.usernameRequiredError, loginPage.passwordRequiredError);
  });

  test('LOGIN-N02: Login rejects empty username', async ({ loginPage, credentials }) => {
    await loginPage.login('', credentials.password);

    await expectRejected(loginPage, loginPage.usernameRequiredError);
  });

  test('LOGIN-N03: Login rejects empty password', async ({ loginPage, credentials }) => {
    await loginPage.login(credentials.email, '');

    await expectRejected(loginPage, loginPage.passwordRequiredError);
  });

  test('LOGIN-N04: Login rejects a wrong password', async ({ loginPage, credentials }) => {
    await loginPage.login(credentials.email, 'wrongpassword');

    await expectRejected(loginPage, loginPage.invalidCredentialsError);
  });

  test('LOGIN-N05: Login rejects an unknown email', async ({ loginPage, credentials }) => {
    await loginPage.login('wrong@example.com', credentials.password);

    await expectRejected(loginPage, loginPage.invalidCredentialsError);
  });

  test('LOGIN-N06: Login rejects an email without an @', async ({ loginPage, credentials }) => {
    await loginPage.login('notanemail', credentials.password);

    await expectRejected(loginPage, loginPage.invalidCredentialsError);
  });

  test('LOGIN-N07: Login rejects an email without a domain', async ({ loginPage, credentials }) => {
    await loginPage.login('demo@', credentials.password);

    await expectRejected(loginPage, loginPage.invalidCredentialsError);
  });
});

test.describe('Login: edge', () => {
  test('LOGIN-E01: Login rejects a password one character too short', async ({ loginPage, credentials }) => {
    await loginPage.login(credentials.email, credentials.password.slice(0, -1));

    await expectRejected(loginPage, loginPage.invalidCredentialsError);
  });

  test('LOGIN-E02: Login rejects a password one character too long', async ({ loginPage, credentials }) => {
    await loginPage.login(credentials.email, `${credentials.password}4`);

    await expectRejected(loginPage, loginPage.invalidCredentialsError);
  });

  test('LOGIN-E03: Login rejects fields containing only spaces', async ({ loginPage }) => {
    await loginPage.login('   ', '   ');

    await expectRejected(loginPage, loginPage.usernameRequiredError);
  });

  test('LOGIN-E04: Login rejects an email whose domain has no ending', async ({ loginPage, credentials }) => {
    await loginPage.login('demo@techshop', credentials.password);

    await expectRejected(loginPage, loginPage.invalidCredentialsError);
  });

  test('LOGIN-E05: Login rejects a 256-character password', async ({ loginPage, credentials }) => {
    await loginPage.login(credentials.email, 'a'.repeat(256));

    await expectRejected(loginPage, loginPage.invalidCredentialsError);
  });
});
