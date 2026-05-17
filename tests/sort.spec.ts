import { test, expect } from '@playwright/test';
import { ProductsPage } from '../pages/ProductsPage';

test.describe('Sort Feature', () => {
  let productsPage: ProductsPage;

  test.beforeEach(async ({ page }) => {
    productsPage = new ProductsPage(page);
    await page.goto('/inventory.html');
  });

  test('Sort products from A to Z', async () => {
    await productsPage.sortBy('az');

    const productNames = await productsPage.getProductNames();

    const sortedNames = [...productNames].sort((a, b) => a.localeCompare(b));
    expect(productNames).toEqual(sortedNames);
  });

  test('Sort products from Z to A', async () => {
    await productsPage.sortBy('za');

    const productNames = await productsPage.getProductNames();

    const sortedNames = [...productNames].sort((a, b) => b.localeCompare(a));
    expect(productNames).toEqual(sortedNames);
  });

  test('Sort products by price from high to low', async () => {
    await productsPage.sortBy('hilo');

    const productPrices = await productsPage.getProductPrices();

    const prices = productPrices.map(price => parseFloat(price.replace('$', '')));

    for (let i = 0; i < prices.length - 1; i++) {
      expect(prices[i]).toBeGreaterThanOrEqual(prices[i + 1]);
    }
  });

  test('Sort products by price from low to high', async () => {
    await productsPage.sortBy('lohi');

    const productPrices = await productsPage.getProductPrices();

    const prices = productPrices.map(price => parseFloat(price.replace('$', '')));

    for (let i = 0; i < prices.length - 1; i++) {
      expect(prices[i]).toBeLessThanOrEqual(prices[i + 1]);
    }
  });
});