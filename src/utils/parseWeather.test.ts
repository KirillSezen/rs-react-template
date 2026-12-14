import { describe, expect, it } from 'vitest';
import { sanitizeSavedLocations } from './parseWeather';

describe('sanitizeSavedLocations', () => {
  it('returns empty array for non-array input', () => {
    expect(sanitizeSavedLocations(null)).toEqual([]);
    expect(sanitizeSavedLocations('invalid')).toEqual([]);
    expect(sanitizeSavedLocations({ id: '1' })).toEqual([]);
  });

  it('filters out malformed items and keeps valid ones', () => {
    const raw = [
      {
        id: '51.507,-0.128',
        name: 'London, United Kingdom',
        latitude: 51.507,
        longitude: -0.128,
        units: 'metric',
        status: 'success',
        weather: { tempC: 18, code: 1, fetchedAt: 1700000000000 },
      },
      null,
      { id: 123, name: 'Bad ID' },
      { id: '1,2', name: 'Bad Units', latitude: 1, longitude: 2, units: 'kelvin', status: 'idle' },
      {
        id: '3,4',
        name: 'Bad Weather',
        latitude: 3,
        longitude: 4,
        units: 'metric',
        status: 'success',
        weather: { tempC: 'not-a-number', code: 0, fetchedAt: 123 },
      },
    ];

    const result = sanitizeSavedLocations(raw);
    expect(result).toHaveLength(1);
    expect(result[0].name).toBe('London, United Kingdom');
  });

  it('resets transient "loading" status on reload to "success" (if cached) or "idle"', () => {
    const raw = [
      {
        id: '1,1',
        name: 'With Cache',
        latitude: 1,
        longitude: 1,
        units: 'metric',
        status: 'loading',
        weather: { tempC: 20, code: 0, fetchedAt: 1700000000000 },
      },
      {
        id: '2,2',
        name: 'Without Cache',
        latitude: 2,
        longitude: 2,
        units: 'imperial',
        status: 'loading',
      },
    ];

    const result = sanitizeSavedLocations(raw);
    expect(result[0].status).toBe('success');
    expect(result[1].status).toBe('idle');
  });
});
