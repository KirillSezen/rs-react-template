import SearchBar from './components/SearchBar';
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
  return (
    <main className="min-h-screen overflow-hidden bg-[#F4EFE6] text-[#29352F]">
      <div className="relative mx-auto w-full max-w-330 px-5 py-6 sm:px-8 lg:px-12 lg:py-9">
        <SearchBar />
        <WeatherCard />
      </div>
    </main>
  );
}
