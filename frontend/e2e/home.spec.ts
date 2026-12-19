import { expect, test } from '@playwright/test';

test('homepage renders the showcase hero', async ({ page }) => {
  await page.goto('/');
  await expect(
    page.getByRole('heading', { name: /pilotez vos dossiers miniers en toute transparence/i }),
  ).toBeVisible();
});
