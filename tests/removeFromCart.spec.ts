import { test, expect } from '@playwright/test';
import { ProductsPage } from '../pages/ProductsPage';
import { CartPage } from '../pages/CartPage';

test.describe('Remove from Cart Feature', () => {
  let productsPage: ProductsPage;
  let cartPage: CartPage;

  test.beforeEach(async ({ page }) => {
    productsPage = new ProductsPage(page);
    cartPage = new CartPage(page);
    await page.goto('/inventory.html');
  });

  test('Add one item, check cart, remove it, verify cart is zero', async () => {
    await productsPage.addSingleItem('Sauce Labs Backpack');

    const cartCount = await productsPage.getCartCount();
    expect(cartCount).toBe('1');

    await productsPage.goToCart();

    let isItemInCart = await cartPage.isItemInCart('Sauce Labs Backpack');
    expect(isItemInCart).toBeTruthy();

    await cartPage.removeItem('Sauce Labs Backpack');

    const itemCount = await cartPage.getCartItemCount();
    expect(itemCount).toBe(0);
  });

  test('Add multiple items, remove one, check status, remove next, verify cart', async () => {
    const items = [
      'Sauce Labs Backpack',
      'Sauce Labs Bike Light',
      'Sauce Labs Bolt T-Shirt'
    ];

    await productsPage.addMultipleItems(items);

    const cartCount = await productsPage.getCartCount();
    expect(cartCount).toBe('3');

    await productsPage.goToCart();

    let cartItemNames = await cartPage.getCartItemNames();
    expect(cartItemNames.length).toBe(3);

    await cartPage.removeItem('Sauce Labs Backpack');

    let itemCount = await cartPage.getCartItemCount();
    expect(itemCount).toBe(2);

    let isDeletedItemRemoved = await cartPage.isItemInCart('Sauce Labs Backpack');
    expect(isDeletedItemRemoved).toBeFalsy();

    let isItem2Present = await cartPage.isItemInCart('Sauce Labs Bike Light');
    expect(isItem2Present).toBeTruthy();

    await cartPage.removeItem('Sauce Labs Bike Light');

    itemCount = await cartPage.getCartItemCount();
    expect(itemCount).toBe(1);

    let isItem3Present = await cartPage.isItemInCart('Sauce Labs Bolt T-Shirt');
    expect(isItem3Present).toBeTruthy();
  });
});