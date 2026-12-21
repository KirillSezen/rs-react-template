import { fireEvent, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { App } from './App';
import type { Character } from './types/Character';

const mockCharacters: Character[] = Array.from({ length: 8 }, (_, i) => ({
  id: `char-${i + 1}`,
  name: { en: i === 0 ? 'Kizaru' : `Pirate ${i + 1}` },
  age: i === 0 ? 58 : 25 + i,
  status: 'Alive',
  height: i === 0 ? '302 cm' : '180 cm',
  birthday: { label: { en: 'November 23rd' } },
  image_url: i === 0 ? 'https://example.invalid' : null,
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

function stubFetch() {
  const fetchMock = vi.fn(async (input: RequestInfo | URL) => {
    const rawUrl = typeof input === 'string' ? input : input.toString();
    const url = new URL(rawUrl);

    if (url.pathname === '/api/characters') {
      const q = (url.searchParams.get('q') ?? '').toLowerCase();
      const filtered = q
        ? mockCharacters.filter((c) => c.name.en.toLowerCase().includes(q))
        : mockCharacters;

      return new Response(JSON.stringify(filtered), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    const id = url.pathname.split('/').pop();
    const match = mockCharacters.find((c) => c.id === id);

    if (!match) {
      return new Response(JSON.stringify({ message: 'Not found' }), { status: 404 });
    }

    return new Response(JSON.stringify(match), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  });

  vi.stubGlobal('fetch', fetchMock);
  return fetchMock;
}

function renderAt(initialEntry: string) {
  return render(
    <MemoryRouter initialEntries={[initialEntry]}>
      <App />
    </MemoryRouter>,
  );
}

describe('App routing, pagination, and detail view', () => {
  beforeEach(() => {
    Element.prototype.scrollIntoView = vi.fn();
    stubFetch();
  });

  it('paginates between page 1 and page 2', async () => {
    const user = userEvent.setup();
    renderAt('/?page=1');

    expect(await screen.findByText('Showing 1–6 of 8 characters')).toBeInTheDocument();
    expect(screen.getByText('Kizaru')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /next/i }));

    expect(await screen.findByText('Showing 7–8 of 8 characters')).toBeInTheDocument();
    expect(screen.getByText('Pirate 7')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /previous/i }));
    expect(await screen.findByText('Showing 1–6 of 8 characters')).toBeInTheDocument();
  });

  it('opens character detail alongside the catalog and closes back to list', async () => {
    const user = userEvent.setup();
    renderAt('/?page=1');

    const cardLink = await screen.findByRole('link', { name: /kizaru/i });
    await user.click(cardLink);

    const detail = await screen.findByRole('article');
    expect(within(detail).getByRole('heading', { name: 'Kizaru', level: 1 })).toBeInTheDocument();
    expect(within(detail).getByText('302 cm')).toBeInTheDocument();
    expect(screen.getByText('Showing 1–6 of 8 characters')).toBeInTheDocument();

    await user.click(screen.getByRole('link', { name: /back to catalog/i }));
    expect(screen.queryByRole('article')).not.toBeInTheDocument();
  });

  it('loads detail view directly by URL and handles missing character ID', async () => {
    renderAt('/characters/char-1?page=1');

    const detail = await screen.findByRole('article');
    expect(within(detail).getByRole('heading', { name: 'Kizaru', level: 1 })).toBeInTheDocument();
    expect(within(detail).getByText('North Blue', { exact: false })).toBeInTheDocument();
  });

  it('renders 404 page on unknown routes and navigates back', async () => {
    const user = userEvent.setup();
    renderAt('/unknown-path');

    expect(await screen.findByRole('heading', { name: /off the map/i })).toBeInTheDocument();
    await user.click(screen.getByRole('link', { name: /back to catalog/i }));
    expect(await screen.findByText('Showing 1–6 of 8 characters')).toBeInTheDocument();
  });

  it('filters by search, race, clears filters, and handles empty state', async () => {
    const user = userEvent.setup();
    renderAt('/?page=1');

    const input = await screen.findByRole('textbox', { name: /search characters/i });
    await user.type(input, 'Kizaru');
    expect(await screen.findByText('Showing 1–1 of 1 character')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /clear search/i }));
    expect(
      await screen.findByText('Showing 1–8 of 8 characters'.replace('1–8', '1–6')),
    ).toBeInTheDocument();

    await user.selectOptions(screen.getByRole('combobox', { name: /filter by race/i }), 'humans');
    expect(await screen.findByText('Showing 1–6 of 8 characters')).toBeInTheDocument();

    await user.clear(input);
    await user.type(input, 'no-such-character');
    expect(await screen.findByText('No matching characters')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /clear search and filters/i }));
    expect(await screen.findByText('Showing 1–6 of 8 characters')).toBeInTheDocument();
  });

  it('renders error message when catalog or detail request fails', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => new Response(JSON.stringify({ message: 'Server error' }), { status: 500 })),
    );

    renderAt('/?page=1');
    expect(await screen.findByRole('alert')).toHaveTextContent(/500/);
    expect(screen.getByRole('button', { name: /try again/i })).toBeInTheDocument();
  });

  it('renders NotFound when detail endpoint returns 404', async () => {
    renderAt('/characters/missing-id?page=1');
    expect(await screen.findByRole('heading', { name: /off the map/i })).toBeInTheDocument();
  });

  it('renders About page', async () => {
    renderAt('/about');
    expect(await screen.findByRole('heading', { level: 1 })).toBeInTheDocument();
  });

  it('renders character portrait image and falls back to initials on error', async () => {
    renderAt('/characters/char-1?page=1');

    const detail = await screen.findByRole('article');
    const img = within(detail).getByRole('img', { name: 'Portrait of Kizaru' });
    expect(img).toHaveAttribute('src', 'https://example.invalid');

    fireEvent.error(img);

    const fallback = within(detail).getByLabelText('Portrait unavailable for Kizaru');
    expect(fallback).toHaveTextContent('K');
  });
});
