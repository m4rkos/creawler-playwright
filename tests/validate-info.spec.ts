// tests/example.spec.ts
import { test, expect } from '@playwright/test';

test('verifica título da página', async ({ page }) => {
  await page.goto('https://moow.com.br');
  await expect(page).toHaveTitle(/Moow Soluções criativas/);
});
