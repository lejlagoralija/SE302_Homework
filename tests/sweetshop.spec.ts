import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { ProductsPage } from '../pages/ProductsPage';
import { BasketPage } from '../pages/BasketPage';
import { LoginPage } from '../pages/LoginPage';

test.describe('SE302 HW02 - Sweet Shop', () => {
  test.setTimeout(60000);

  //TC01
  test('TC01 Navigate to Sweets page', async ({ page }) => {
    const home = new HomePage(page);
    await home.open();
    await home.clickTopSweets();
    await expect(page).toHaveURL('https://sweetshop.netlify.app/sweets');
  });

  //TC04
  test('TC04 Empty Basket button works', async ({ page }) => {
    const home = new HomePage(page);
    const products = new ProductsPage(page);
    const basket = new BasketPage(page);

    await home.open();
    await home.clickTopSweets();
    await products.addFirstProduct();  
    await home.clickTopBasket();
    await basket.emptyBasket();
    await basket.assertEmpty();
  });

  //TC8
  test('TC08 Email field rejects invalid format', async ({ page }) => {
    const home = new HomePage(page);
    const login = new LoginPage(page);

    await home.open();
    await home.clickTopLogin();
    await login.typeInvalidEmail('hana@');
    await login.assertEmailInvalid(); 
  });

  //TC9
  test('TC09 Password input is masked', async ({ page }) => {
    const home = new HomePage(page);
    const login = new LoginPage(page);

    await home.open();
    await home.clickTopLogin();
    await login.assertPasswordMasked();
  });

  //TC10
  test('TC10 Login fails with invalid credentials (expected failure)', async ({ page }) => {
    const home = new HomePage(page);
    const login = new LoginPage(page);

    await home.open();
    await home.clickTopLogin();

    const randomEmail = `invalid_${Date.now()}@user.com`;
    const randomPass = `wrong_${Date.now()}`;

    await login.submitWrongCredentials(randomEmail, randomPass);

    await expect(page).toHaveURL('https://sweetshop.netlify.app/login');
  });

});
