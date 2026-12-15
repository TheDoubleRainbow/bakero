import { expect, test } from '@playwright/test';

test('opens the game from the nickname form', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.route('**/api/data?**', route =>
    route.fulfill({ json: { temp: 20, pressure: 1000, humidity: 45, elevation: 70 } }),
  );
  await page.goto('/');
  await page.getByPlaceholder('Nickname').fill('Fixture');
  await page.getByRole('button', { name: 'Play' }).click();
  await expect(page.getByText('Fixture', { exact: true })).toBeVisible();
  expect(errors).toEqual([]);
});
