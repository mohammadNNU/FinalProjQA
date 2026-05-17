import { test, expect } from '@playwright/test';
import { ProductsPage } from '../pages/ProductsPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';

test.describe('Checkout Feature', () => {
  let productsPage: ProductsPage;
  let cartPage: CartPage;
  let checkoutPage: CheckoutPage;

  test.beforeEach(async ({ page }) => {
    productsPage = new ProductsPage(page);
    cartPage = new CartPage(page);
    checkoutPage = new CheckoutPage(page);
    await page.goto('/inventory.html');
  });

  test('Checkout with single item', async () => {
    await productsPage.addSingleItem('Sauce Labs Backpack');
    await productsPage.goToCart();

    const itemCount = await cartPage.getCartItemCount();
    expect(itemCount).toBe(1);

    await cartPage.clickCheckout();
    await checkoutPage.fillCheckoutInfo('Ahmad', 'Ali', '12345');

    const itemTotal = await checkoutPage.getItemTotal();
    expect(itemTotal).toContain('$29.99');

    await checkoutPage.finishCheckout();

    const confirmationMsg = await checkoutPage.getOrderConfirmationMessage();
    expect(confirmationMsg).toBe('Thank you for your order!');
  });

  test('Checkout with multiple items', async () => {
    const items = [
      'Sauce Labs Backpack',
      'Sauce Labs Bike Light'
    ];

    await productsPage.addMultipleItems(items);
    await productsPage.goToCart();

    const itemCount = await cartPage.getCartItemCount();
    expect(itemCount).toBe(2);

    await cartPage.clickCheckout();
    await checkoutPage.fillCheckoutInfo('Ahmad', 'Ali', '12345');

    const itemTotal = await checkoutPage.getItemTotal();
    expect(itemTotal).toContain('$39.98'); // 29.99 + 9.99

    await checkoutPage.finishCheckout();

    const confirmationMsg = await checkoutPage.getOrderConfirmationMessage();
    expect(confirmationMsg).toBe('Thank you for your order!');
  });

  test('Checkout with missing information shows error', async ({ page }) => {
    await productsPage.addSingleItem('Sauce Labs Backpack');
    await productsPage.goToCart();
    await cartPage.clickCheckout();

    await checkoutPage.continueButton.click();

    const errorMsg = page.locator('[data-test="error"]');
    await expect(errorMsg).toBeVisible();
  });
});