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

for (const path of ['presentation', 'expertise', 'references', 'equipe', 'contact']) {
  test(`${path} exists in both languages and fits a 320px viewport`, async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 800 });
    for (const prefix of ['', '/en']) {
      const response = await page.goto(`${prefix}/${path}`);
      expect(response?.status()).toBe(200);
      await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth),
      ).toBe(true);
    }
  });
}

test('switching language keeps the selected project', async ({ page }) => {
  await page.goto('/references');
  await page.getByRole('button', { name: /reconnaissance bauxite/i }).click();
  await page.getByRole('button', { name: 'en', exact: true }).first().click();
  await expect(page).toHaveURL(/\/en\/references\?projet=bauxite/);
  await expect(page.getByRole('heading', { name: 'Bauxite reconnaissance' })).toBeVisible();
});

test('contact form does not pretend to send', async ({ page }) => {
  await page.goto('/contact');
  await page.getByLabel(/nom et prénom/i).fill('Test');
  await page.getByLabel(/e-mail \*/i).fill('test@example.com');
  await page.getByLabel(/message \*/i).fill('Bonjour');
  await page.getByRole('button', { name: /envoyer/i }).click();
  await expect(page.getByRole('status')).toContainText('n’a pas été transmis');
});
