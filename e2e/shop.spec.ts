import { test, expect } from '@playwright/test';

// Smoke test — proves the Playwright setup works end-to-end against the built app.
// Replace / expand with real user-journey specs as you build the app (see docs/TASK.md, Feature 9):
// add to cart, change quantity, the cart persists across navigation and reload, toggle the theme.

test.describe('Shop key journeys', () => {
  test('add to cart and inspect bag summary dialog', async ({ page }) => {
    await page.goto('/');

    await page.getByRole('button', { name: 'Add Stillwater Throw to bag' }).click();

    await expect(page.getByLabel('Go to your bag, 3 items')).toBeVisible();

    const bag = page.getByRole('complementary', { name: 'Your bag' });
    await expect(bag.getByText('Stillwater Throw')).toBeVisible();
    await expect(bag.getByText('$114.00', { exact: true })).toBeVisible();

    await bag.getByRole('button', { name: 'Review bag' }).click();

    const dialog = page.getByRole('dialog', { name: 'Bag summary' });
    await expect(dialog).toBeVisible();
    await expect(dialog.getByText('Stillwater Throw × 1')).toBeVisible();

    await dialog.getByRole('button', { name: 'Close bag summary' }).click();
    await expect(dialog).toBeHidden();
  });

  test('change quantity and remove item when quantity hits zero', async ({ page }) => {
    await page.goto('/');

    const bag = page.getByRole('complementary', { name: 'Your bag' });

    await bag.getByRole('button', { name: 'Increase Sunday Mug quantity' }).click();
    await expect(bag.getByText('$80.00', { exact: true })).toBeVisible();
    await expect(page.getByLabel('Go to your bag, 3 items')).toBeVisible();

    await bag.getByRole('button', { name: 'Decrease Sunday Mug quantity' }).click();
    await expect(bag.getByText('$56.00', { exact: true })).toBeVisible();
    await expect(page.getByLabel('Go to your bag, 2 items')).toBeVisible();

    await bag.getByRole('button', { name: 'Remove Sunday Mug' }).click();
    await expect(bag.getByText('Sunday Mug')).toBeHidden();
    await expect(bag.locator('span.text-lg', { hasText: '$32.00' })).toBeVisible();
    await expect(page.getByLabel('Go to your bag, 1 item')).toBeVisible();
  });

  test('cart persists across navigation and reload via localStorage', async ({ page }) => {
    await page.goto('/');

    const bag = page.getByRole('complementary', { name: 'Your bag' });
    await bag.getByRole('button', { name: 'Increase Sunday Mug quantity' }).click();
    await expect(bag.getByText('$80.00', { exact: true })).toBeVisible();

    const stored = await page.evaluate(() =>
      JSON.parse(window.localStorage.getItem('cart-storage') ?? 'null'),
    );
    expect(stored).toEqual({
      state: { quantities: { 0: 2, 1: 1 } },
      version: 0,
    });

    await page.locator('a[href="#about"]').first().click();
    await expect(page).toHaveURL(/#about$/u);
    await expect(page.getByLabel('Go to your bag, 3 items')).toBeVisible();
    await expect(bag.getByText('$80.00', { exact: true })).toBeVisible();

    await expect(page.getByLabel('Go to your bag, 3 items')).toBeVisible();
    await expect(
      page.getByRole('complementary', { name: 'Your bag' }).getByText('$80.00', { exact: true }),
    ).toBeVisible();
  });

  test('theme toggle switches theme state', async ({ page }) => {
    await page.goto('/');

    const readThemeSnapshot = () =>
      page.evaluate(() => ({
        htmlClass: document.documentElement.className,
        htmlTheme: document.documentElement.getAttribute('data-theme'),
        rootChildClass: document.querySelector('#root > *')?.className ?? '',
        rootChildTheme: document.querySelector('#root > *')?.getAttribute('data-theme') ?? null,
      }));

    const before = await readThemeSnapshot();
    const toggleButton = page.getByRole('button', { name: 'Dark theme' });

    await toggleButton.click();
    const after = await readThemeSnapshot();
    expect(after).not.toEqual(before);

    await toggleButton.click();
    await expect.poll(readThemeSnapshot).toEqual(before);
  });
});
