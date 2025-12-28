import { Page, expect } from '@playwright/test';

export class ProductsPage {
  constructor(private page: Page) {}

  async addFirstProduct() {
    const add = this.page.locator('text=/add/i').first();
    await expect(add).toBeVisible();
    await add.click();
  }
}
