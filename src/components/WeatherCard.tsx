import { useEffect, useState } from 'react';
import { parseLocation, parseWeather } from '../utils/parseWeather';
import {
  weatherCodes,
  type GeocodingResult,
  type SavedLocation,
  type Units,
  type WeatherData,
} from '../types/weather';
import { Spinner } from './Spinner';

interface WeatherCardProps {
  query: string;
  units: Units;
  onSave: (location: Omit<SavedLocation, 'id'>) => void;
  savedIds: string[];
}

function WeatherCard({ query, units, onSave, savedIds }: WeatherCardProps) {
  const [location, setLocation] = useState<GeocodingResult | null>(null);
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchWeatherByCity() {
      setLoading(true);
      setError(null);

      try {
        const geoRes = await fetch(
          `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(query.trim())}&count=10&language=en&format=json`,
          { signal: controller.signal },
        );
        if (!geoRes.ok) throw new Error('Failed to search city');

        const geoData: unknown = await geoRes.json();
        const location = parseLocation(geoData, query);

        if (!location) {
          throw new Error(`City "${query}" not found`);
        }

        setLocation(location);

        const unitParams =
          units === 'imperial' ? '&temperature_unit=fahrenheit&wind_speed_unit=mph' : '';

        const weatherRes = await fetch(
          `https://api.open-meteo.com/v1/forecast?latitude=${location.latitude}&longitude=${location.longitude}&current=temperature_2m,apparent_temperature,relative_humidity_2m,wind_speed_10m,weather_code&daily=sunrise,temperature_2m_min,temperature_2m_max${unitParams}&timezone=auto`,
          { signal: controller.signal },
        );
        if (!weatherRes.ok) throw new Error('Failed to fetch weather data');

        const weatherJson: unknown = await weatherRes.json();
        const parsedWeather = parseWeather(weatherJson, location);

        setWeather(parsedWeather);
      } catch (err) {
        if ((err as Error).name === 'AbortError') return;
        setError((err as Error).message || 'Something went wrong');
        setWeather(null);
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchWeatherByCity();

    return () => controller.abort();
  }, [query, units]);

  if (loading) {
    return <Spinner label={`Loading weather for ${query}...`} />;
  }
  if (error) return <p className="text-red-500">{error}</p>;
  if (!weather || !location) return null;

  const currentId = `${location.latitude.toFixed(4)},${location.longitude.toFixed(4)}`;
  const isAlreadySaved = savedIds.includes(currentId);

  const handleSaveClick = () => {
    const tempC = units === 'imperial' ? ((weather.temperature - 32) * 5) / 9 : weather.temperature;

    onSave({
      name: weather.country ? `${weather.city}, ${weather.country}` : weather.city,
      latitude: location.latitude,
      longitude: location.longitude,
      units,
      weather: {
        tempC,
        code: Number(weather.weatherCode),
        fetchedAt: Date.now(),
      },
      status: 'success',
    });
  };

  return (
    <section>
      <div className="relative h-120 min-h-103.75 overflow-hidden rounded-[34px] bg-[#CBD9CB] p-7 shadow-[0_24px_70px_rgba(68,82,73,0.12)] sm:p-10">
        <div className="absolute -right-24 -top-28 h-80 w-80 rounded-full border-44 border-[#E8D7AE]/50" />
        <div className="absolute -bottom-28 right-10 h-64 w-64 rounded-full bg-[#B9CAB9]/65" />
        <div className="relative z-10 flex h-full flex-col justify-between gap-16">
          <div>
            <div className="mb-8 flex justify-between items-center gap-2 text-sm font-medium text-[#52655C]">
              <div>
                <span>
                  {weather.city}, {weather.country}
                </span>
                <span className="text-[#89978F]">•</span>
                <span>
                  {new Date().toLocaleDateString('en-US', {
                    weekday: 'long',
                    month: 'long',
                    day: 'numeric',
                  })}
                </span>
              </div>

              <button
                type="button"
                onClick={handleSaveClick}
                aria-pressed={isAlreadySaved}
                className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                  isAlreadySaved
                    ? 'border border-[#435C50] bg-[#EAEFE7] text-[#435C50]'
                    : 'bg-[#435C50] text-white hover:bg-[#364B41]'
                }`}
              >
                {isAlreadySaved ? 'Saved' : '+ Save location'}
              </button>
            </div>

            <div className="flex items-start">
              <span className="font-display text-[96px] leading-[0.8] tracking-[-0.07em] sm:text-[120px]">
                {weather.temperature.toFixed(1)}
              </span>
              <span className="ml-2 mt-1 text-3xl font-light text-[#506259]">
                °{units === 'metric' ? 'C' : 'F'}
              </span>
            </div>
            <p className="mt-6 text-xl font-medium">{weatherCodes[weather.weatherCode]}</p>
            <p className="mt-1 text-sm text-[#687A70]">
              Feels like {weather.apparentTemperature}° · H: {weather.maxTemperature}° L:{' '}
              {weather.minTemperature}°
            </p>
          </div>

          <div className="flex flex-wrap gap-x-8 gap-y-3 text-sm text-[#52655C]">
            <span className="flex items-center gap-2">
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
                <path d="M3 8h11c2.5 0 2.5-4 0-4-1 0-1.8.5-2.2 1.2" />
                <path d="M3 12h16c2.7 0 2.7 4 0 4-1 0-1.8-.5-2.2-1.2M3 16h8" />
              </svg>
              {weather.windSpeed} {units === 'metric' ? 'km/h' : 'mph'}
            </span>
            <span className="flex items-center gap-2">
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
                <path d="M12 2S6 9.1 6 14a6 6 0 0 0 12 0c0-4.9-6-12-6-12Z" />
              </svg>
              {weather.humidity}%
            </span>
            <span className="flex items-center gap-2">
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
                <path d="M4 18h16M6 14a6 6 0 0 1 12 0M12 2v3M4.2 6.2l2.1 2.1M19.8 6.2l-2.1 2.1" />
              </svg>
              {weather.sunriseTime} {Number(weather.sunriseTime.slice(0, 2)) >= 12 ? 'PM' : 'AM'}
            </span>
          </div>
        </div>

        <div className="absolute bottom-16 right-5 hidden sm:block md:right-14">
          <div className="relative h-36 w-44">
            <div className="absolute right-4 top-0 h-24 w-24 rounded-full bg-[#E6B864] shadow-[0_0_50px_rgba(230,184,100,0.25)]" />
            <div className="absolute bottom-2 left-0 h-20 w-36 rounded-full bg-[#F4F0E7]/95 shadow-[0_10px_30px_rgba(82,101,92,0.1)] before:absolute before:-top-8 before:left-7 before:h-20 before:w-20 before:rounded-full before:bg-[#F4F0E7] after:absolute after:-top-3 after:right-5 after:h-16 after:w-16 after:rounded-full after:bg-[#F4F0E7]" />
          </div>
        </div>
      </div>
    </section>
  );
}

export default WeatherCard;
