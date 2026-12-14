export interface GeocodingResult {
  name: string;
  country: string;
  latitude: number;
  longitude: number;
}

export type Units = 'metric' | 'imperial';

export interface GeocodingResponse {
  results?: GeocodingResult[];
}

export interface OpenMeteoCurrent {
  apparent_temperature?: number;
  temperature_2m?: number;
  relative_humidity_2m?: number;
  wind_speed_10m?: number;
  weather_code?: number;
}

export interface OpenMeteoDaily {
  sunrise?: string[];
  temperature_2m_max?: number[];
  temperature_2m_min?: number[];
}

export interface ForecastResponse {
  daily?: OpenMeteoDaily;
  current?: OpenMeteoCurrent;
  error?: boolean;
  reason?: string;
}

export interface WeatherData {
  city: string;
  country: string;
  temperature: number;
  apparentTemperature: number;
  minTemperature: number;
  maxTemperature: number;
  windSpeed: number;
  humidity: number;
  weatherCode: keyof typeof weatherCodes;
  sunriseTime: string;
}

export type Status = 'idle' | 'loading' | 'success' | 'error';

export interface SavedLocation {
  id: string;
  name: string;
  latitude: number;
  longitude: number;
  units: Units;
  weather?: { tempC: number; code: number; fetchedAt: number };
  status: Status;
  error?: string;
}

export const weatherCodes = {
  '0': 'Clear sky',
  '1': 'Mainly clear',
  '2': 'Partly cloudy',
  '3': 'Overcast',
  '45': 'Fog',
  '48': 'Depositing rime fog',
  '51': 'Light drizzle',
  '53': 'Moderate drizzle',
  '55': 'Dense drizzle',
  '56': 'Light freezing drizzle',
  '57': 'Dense freezing drizzle',
  '61': 'Slight rain',
  '63': 'Moderate rain',
  '65': 'Heavy rain',
  '66': 'Light freezing rain',
  '67': 'Heavy freezing rain',
  '71': 'Slight snowfall',
  '73': 'Moderate snowfall',
  '75': 'Heavy snowfall',
  '77': 'Snow grains',
  '80': 'Slight rain showers',
  '81': 'Moderate rain showers',
  '82': 'Violent rain showers',
  '85': 'Slight snow showers',
  '86': 'Heavy snow showers',
  '95': 'Thunderstorm',
  '96': 'Thunderstorm with slight hail',
  '97': 'Heavy thunderstorm',
  '99': 'Thunderstorm with heavy hail',
};
