import { test, expect } from '@playwright/test';
import { ProductsPage } from '../pages/ProductsPage';
import { CartPage } from '../pages/CartPage';

test.describe('Add to Cart Feature', () => {
  let productsPage: ProductsPage;
  let cartPage: CartPage;

  test.beforeEach(async ({ page }) => {
    productsPage = new ProductsPage(page);
    cartPage = new CartPage(page);
    await page.goto('/inventory.html');
  });

  test('Add single item to cart', async () => {
    await productsPage.addSingleItem('Sauce Labs Backpack');

    const cartCount = await productsPage.getCartCount();
    expect(cartCount).toBe('1');

    await productsPage.goToCart();
    const isItemInCart = await cartPage.isItemInCart('Sauce Labs Backpack');
    expect(isItemInCart).toBeTruthy();
  });

  test('Add multiple items to cart', async () => {
    const items = [
      'Sauce Labs Backpack',
      'Sauce Labs Bike Light',
      'Sauce Labs Bolt T-Shirt'
    ];

    await productsPage.addMultipleItems(items);

    const cartCount = await productsPage.getCartCount();
    expect(cartCount).toBe('3');

    await productsPage.goToCart();
    const cartItemNames = await cartPage.getCartItemNames();

    for (const item of items) {
      expect(cartItemNames).toContain(item);
    }
  });

  test('Verify item details in cart match selected item', async () => {
    await productsPage.addSingleItem('Sauce Labs Fleece Jacket');
    await productsPage.goToCart();

    const itemCount = await cartPage.getCartItemCount();
    expect(itemCount).toBe(1);

    const isItemInCart = await cartPage.isItemInCart('Sauce Labs Fleece Jacket');
    expect(isItemInCart).toBeTruthy();
  });
});