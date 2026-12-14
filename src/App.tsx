import { useState } from 'react';
import SearchBar from './components/SearchBar';
import WeatherCard from './components/WeatherCard';
import type { SavedLocation, Units } from './types/weather';
import SavedLocationsList from './components/SavedLocation';
import { ErrorBoundary } from './components/ErrorBoundary';
import { BuggyWidget } from './components/BuggyWidget';
import { useLocalStorage } from './hooks/useLocalStorage';
import { isValidSavedLocation } from './utils/parseWeather';

/**
 * Placeholder starting point.
 *
 * This is a coaching starter, not a finished app. Do NOT ask the AI to fill in
 * the whole Weather Dashboard here — read TASK.md, plan the approach with your
 * assistant, and build it in small, understood steps. Replace this component as
 * you go, and record each decision in CHANGELOG.md.
 */

function sanitizeSavedLocations(raw: unknown): SavedLocation[] {
  if (!Array.isArray(raw)) return [];

  return raw
    .filter((item: unknown): item is SavedLocation => isValidSavedLocation(item))
    .map((item) => ({
      ...item,
      status: item.status === 'loading' ? (item.weather ? 'success' : 'idle') : item.status,
    }));
}

export function App() {
  const [searchParams, setSearchParams] = useState<{ query: string }>({
    query: 'Moscow',
  });
  const [units, setUnits] = useState<Units>('metric');
  const [savedLocations, setSavedLocations] = useLocalStorage<SavedLocation[]>(
    'weather-app:saved-locations',
    [],
    sanitizeSavedLocations,
  );

  const savedIds = savedLocations.map((loc) => loc.id);

  const handleSearch = (query: string) => {
    setSearchParams({ query });
  };

  const handleSaveLocation = (newItem: Omit<SavedLocation, 'id'>) => {
    const id = `${newItem.latitude.toFixed(4)},${newItem.longitude.toFixed(4)}`;

    setSavedLocations((prev) => {
      const exists = prev.some((item) => item.id === id);
      if (exists) {
        return prev.map((item) => (item.id === id ? { ...newItem, id } : item));
      }
      return [{ ...newItem, id }, ...prev];
    });
  };

  const handleRemoveLocation = (id: string) => {
    setSavedLocations((prev) => prev.filter((item) => item.id !== id));
  };

  function handleUpdateLocation(id: string, patch: Partial<SavedLocation>) {
    setSavedLocations((prev) =>
      prev.map((item) => (item.id === id ? { ...item, ...patch } : item)),
    );
  }

  return (
    <main className="min-h-screen overflow-hidden bg-[#F4EFE6] text-[#29352F]">
      <div className="relative mx-auto w-full max-w-330 px-5 py-6 sm:px-8 lg:px-12 lg:py-9">
        <ErrorBoundary>
          <SearchBar units={units} onSearch={handleSearch} onChangeUnits={setUnits} />
          <BuggyWidget />
          <div className="grid gap-3 lg:grid-cols-[1.25fr_0.75fr]">
            <WeatherCard
              query={searchParams.query}
              units={units}
              onSave={handleSaveLocation}
              savedIds={savedIds}
            />
            <SavedLocationsList
              locations={savedLocations}
              onUpdate={handleUpdateLocation}
              onRemove={handleRemoveLocation}
            />
          </div>
          <footer className="mt-6 flex items-center justify-between px-2 text-[11px] text-[#989B95]">
            <span>Updated a few moments ago</span>
            <span>Weather, at your pace.</span>
          </footer>
        </ErrorBoundary>
      </div>
    </main>
  );
}
