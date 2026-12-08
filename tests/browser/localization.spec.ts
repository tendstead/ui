import { expect, test } from '../fixtures/test';

test('shell labels follow the active locale and fall back to English', async ({ page }) => {
  await page.setViewportSize({ width: 393, height: 873 });
  await page.goto('/?locale=en&services=1');

  const language = page.getByLabel('Shell language');
  await expect(page.getByRole('button', { name: 'Menu', exact: true })).toBeVisible();
  await language.selectOption('de-DE');
  await expect(page.getByRole('link', { name: 'Zum Inhalt springen' })).toBeAttached();
  await expect(page.getByRole('navigation', { name: 'Mobile Navigation' })).toBeVisible();
  await page.getByRole('button', { name: 'Menü', exact: true }).click();

  const drawer = page.getByRole('dialog', { name: 'Alle Bereiche' });
  await expect(drawer.getByRole('navigation', { name: 'Verbundene Dienste' })).toBeVisible();
  await drawer.getByRole('button', { name: 'Menü schließen' }).click();
  await expect(drawer).toBeHidden();

  await language.selectOption('fr');
  await expect(page.getByRole('button', { name: 'Menu', exact: true })).toBeVisible();
});

test('modal translates its default close button and honors a supplied label', async ({ page }) => {
  await page.goto('/?locale=de-DE&modal=default');
  await page.getByRole('button', { name: 'Show details' }).click();
  const dialog = page.getByRole('dialog');
  const close = dialog.getByRole('button', { name: 'Schließen', exact: true });
  await expect(close).toBeVisible();
  await close.click();
  await expect(dialog).toBeHidden();

  await page.goto('/?locale=de-DE&modal=1');
  await page.getByRole('button', { name: 'Show details' }).click();
  await expect(page.getByRole('dialog').getByRole('button', { name: 'Close details' })).toBeVisible();
});
