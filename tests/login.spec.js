const { test, expect } = require('@playwright/test');

test('Login fallido muestra error', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');

  await page.fill('#user-name', 'usuario_fake');
  await page.fill('#password', '123456');

  await page.click('#login-button');

  const error = page.locator('[data-test="error"]');

  await expect(error).toBeVisible();
});
test('Login exitoso', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');

  await page.fill('#user-name', 'standard_user');
  await page.fill('#password', 'secret_sauce');

  await page.click('#login-button');

  await expect(page).toHaveURL(/inventory/);
});