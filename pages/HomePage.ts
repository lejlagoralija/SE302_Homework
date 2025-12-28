import { Page, expect } from '@playwright/test';

export class HomePage {
  constructor(private page: Page) {}

  async open() {
    await this.page.goto('https://sweetshop.netlify.app/', { waitUntil: 'domcontentloaded' });
    await expect(this.page).toHaveURL('https://sweetshop.netlify.app/');
  }

  async clickTopSweets() {
    await this.page.getByRole('link', { name: 'Sweets', exact: true }).click();
    await expect(this.page).toHaveURL('https://sweetshop.netlify.app/sweets');
  }

  async clickTopBasket() {
  const basketLink = this.page.getByRole('link', { name: /basket|cart/i }).first();
  await basketLink.click();
  await expect(this.page).toHaveURL(/\/(basket|cart)$/i);
}


  async clickTopLogin() {
    await this.page.getByRole('link', { name: 'Login', exact: true }).click();
    await expect(this.page).toHaveURL('https://sweetshop.netlify.app/login');
  }
}
