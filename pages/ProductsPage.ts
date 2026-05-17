import { Page, Locator } from '@playwright/test';

export class ProductsPage {
  readonly page: Page;
  readonly productNames: Locator;
  readonly productPrices: Locator;
  readonly sortDropdown: Locator;
  readonly cartBadge: Locator;
  readonly cartLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.productNames = page.locator('.inventory_item_name');
    this.productPrices = page.locator('.inventory_item_price');
    this.sortDropdown = page.locator('[data-test="product-sort-container"]');
    this.cartBadge = page.locator('.shopping_cart_badge');
    this.cartLink = page.locator('.shopping_cart_link');
  }

  async addSingleItem(itemName: string) {
    const itemId = this.getItemId(itemName);
    await this.page.locator(`[data-test="${itemId}"]`).click();
  }

  async addMultipleItems(itemNames: string[]) {
    for (const name of itemNames) {
      await this.addSingleItem(name);
    }
  }

  async sortBy(option: string) {
    await this.sortDropdown.selectOption(option);
  }

  async getProductNames(): Promise<string[]> {
    return this.productNames.allTextContents();
  }

  async getProductPrices(): Promise<string[]> {
    return this.productPrices.allTextContents();
  }

  async getCartCount(): Promise<string | null> {
    return this.cartBadge.textContent();
  }

  async goToCart() {
    await this.cartLink.click();
  }

  private getItemId(itemName: string): string {
    const items: Record<string, string> = {
      'Sauce Labs Backpack': 'add-to-cart-sauce-labs-backpack',
      'Sauce Labs Bike Light': 'add-to-cart-sauce-labs-bike-light',
      'Sauce Labs Bolt T-Shirt': 'add-to-cart-sauce-labs-bolt-t-shirt',
      'Sauce Labs Fleece Jacket': 'add-to-cart-sauce-labs-fleece-jacket',
      'Sauce Labs Onesie': 'add-to-cart-sauce-labs-onesie',
      'Test.allTheThings() T-Shirt (Red)': 'add-to-cart-test.allthethings()-t-shirt-(red)',
    };
    return items[itemName] || '';
  }
}