import { useState } from 'react';

export type Units = 'metric' | 'imperial';

interface SearchBarProps {
  onSearch: (query: string) => void;
  onChangeUnits: (units: Units) => void;
}

function SearchBar({ onSearch, onChangeUnits }: SearchBarProps) {
  const [query, setQuery] = useState<string>('');
  const [units, setUnits] = useState<Units>('metric');

  const chooseCity = (event: React.SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!query.trim()) return;

    onSearch(query.trim());
    setQuery('');
  };
  const changeUnits = (nextUnits: Units) => {
    if (units === nextUnits) return;

    setUnits(nextUnits);
    onChangeUnits(nextUnits);
  };

  return (
    <div className="mb-8 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between lg:mb-11">
      <a className="flex items-center gap-3" href="#top" aria-label="How's the weather home">
        <span className="grid h-10 w-10 place-items-center rounded-2xl bg-[#435C50] text-[#FAF6EF] shadow-[0_8px_24px_rgba(59,77,68,0.2)]">
          <svg
            aria-hidden="true"
            fill="none"
            height="21"
            viewBox="0 0 24 24"
            width="21"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.7"
          >
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
          </svg>
        </span>
        <span className="font-display text-[22px] tracking-[-0.02em]">How’s the weather?</span>
      </a>

      <div className="flex items-center gap-3">
        <form className="relative min-w-0 flex-1 sm:w-67.5" onSubmit={chooseCity}>
          <button type="submit" aria-label="Search">
            <svg
              className="absolute left-4 top-1/2 -translate-y-1/2 text-[#718078]"
              fill="none"
              height="17"
              viewBox="0 0 24 24"
              width="17"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="1.7"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-4-4" />
            </svg>
          </button>

          <input
            aria-label="Search city"
            className="h-11 w-full rounded-full border border-[#DBD5C9] bg-[#FCF9F3]/80 pl-11 pr-4 text-sm outline-none transition placeholder:text-[#8E968F] focus:border-[#758D7F] focus:ring-4 focus:ring-[#758D7F]/10"
            type="text"
            placeholder="Search a city..."
            onChange={(e) => setQuery(e.target.value)}
            value={query}
          />
        </form>

        <div className="flex rounded-full border border-[#DBD5C9] bg-[#FCF9F3]/80 p-1 text-xs font-semibold">
          <button
            aria-pressed={units === 'metric'}
            className={`h-9 w-10 rounded-full transition ${units === 'metric' ? 'bg-[#435C50] text-white shadow-sm' : 'text-[#788179]'}`}
            onClick={() => changeUnits('metric')}
            type="button"
          >
            °C
          </button>
          <button
            aria-pressed={units === 'imperial'}
            className={`h-9 w-10 rounded-full transition ${units === 'metric' ? 'text-[#788179]' : 'bg-[#435C50] text-white shadow-sm'}`}
            onClick={() => changeUnits('imperial')}
            type="button"
          >
            °F
          </button>
        </div>
      </div>
    </div>
  );
}

export default SearchBar;
