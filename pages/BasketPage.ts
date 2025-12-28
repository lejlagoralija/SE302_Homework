import { Page, expect } from '@playwright/test';

export class BasketPage {
  constructor(private page: Page) {}

  async emptyBasket() {
    const empty = this.page.locator('text=/empty basket/i').first();

    if (await empty.count()) {
      await expect(empty).toBeVisible();
      await empty.click();
      return;
    }

    const removeBtn = this.page.locator('text=/remove/i');
    while (await removeBtn.count() > 0) {
      await removeBtn.first().click();
    }
  }

  async assertEmpty() {
    const removeBtn = this.page.locator('text=/remove/i');
    await expect(removeBtn).toHaveCount(0);
  }
}
