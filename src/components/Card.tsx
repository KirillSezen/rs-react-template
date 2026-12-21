import { Link, useSearchParams } from 'react-router';
import type { Character } from '../types/Character';
import Portrait from './Portrait';
import Status from './Status';

function Card({ character }: { character: Character }) {
  const [params] = useSearchParams();
  const queryString = params.toString() ? `?${params.toString()}` : '';

  return (
    <li className="min-w-0">
      <Link
        to={`/characters/${character.id}${queryString}`}
        state={{ from: `/${queryString}`, scrollToDetail: true }}
        className="group block h-full overflow-hidden rounded-xl border border-line bg-surface shadow-[0_2px_6px_-4px_#353b28a0] hover:border-[#829589] hover:shadow-md motion-safe:transition-shadow"
      >
        <Portrait character={character} />
        <div className="flex items-end justify-between gap-2 px-4.5 pt-4 pb-4.25">
          <div className="min-w-0">
            <Status character={character} />
            <h2 className="mt-2 font-display text-[26px] leading-[1.12] font-semibold tracking-[-.035em] text-ocean">
              {character.name.en}
            </h2>
            <p className="mt-1.5 text-sm leading-5 text-muted">
              {character.races[0]?.name.en ?? 'unknown'}
              <span aria-hidden="true" className="mx-0.5">
                ·
              </span>{' '}
              First episode: {character.first_episode || 'none'}
            </p>
          </div>
          <span className="grid size-9 shrink-0 place-items-center rounded-full border border-line text-ocean group-hover:border-ocean group-hover:bg-ocean group-hover:text-white">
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
              <path d="M7 17 17 7M8 7h9v9" />
            </svg>
          </span>
        </div>
      </Link>
    </li>
  );
}

export default Card;
