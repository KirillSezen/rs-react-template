import { useState } from 'react';
import NextHours from './components/NextHours';
import SearchBar, { type Units } from './components/SearchBar';
import WeatherCard from './components/WeatherCard';

/**
 * Placeholder starting point.
 *
 * This is a coaching starter, not a finished app. Do NOT ask the AI to fill in
 * the whole Weather Dashboard here — read TASK.md, plan the approach with your
 * assistant, and build it in small, understood steps. Replace this component as
 * you go, and record each decision in CHANGELOG.md.
 */
export function App() {
  const [searchParams, setSearchParams] = useState<{ query: string }>({
    query: 'Moscow',
  });
  const [unitsParams, setUnitsParams] = useState<{ units: Units }>({ units: 'metric' });

  const handleSearch = (query: string) => {
    setSearchParams({ query });
  };

  const handleUnitsChange = (units: Units) => {
    setUnitsParams({ units });
  };

  return (
    <main className="min-h-screen overflow-hidden bg-[#F4EFE6] text-[#29352F]">
      <div className="relative mx-auto w-full max-w-330 px-5 py-6 sm:px-8 lg:px-12 lg:py-9">
        <SearchBar onSearch={handleSearch} onChangeUnits={handleUnitsChange} />
        <WeatherCard query={searchParams.query} units={unitsParams.units} />
        <NextHours />
        <footer className="mt-6 flex items-center justify-between px-2 text-[11px] text-[#989B95]">
          <span>Updated a few moments ago</span>
          <span>Weather, at your pace.</span>
        </footer>
      </div>
    </main>
  );
}
