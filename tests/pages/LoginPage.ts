import { Page } from '@playwright/test';

export class LoginPage {
  constructor(private readonly page: Page) {}

  get heading() { return this.page.getByRole('heading', { name: 'Welcome back' }); }
  get username() { return this.page.getByLabel('Username', { exact: true }); }
  get password() { return this.page.getByLabel('Password', { exact: true }); }
  get signInButton() { return this.page.getByRole('button', { name: 'Sign In', exact: true }); }
  get usernameRequiredError() { return this.page.getByText('Username is required.'); }
  get passwordRequiredError() { return this.page.getByText('Password is required.'); }
  get invalidCredentialsError() { return this.page.getByText('Invalid username or password'); }
  get navigation() { return this.page.getByRole('navigation'); }
  get catalogHeading() { return this.page.getByRole('heading', { name: 'Our Products' }); }

  async goto() {
    await this.page.goto('/');
  }

  async login(username: string, password: string) {
    await this.username.fill(username);
    await this.password.fill(password);
    await this.signInButton.click();
  }

  async refresh() {
    await this.page.reload();
  }
}
