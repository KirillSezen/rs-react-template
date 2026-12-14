import type { SavedLocation } from '../types/weather';
import { SavedLocationItem } from './SavedLocationItem';

interface SavedLocationsListProps {
  locations: SavedLocation[];
  onUpdate: (id: string, patch: Partial<SavedLocation>) => void;
  onRemove: (id: string) => void;
}

export function SavedLocationsList({ locations, onUpdate, onRemove }: SavedLocationsListProps) {
  return (
    <aside className="rounded-[34px] border border-[#DED8CC] bg-[#FCF9F3]/85 p-7 shadow-[0_18px_50px_rgba(68,82,73,0.06)] sm:p-8">
      <div className="mb-7 flex items-center justify-between">
        <div>
          <h2 className="font-display mt-1 text-2xl text-[#2C3530]">Saved locations list</h2>
        </div>
        <div
          className="grid h-10 w-10 place-items-center rounded-full border border-[#DED8CC] text-[#596A61] transition hover:bg-[#EAEFE7]"
          aria-label="Saved locations icon"
        >
          <svg
            aria-hidden="true"
            fill="none"
            height="18"
            viewBox="0 0 24 24"
            width="18"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.7"
          >
            <path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3Z" />
            <path d="M9 3v15M15 6v15" />
          </svg>
        </div>
      </div>

      {locations.length === 0 ? (
        <p className="py-6 text-sm text-[#8C938D]">
          No saved locations yet. Search for a city and click "+ Save".
        </p>
      ) : (
        <ul className="max-h-70 divide-y divide-[#E7E1D7] overflow-y-auto pr-2 [scrollbar-color:#DED8CC_transparent] scrollbar-thin [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-[#DED8CC] hover:[&::-webkit-scrollbar-thumb]:bg-[#435C50] [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar]:w-1.5">
          {locations.map((item) => (
            <SavedLocationItem key={item.id} item={item} onUpdate={onUpdate} onRemove={onRemove} />
          ))}
        </ul>
      )}
    </aside>
  );
}

export default SavedLocationsList;
