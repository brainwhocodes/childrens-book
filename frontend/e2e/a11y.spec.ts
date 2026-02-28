import { expect, test } from '@playwright/test';
import { AxeBuilder } from '@axe-core/playwright';

test('docs harness has no accessibility violations', async ({ page }) => {
  await page.goto('/');
  const results = await new AxeBuilder({ page }).analyze();
  expect(results.violations).toEqual([]);
});

test('docs harness supports keyboard movement without introducing violations', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('textbox').first().click();
  await page.keyboard.press('Tab');
  await page.keyboard.press('Tab');

  const results = await new AxeBuilder({ page }).include('main').analyze();
  expect(results.violations).toEqual([]);
});
