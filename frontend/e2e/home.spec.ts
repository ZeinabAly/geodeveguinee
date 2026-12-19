import { expect, test } from '@playwright/test';

test.use({ locale: 'fr-FR' });

test('homepage renders French at / and English at /en', async ({ page }) => {
  await page.goto('/');
  await expect(
    page.getByRole('heading', { name: /des données du sous-sol aux décisions durables/i }),
  ).toBeVisible();

  await page.goto('/en');
  await expect(
    page.getByRole('heading', {
      name: /from subsurface data to sustainable decisions/i,
    }),
  ).toBeVisible();
});

test('project carousel and partner animation controls work', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Projet suivant' }).click();
  await expect(page.getByRole('heading', { name: 'Projet 3' })).toBeVisible();
  await page.getByRole('button', { name: 'Projet précédent' }).click();
  await expect(page.getByRole('heading', { name: 'SD Mining' })).toBeVisible();

  const track = page.locator('.partner-track');
  await page.getByRole('button', { name: /pause/i }).click();
  await expect(track).toHaveCSS('animation-play-state', 'paused');
  const pausedTransform = await track.evaluate((element) => getComputedStyle(element).transform);
  await page.waitForTimeout(300);
  await expect(track).toHaveCSS('transform', pausedTransform);
  await page.getByRole('button', { name: /reprendre/i }).click();
  await expect(track).toHaveCSS('animation-play-state', 'running');
});

test('respects reduced motion preferences', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await expect(page.locator('.partner-track')).toHaveCSS('animation-name', 'none');
});

for (const width of [320, 390, 820, 1440]) {
  test(`homepage fits a ${width}px viewport`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/');
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth),
    ).toBe(true);
  });
}
