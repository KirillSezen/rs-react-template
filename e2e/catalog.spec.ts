import { test, expect, type Page } from '@playwright/test';

const mockCharacters = Array.from({ length: 8 }, (_, i) => ({
  id: `char-${i + 1}`,
  name: { en: i === 0 ? 'Kizaru' : `Character ${i + 1}` },
  age: 30 + i,
  status: 'Alive',
  height: '200 cm',
  birthday: { label: { en: 'November 23rd' } },
  image_url: null,
  extra_data: {
    origin: 'North Blue',
    epithet: 'Yellow Monkey',
    occupation: 'Admiral',
    affiliation: 'Marines',
  },
  first_episode: 398 + i,
  first_chapter: 504 + i,
  races: [{ name: { en: 'Humans' }, slug: 'humans' }],
}));

async function mockApi(page: Page) {
  await page.route('**/api/characters?*', async (route) => {
    const url = new URL(route.request().url());
    const q = (url.searchParams.get('q') ?? '').toLowerCase();
    const filtered = q
      ? mockCharacters.filter((c) => c.name.en.toLowerCase().includes(q))
      : mockCharacters;

    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify(filtered),
    });
  });

  await page.route('**/api/characters/*', async (route) => {
    const id = route.request().url().split('/').pop()?.split('?')[0];
    const found = mockCharacters.find((c) => c.id === id);

    if (!found) {
      await route.fulfill({ status: 404, body: JSON.stringify({ message: 'Not found' }) });
      return;
    }

    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify(found),
    });
  });
}

test.describe('One Piece Catalog E2E', () => {
  test.beforeEach(async ({ page }) => {
    await mockApi(page);
  });

  test('paginates the character list and updates URL', async ({ page }) => {
    await page.goto('/');

    await expect(page.getByText('Showing 1–6 of 8 characters')).toBeVisible();
    await expect(page.getByText('Kizaru')).toBeVisible();

    await page.getByRole('button', { name: 'Next' }).click();

    await expect(page).toHaveURL(/page=2/);
    await expect(page.getByText('Showing 7–8 of 8 characters')).toBeVisible();
    await expect(page.getByText('Character 7')).toBeVisible();

    await page.getByRole('button', { name: 'Previous' }).click();
    await expect(page).toHaveURL(/page=1/);
  });

  test('opens and closes a character detail view while keeping list visible', async ({ page }) => {
    await page.goto('/');

    await page.getByRole('link', { name: /Kizaru/i }).click();

    await expect(page).toHaveURL(/\/characters\/char-1/);
    await expect(page.getByRole('heading', { name: 'Kizaru', level: 1 })).toBeVisible();
    await expect(page.getByText('Archive entry')).toBeVisible();
    await expect(page.getByText('Showing 1–6 of 8 characters')).toBeVisible();

    await page.getByRole('link', { name: /Back to catalog/i }).click();

    await expect(page).not.toHaveURL(/\/characters\/char-1/);
    await expect(page.getByText('Archive entry')).toBeHidden();
  });

  test('searches characters and filters results', async ({ page }) => {
    await page.goto('/');

    const searchInput = page.getByRole('textbox', { name: 'Search characters' });
    await searchInput.fill('Kizaru');

    await expect(page).toHaveURL(/q=Kizaru/);
    await expect(page.getByText('Showing 1–1 of 1 character')).toBeVisible();
    await expect(page.getByText('Kizaru')).toBeVisible();
    await expect(page.getByText('Character 2')).toBeHidden();
  });

  test('renders 404 page on unknown routes', async ({ page }) => {
    await page.goto('/some-non-existent-route');

    await expect(page.getByRole('heading', { name: /off the map/i })).toBeVisible();
    await expect(page.getByText(/404 · Page not found/i)).toBeVisible();

    await page.getByRole('link', { name: /back to catalog/i }).click();
    await expect(page).toHaveURL(/\/\?page=1|\/$/);
  });
});
