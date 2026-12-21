import { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useParams } from 'react-router';
import NotFound from './NotFound';
import type { Character } from '../types/Character';
import Portrait from '../components/Portrait';
import Status from '../components/Status';
import { Spinner } from '../components/Spinner';
import { ErrorMessage } from '../components/ErrorMessage';
import isCharacter from '../utils/isCharacter';

function CharacterDetail() {
  const { id } = useParams();
  const location = useLocation();
  const backTo = `/${location.search}`;

  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [retryCount, setRetryCount] = useState(0);
  const [character, setCharacter] = useState<Character | null>(null);
  const detailRef = useRef<HTMLDivElement>(null);
  const shouldScroll = Boolean(
    (location.state as { scrollToDetail?: boolean } | null)?.scrollToDetail,
  );

  useEffect(() => {
    if (!shouldScroll || isLoading || !character) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    detailRef.current?.scrollIntoView({
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
      block: 'start',
    });
  }, [id, shouldScroll, isLoading, character]);

  useEffect(() => {
    const controller = new AbortController();

    async function loadDetail() {
      setIsLoading(true);
      setError(null);

      const url = `https://www.onepieceapi.com/api/characters/${id}`;
      try {
        const res = await fetch(url, { signal: controller.signal });
        if (res.status === 404) {
          setCharacter(null);
          return;
        }
        if (!res.ok) {
          throw new Error(`Request failed with status ${res.status}`);
        }

        const data: Character = await res.json();
        if (!isCharacter(data)) {
          setCharacter(null);
          return;
        }

        setCharacter(data);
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

    loadDetail();

    return () => controller.abort();
  }, [id, retryCount]);

  if (isLoading) return <Spinner label="Loading character..." />;
  if (error) {
    return <ErrorMessage message={error} onRetry={() => setRetryCount((count) => count + 1)} />;
  }
  if (!character) return <NotFound />;

  return (
    <div ref={detailRef} className="mx-auto w-full max-w-312 px-5 sm:px-8 xl:px-10' py-6 sm:py-9">
      <Link
        to={backTo}
        className="mb-5 inline-flex min-h-11 items-center gap-1 text-sm font-semibold text-ocean hover:underline"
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
        Back to catalog
      </Link>
      <article className="grid items-start gap-7 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] lg:gap-14">
        <Portrait key={character.id || 'none'} character={character} detail />
        <div className="rounded-xl border border-line bg-surface p-6 lg:p-9">
          <p className="mb-3 text-xs font-bold tracking-[.18em] text-muted uppercase">
            Archive entry
          </p>
          <Status character={character} />
          <h1 className="mt-3 font-display text-4xl leading-none font-semibold tracking-[-.04em] text-ocean lg:text-6xl">
            {character.name.en || 'unknown'}
          </h1>
          <p className="mt-3 text-lg text-muted">{character.races?.[0]?.slug || 'unknown'}</p>
          <dl className="mt-6 grid gap-4 border-y border-line py-5 lg:grid-cols-2">
            <div>
              <dt className="text-sm font-semibold text-muted">Age</dt>
              <dd className="mt-1 flex items-center gap-1.5 text-base font-semibold">
                {character.age || 'unknown'}
              </dd>
            </div>
            <div>
              <dt className="text-sm font-semibold text-muted">Height</dt>
              <dd className="mt-1 flex items-center gap-1.5 text-base font-semibold">
                {character.height || 'unknown'}
              </dd>
            </div>
          </dl>
          <dl className="mt-6 grid gap-4 border-b border-line py-5 lg:grid-cols-2">
            <div>
              <dt className="text-sm font-semibold text-muted">First episode</dt>
              <dd className="mt-1 flex items-center gap-1.5 text-base font-semibold">
                {character.first_episode || 'unknown'}
              </dd>
            </div>
            <div>
              <dt className="text-sm font-semibold text-muted">First chapter</dt>
              <dd className="mt-1 flex items-center gap-1.5 text-base font-semibold">
                {character.first_chapter || 'unknown'}
              </dd>
            </div>
          </dl>
          <h2 className="mt-6 font-display text-2xl font-semibold text-ocean">Birthday</h2>
          <p className="mt-2 text-base leading-7 text-muted">
            {character.birthday?.label.en || 'unknown'}
          </p>
          <h2 className="mt-6 font-display text-2xl font-semibold text-ocean">Info</h2>
          <p className="mt-2 text-base leading-7 text-muted">
            Origin: {character.extra_data?.origin || 'unknown'}
          </p>
          <p className="mt-2 text-base leading-7 text-muted">
            Epithet: {character.extra_data?.epithet || 'unknown'}
          </p>
          <p className="mt-2 text-base leading-7 text-muted">
            Occupation: {character.extra_data?.occupation || 'unknown'}
          </p>
          <p className="mt-2 text-base leading-7 text-muted">
            Affiliation: {character.extra_data?.affiliation || 'unknown'}
          </p>
        </div>
      </article>
      <nav
        aria-label="Other characters"
        className="mt-8 grid grid-cols-2 gap-3 border-t border-line pt-4"
      ></nav>
    </div>
  );
}

export default CharacterDetail;
