import { Page, expect } from '@playwright/test';

export class LoginPage {
  constructor(private page: Page) {}

  async typeInvalidEmail(value: string) {
    const email = this.page.locator('input[type="email"]').first();
    await expect(email).toBeVisible();
    await email.fill(value);
    await email.press('Tab');
  }

  async assertEmailInvalid() {
    await expect(this.page.locator('input[type="email"]:invalid')).toHaveCount(1);
  }

  async assertPasswordMasked() {
    const pass = this.page.locator('input[type="password"]').first();
    await expect(pass).toBeVisible();
    await expect(pass).toHaveAttribute('type', 'password');
  }

  async submitWrongCredentials(email: string, password: string) {
    await this.page.locator('input[type="email"]').first().fill(email);
    await this.page.locator('input[type="password"]').first().fill(password);
    await this.page.getByRole('button', { name: 'Login', exact: true }).click();
  }
}
