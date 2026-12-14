import {
  weatherCodes,
  type ForecastResponse,
  type GeocodingResponse,
  type SavedLocation,
  type WeatherData,
} from '../types/weather';

export function parseLocation(data: unknown, fallbackQuery: string) {
  const geo = data as GeocodingResponse;
  const first = Array.isArray(geo?.results) ? geo.results[0] : undefined;

  if (!first || typeof first.latitude !== 'number' || typeof first.longitude !== 'number') {
    throw new Error(`City "${fallbackQuery}" not found`);
  }

  return {
    name: typeof first.name === 'string' && first.name ? first.name : fallbackQuery,
    country: typeof first.country === 'string' ? first.country : '',
    latitude: first.latitude,
    longitude: first.longitude,
  };
}

function isWeatherCode(code: string): code is keyof typeof weatherCodes {
  return code in weatherCodes;
}

function isNumberArray(value: unknown): value is number[] {
  return (
    Array.isArray(value) && value.length > 0 && value.every((item) => typeof item === 'number')
  );
}

function isStringArray(value: unknown): value is string[] {
  return (
    Array.isArray(value) && value.length > 0 && value.every((item) => typeof item === 'string')
  );
}

export function parseWeather(
  data: unknown,
  location: { name: string; country: string },
): WeatherData {
  const forecast = data as ForecastResponse;

  if (forecast?.error) {
    throw new Error(forecast.reason || 'Weather API returned an error');
  }

  const current = forecast?.current;
  const daily = forecast?.daily;

  if (
    !current ||
    !daily ||
    typeof current.temperature_2m !== 'number' ||
    typeof current.wind_speed_10m !== 'number' ||
    typeof current.relative_humidity_2m !== 'number' ||
    typeof current.weather_code !== 'number' ||
    typeof current.apparent_temperature !== 'number' ||
    !isNumberArray(daily.temperature_2m_min) ||
    !isNumberArray(daily.temperature_2m_max) ||
    !isStringArray(daily.sunrise)
  ) {
    throw new Error('Incomplete weather data received from server');
  }

  const weatherCode = String(current.weather_code);
  if (!isWeatherCode(weatherCode)) {
    throw new Error(`Unknown weather code received: ${weatherCode}`);
  }

  return {
    city: location.name,
    country: location.country,
    temperature: current.temperature_2m,
    apparentTemperature: current.apparent_temperature,
    minTemperature: daily.temperature_2m_min[0],
    maxTemperature: daily.temperature_2m_max[0],
    windSpeed: current.wind_speed_10m,
    humidity: current.relative_humidity_2m,
    weatherCode: weatherCode,
    sunriseTime: String(daily.sunrise).slice(11, 16),
  };
}

export function parseUpdate(data: unknown): NonNullable<SavedLocation['weather']> {
  const forecast = data as ForecastResponse;

  if (forecast?.error) {
    throw new Error(forecast.reason || 'Weather API returned an error');
  }

  const current = forecast?.current;

  if (
    !current ||
    typeof current.temperature_2m !== 'number' ||
    typeof current.weather_code !== 'number'
  ) {
    throw new Error('Incomplete weather data received from server');
  }

  const weatherCode = String(current.weather_code);
  if (!isWeatherCode(weatherCode)) {
    throw new Error(`Unknown weather code received: ${weatherCode}`);
  }

  return {
    tempC: current.temperature_2m,
    code: current.weather_code,
    fetchedAt: Date.now(),
  };
}

export function isValidSavedLocation(item: unknown): item is SavedLocation {
  if (typeof item !== 'object' || item === null) {
    return false;
  }

  const candidate = item as Record<string, unknown>;

  const hasValidBaseFields =
    typeof candidate.id === 'string' &&
    typeof candidate.name === 'string' &&
    typeof candidate.latitude === 'number' &&
    typeof candidate.longitude === 'number' &&
    (candidate.units === 'metric' || candidate.units === 'imperial') &&
    (candidate.status === 'idle' ||
      candidate.status === 'loading' ||
      candidate.status === 'success' ||
      candidate.status === 'error');

  if (!hasValidBaseFields) return false;

  if (candidate.weather !== undefined) {
    if (typeof candidate.weather !== 'object' || candidate.weather === null) {
      return false;
    }
    const weather = candidate.weather as Record<string, unknown>;
    if (
      typeof weather.tempC !== 'number' ||
      typeof weather.code !== 'number' ||
      typeof weather.fetchedAt !== 'number'
    ) {
      return false;
    }
  }

  if (candidate.error !== undefined && typeof candidate.error !== 'string') {
    return false;
  }

  return true;
}

export function sanitizeSavedLocations(raw: unknown): SavedLocation[] {
  if (!Array.isArray(raw)) return [];

  return raw
    .filter((item: unknown): item is SavedLocation => isValidSavedLocation(item))
    .map((item) => ({
      ...item,
      status: item.status === 'loading' ? (item.weather ? 'success' : 'idle') : item.status,
    }));
}
