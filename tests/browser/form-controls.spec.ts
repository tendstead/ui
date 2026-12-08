import { expect, test } from '../fixtures/test';

for (const theme of ['light', 'dark']) {
  test(`shared controls use the ${theme} theme and preserve native form behavior`, async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 740 });
    await page.goto(`/?controls-demo&theme=${theme}`);

    await page.keyboard.press('Tab');
    const name = page.getByRole('textbox', { name: 'Name' });
    await expect(name).toBeFocused();
    await expect(name).toHaveCSS('outline-style', 'solid');
    await name.fill('Weekend plans');

    const select = page.getByRole('combobox', { name: 'Category' });
    await expect(select).toHaveCSS('min-height', '44px');
    await select.selectOption('Work');

    const reminder = page.getByRole('checkbox', { name: 'Send a reminder' });
    await reminder.focus();
    await reminder.press('Space');
    await expect(reminder).toBeChecked();

    const save = page.getByRole('button', { name: 'Save' });
    await expect(save).toHaveCSS('min-height', '44px');
    await expect(save).toHaveCSS('background-color', theme === 'dark' ? 'rgb(208, 188, 255)' : 'rgb(103, 80, 164)');
    await expect(page.getByRole('button', { name: 'Delete' })).toBeDisabled();
    await save.click();
    await expect(page.getByRole('status')).toHaveText('Weekend plans · Work · Reminder on');

    await page.getByRole('button', { name: 'Reset' }).click();
    await expect(name).toHaveValue('');
    await expect(select).toHaveValue('Home');
    await expect(reminder).not.toBeChecked();
  });
}

test('form groups fields and exposes a styled, associated validation error', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 740 });
  await page.goto('/?controls-demo&theme=dark');
  const name = page.getByRole('textbox', { name: 'Name' });
  const save = page.getByRole('button', { name: 'Save' });
  await expect(name).toHaveAccessibleDescription('Use a short name you’ll recognize.');

  await name.fill('A');
  await save.click();
  await expect(name).toHaveAttribute('aria-invalid', 'true');
  await expect(name).toHaveAccessibleDescription('Use a short name you’ll recognize. Enter at least 3 characters.');

  const error = page.getByRole('alert');
  await expect(error).toHaveCSS('color', 'rgb(255, 194, 203)');
  await expect(name).toHaveCSS('border-top-color', 'rgb(255, 194, 203)');
  await expect(page.locator('form')).toHaveCSS('display', 'grid');
  await expect(page.locator('.ts-form-actions')).toHaveCSS('flex-wrap', 'wrap');

  await name.fill('Weekend plans');
  await save.click();
  await expect(error).toHaveCount(0);
  await expect(name).not.toHaveAttribute('aria-invalid', 'true');
  await expect(page.getByRole('status')).toHaveText('Weekend plans · Home · Reminder off');
});
