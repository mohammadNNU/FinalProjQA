import { Page, Locator } from '@playwright/test';

export class CartPage {
  readonly page: Page;
  readonly cartItems: Locator;
  readonly checkoutButton: Locator;
  readonly continueShoppingButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.cartItems = page.locator('.cart_item');
    this.checkoutButton = page.locator('[data-test="checkout"]');
    this.continueShoppingButton = page.locator('[data-test="continue-shopping"]');
  }

  async getCartItemCount(): Promise<number> {
    return this.cartItems.count();
  }

  async getCartItemNames(): Promise<string[]> {
    return this.page.locator('.inventory_item_name').allTextContents();
  }

  async removeItem(itemName: string) {
    const itemId = this.getRemoveItemId(itemName);
    await this.page.locator(`[data-test="${itemId}"]`).click();
  }

  async isItemInCart(itemName: string): Promise<boolean> {
    const names = await this.getCartItemNames();
    return names.includes(itemName);
  }

  async clickCheckout() {
    await this.checkoutButton.click();
  }

  private getRemoveItemId(itemName: string): string {
    const items: Record<string, string> = {
      'Sauce Labs Backpack': 'remove-sauce-labs-backpack',
      'Sauce Labs Bike Light': 'remove-sauce-labs-bike-light',
      'Sauce Labs Bolt T-Shirt': 'remove-sauce-labs-bolt-t-shirt',
      'Sauce Labs Fleece Jacket': 'remove-sauce-labs-fleece-jacket',
      'Sauce Labs Onesie': 'remove-sauce-labs-onesie',
      'Test.allTheThings() T-Shirt (Red)': 'remove-test.allthethings()-t-shirt-(red)',
    };
    return items[itemName] || '';
  }
}