import { test as setup, expect } from '@playwright/test';

const authFile = 'storage/auth.json';

setup('authenticate', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');
  
  await page.locator('[data-test="username"]').waitFor();

  await page.locator('[data-test="username"]').fill('standard_user');
  await page.locator('[data-test="password"]').fill('secret_sauce');
  
  await page.locator('[data-test="login-button"]').click();

  const errorLocator = page.locator('[data-test="error"]');
  if (await errorLocator.isVisible()) {
    const errorText = await errorLocator.textContent();
    throw new Error(`فشل تسجيل الدخول! الموقع أرجع الخطأ التالي: ${errorText}`);
  }

  await expect(page).toHaveURL(/.*inventory/, { timeout: 15000 });

  await page.context().storageState({ path: authFile });
});