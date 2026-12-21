import { useEffect, useRef, useState } from 'react';
import Hero from '../components/Hero';
import { Outlet, useSearchParams } from 'react-router';
import type { Character } from '../types/Character';
import Card from '../components/Card';
import { Spinner } from '../components/Spinner';
import { ErrorMessage } from '../components/ErrorMessage';
import { useDebounce } from '../hooks/useDebounce';
import isCharacter from '../utils/isCharacter';

const PAGE_SIZE = 6;
const races = ['humans', 'giants', 'fish-men', 'merfolk', 'mink-tribe', 'dwarves', 'zombies'];

const pagination =
  'inline-flex min-h-11 min-w-11 items-center justify-center gap-1 rounded-md border px-2.5 text-sm font-semibold sm:px-3 disabled:cursor-not-allowed disabled:text-muted';

function Catalog() {
  const [matches, setMatches] = useState<Character[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [params, setParams] = useSearchParams();
  const [retryCount, setRetryCount] = useState(0);

  const search = params.get('q') ?? '';
  const filter = params.get('race') ?? '';
  const query = search.trim().toLowerCase();

  const debounceQuery = useDebounce(query, 500);

  const searchInput = useRef<HTMLInputElement>(null);
  const resultsTop = useRef<HTMLDivElement>(null);
  const totalPages = Math.max(1, Math.ceil(matches.length / PAGE_SIZE));
  const rawPage = params.get('page');
  const parsedPage = Math.trunc(Number(rawPage ?? '1'));
  const page = Number.isNaN(parsedPage) ? 1 : Math.min(totalPages, Math.max(1, parsedPage));

  const start = (page - 1) * PAGE_SIZE;
  const results = matches.slice(start, start + PAGE_SIZE);

  useEffect(() => {
    const controller = new AbortController();

    async function loadCharacters() {
      setIsLoading(true);
      setError(null);

      const searchParams = new URLSearchParams({
        limit: '50',
      });

      if (debounceQuery) {
        searchParams.set('q', debounceQuery);
      }
      if (filter) {
        searchParams.set('race', filter);
      }

      const url = `https://www.onepieceapi.com/api/characters?${searchParams.toString()}`;
      try {
        const res = await fetch(url, { signal: controller.signal });
        if (!res.ok) {
          throw new Error(`Request failed with status ${res.status}`);
        }

        const raw: Character[] = await res.json();
        if (!Array.isArray(raw)) {
          throw new TypeError('Expected an array of characters');
        }
        const data = raw.filter(isCharacter);

        setMatches(
          data.filter(
            (character) =>
              (!filter || character.races?.[0]?.slug === filter) &&
              (character.name?.en ?? '').toLowerCase().includes(debounceQuery),
          ),
        );
      } catch (err) {
        if (err instanceof DOMException && err.name === 'AbortError') {
          return;
        }
        setError(err instanceof Error ? err.message : 'Unknown error');
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }

    loadCharacters();

    return () => controller.abort();
  }, [debounceQuery, filter, retryCount]);

  function change(name: 'q' | 'race', value: string) {
    const next = new URLSearchParams(params);
    if (value) next.set(name, value);
    else next.delete(name);
    next.set('page', '1');
    setParams(next, { replace: name === 'q' });
  }

  function goToPage(number: number) {
    const next = new URLSearchParams(params);
    next.set('page', String(number));
    setParams(next);
    resultsTop.current?.scrollIntoView({ block: 'start' });
    resultsTop.current?.focus({ preventScroll: true });
  }

  useEffect(() => {
    if (isLoading) return;

    if (rawPage !== String(page)) {
      const next = new URLSearchParams(params);
      next.set('page', String(page));
      setParams(next, { replace: true });
    }
  }, [isLoading, rawPage, page, params, setParams]);

  return (
    <>
      <Hero title="Character Catalog" label="Your favorite characters">
        Meet the pirates, dreamers, and outlaws of the Grand Line. Every legend starts on the open
        sea.
      </Hero>
      <section
        aria-label="Browse characters"
        className="mx-auto w-full max-w-312 px-5 sm:px-8 xl:px-10 pt-7 pb-12 sm:pt-8 sm:pb-14"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="relative flex h-12 w-full items-center rounded-lg border border-line bg-surface text-muted focus-within:border-ocean sm:w-107.5">
            <span className="pointer-events-none absolute left-3.5">
              <svg
                aria-hidden="true"
                width={24}
                height={24}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.55"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="10.7" cy="10.7" r="5.7" />
                <path d="m15 15 4 4" />
              </svg>
            </span>
            <input
              ref={searchInput}
              type="text"
              aria-label="Search characters"
              aria-keyshortcuts="/"
              placeholder="Search characters…"
              value={search}
              onChange={(event) => change('q', event.target.value)}
              className="h-full w-full rounded-lg pr-13 pl-11 text-sm text-ocean placeholder:text-muted"
            />
            <button
              type="button"
              aria-label="Clear search"
              className="absolute right-0 grid size-11 place-items-center rounded-lg hover:text-ocean"
              onClick={() => {
                change('q', '');
                searchInput.current?.focus();
              }}
            >
              <svg
                aria-hidden="true"
                width={24}
                height={24}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.55"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="m6 6 12 12M18 6 6 18" />
              </svg>
            </button>
          </div>
          <label className="relative inline-flex min-h-12 w-full items-center rounded-lg border border-line bg-surface text-ocean sm:w-auto">
            <span className="pointer-events-none absolute left-3.5"></span>
            <select
              aria-label="Filter by race"
              value={filter}
              onChange={(event) => change('race', event.target.value)}
              className="min-h-11.5 w-full appearance-none rounded-lg pr-10 pl-10 text-sm font-semibold sm:min-w-41.75"
            >
              <option value="">All Races</option>
              {filter && !races.includes(filter) && <option value={filter}>{filter}</option>}
              {races.map((race) => (
                <option key={race}>{race}</option>
              ))}
            </select>

            <span className="pointer-events-none absolute right-3">
              <svg
                aria-hidden="true"
                width={24}
                height={24}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.55"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="m7 10 5 5 5-5" />
              </svg>
            </span>
          </label>
        </div>

        <div
          ref={resultsTop}
          tabIndex={-1}
          className="mt-6 mb-4 flex scroll-mt-5 flex-wrap items-center justify-between gap-x-4 gap-y-1 border-b border-line pb-3 outline-none"
        >
          <span className="flex items-center gap-2 text-xs font-bold tracking-[.17em] text-ocean uppercase">
            <span aria-hidden="true" className="text-[#806128]"></span>
            The roster
          </span>
          <p aria-live="polite" className="text-sm text-muted">
            {matches.length > 0 ? (
              <>
                Showing {start + 1}–{start + results.length} of {matches.length}{' '}
                {matches.length === 1 ? 'character' : 'characters'}
              </>
            ) : (
              'No characters found'
            )}
          </p>
        </div>

        {isLoading ? (
          <Spinner label="Loading characters..." />
        ) : error ? (
          <ErrorMessage message={error} onRetry={() => setRetryCount((count) => count + 1)} />
        ) : results.length > 0 ? (
          <ul className="mt-4 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            {results.map((character) => (
              <Card key={character.id} character={character} />
            ))}
          </ul>
        ) : (
          <div className="rounded-xl border border-dashed border-line bg-surface px-5 py-14 text-center">
            <div className="mx-auto mb-4 grid size-12 place-items-center rounded-full bg-parchment text-ocean">
              <svg
                aria-hidden="true"
                width={24}
                height={24}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.55"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="10.7" cy="10.7" r="5.7" />
                <path d="m15 15 4 4" />
              </svg>
            </div>
            <h2 className="font-display text-3xl font-semibold text-ocean">
              No matching characters
            </h2>
            <p className="mt-2 text-base text-muted">
              Try a different search term or choose another faction.
            </p>
            <button
              className="'inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-ocean px-5 text-sm font-semibold text-white hover:bg-[#234b43]' mt-6"
              onClick={() => setParams({ page: '1' })}
            >
              Clear search and filters
            </button>
          </div>
        )}

        {totalPages > 1 && (
          <nav
            aria-label="Catalog pagination"
            className="mb-5 mt-8 flex flex-wrap items-center justify-center gap-2 border-t border-line pt-6"
          >
            <button
              className={`${pagination} border-line bg-surface hover:enabled:border-ocean`}
              disabled={page === 1}
              onClick={() => goToPage(page - 1)}
            >
              <svg
                aria-hidden="true"
                width={24}
                height={24}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.55"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="m14 6-6 6 6 6" />
              </svg>
              <span>Previous</span>
            </button>
            {Array.from({ length: totalPages }, (_, index) => index + 1).map((number) => (
              <button
                key={number}
                className={`${pagination} ${page === number ? 'border-ocean bg-ocean text-white' : 'border-line bg-surface hover:border-ocean'}`}
                aria-label={`Page ${number}`}
                aria-current={page === number ? 'page' : undefined}
                onClick={() => {
                  if (number !== page) goToPage(number);
                }}
              >
                {number}
              </button>
            ))}
            <button
              className={`${pagination} border-line bg-surface hover:enabled:border-ocean`}
              disabled={page === totalPages}
              onClick={() => goToPage(page + 1)}
            >
              <span>Next</span>{' '}
              <svg
                aria-hidden="true"
                width={24}
                height={24}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.55"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="m10 6 6 6-6 6" />
              </svg>
            </button>
          </nav>
        )}
        <Outlet />
      </section>
    </>
  );
}

export default Catalog;
