import { useEffect, useRef, useState } from 'react';
import type { SavedLocation, Units } from '../types/weather';
import { parseUpdate } from '../utils/parseWeather';

interface SavedLocationItemProps {
  item: SavedLocation;
  onUpdate: (id: string, patch: Partial<SavedLocation>) => void;
  onRemove: (id: string) => void;
}

function formatTemp(tempC: number, units: Units) {
  const value = units === 'imperial' ? (tempC * 9) / 5 + 32 : tempC;
  return `${value.toFixed(1)}°${units === 'imperial' ? 'F' : 'C'}`;
}

export function SavedLocationItem({ item, onUpdate, onRemove }: SavedLocationItemProps) {
  const [refetchCount, setRefetchCount] = useState(0);

  const onUpdateRef = useRef(onUpdate);
  useEffect(() => {
    onUpdateRef.current = onUpdate;
  });

  const handleRefreshClick = () => {
    onUpdateRef.current(item.id, { status: 'loading', error: undefined });
    setRefetchCount((prev) => prev + 1);
  };

  useEffect(() => {
    if (refetchCount === 0) return;

    const controller = new AbortController();

    async function fetchItemWeather() {
      try {
        const updateRes = await fetch(
          `https://api.open-meteo.com/v1/forecast?latitude=${item.latitude}&longitude=${item.longitude}&current=temperature_2m,weather_code`,
          { signal: controller.signal },
        );
        if (!updateRes.ok) throw new Error('Failed to refresh');

        const updateJson: unknown = await updateRes.json();
        const weather = parseUpdate(updateJson);

        if (!controller.signal.aborted) {
          onUpdateRef.current(item.id, {
            status: 'success',
            error: undefined,
            weather,
          });
        }
      } catch (err) {
        if (controller.signal.aborted || (err as Error).name === 'AbortError') {
          return;
        }
        onUpdateRef.current(item.id, {
          status: 'error',
          error: (err as Error).message || 'Refetch failed',
        });
      }
    }

    fetchItemWeather();

    return () => controller.abort();
  }, [refetchCount, item.id, item.latitude, item.longitude]);

  return (
    <li className="flex items-center justify-between gap-4 py-4 first:pt-0 last:pb-0">
      <div className="min-w-0 flex-1">
        <p className="truncate font-medium text-[#2C3530]">{item.name}</p>

        {item.status === 'loading' && <p className="text-xs text-[#788179]">Updating...</p>}
        {item.status === 'error' && (
          <p className="text-xs text-red-600">{item.error || 'Failed to update'}</p>
        )}
        {item.status === 'success' && item.weather && (
          <p className="text-xs text-[#8C938D]">
            Updated{' '}
            {new Date(item.weather.fetchedAt).toLocaleTimeString([], {
              hour: '2-digit',
              minute: '2-digit',
            })}
          </p>
        )}
      </div>

      <div className="flex items-center gap-2">
        {item.weather && (
          <span className="mr-2 text-lg font-semibold text-[#435C50]">
            {formatTemp(item.weather.tempC, item.units)}
          </span>
        )}

        <button
          type="button"
          onClick={handleRefreshClick}
          aria-label={`Refresh weather for ${item.name}`}
          className="grid h-8 w-8 place-items-center rounded-full border border-[#DED8CC] text-[#596A61] transition hover:bg-[#EAEFE7]"
        >
          <svg
            aria-hidden="true"
            className={item.status === 'loading' ? 'animate-spin' : ''}
            fill="none"
            height="14"
            viewBox="0 0 24 24"
            width="14"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8" />
            <path d="M21 3v5h-5" />
          </svg>
        </button>

        <button
          type="button"
          onClick={() => onRemove(item.id)}
          aria-label={`Remove ${item.name}`}
          className="grid h-8 w-8 place-items-center rounded-full border border-[#DED8CC] text-[#788179] transition hover:border-red-300 hover:bg-red-50 hover:text-red-600"
        >
          ✕
        </button>
      </div>
    </li>
  );
}
