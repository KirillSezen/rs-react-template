import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { App } from './App';

function mockJsonResponse(data: unknown, ok = true) {
  return Promise.resolve({
    ok,
    json: () => Promise.resolve(data),
  } as Response);
}

describe('App Saved locations list & persistence', () => {
  it('adds, refreshes, persists across reloads, and removes saved locations', async () => {
    const fetchMock = vi.mocked(fetch);

    fetchMock
      .mockImplementationOnce(() =>
        mockJsonResponse({
          results: [{ name: 'Moscow', country: 'Russia', latitude: 55.75, longitude: 37.62 }],
        }),
      )
      .mockImplementationOnce(() =>
        mockJsonResponse({
          current: {
            temperature_2m: 15.5,
            apparent_temperature: 17.2,
            relative_humidity_2m: 60,
            wind_speed_10m: 10,
            weather_code: 2,
          },
          daily: {
            temperature_2m_min: [14.3],
            temperature_2m_max: [16.5],
            sunrise: ['2026-12-15T07:58'],
          },
        }),
      );

    const user = userEvent.setup();
    const { unmount } = render(<App />);

    expect(screen.getByText(/No saved locations yet/i)).toBeInTheDocument();

    const input = screen.getByPlaceholderText(/Search a city.../i);
    await user.type(input, 'Moscow');
    await user.click(screen.getByRole('button', { name: /search/i }));

    await screen.findByText(/Moscow/i);

    await user.click(screen.getByRole('button', { name: /\+ save/i }));

    expect(screen.getByRole('button', { name: /Refresh weather for Moscow/i })).toBeInTheDocument();
    expect(screen.getByText('15.5')).toBeInTheDocument();

    fetchMock.mockImplementationOnce(() =>
      mockJsonResponse({
        current: { temperature_2m: 19.3, weather_code: 0 },
      }),
    );

    await user.click(screen.getByRole('button', { name: /Refresh weather for Moscow/i }));
    expect(await screen.findByText('19.3°C')).toBeInTheDocument();

    unmount();

    fetchMock
      .mockImplementationOnce(() =>
        mockJsonResponse({
          results: [{ name: 'Moscow', country: 'Russia', latitude: 55.75, longitude: 37.62 }],
        }),
      )
      .mockImplementationOnce(() =>
        mockJsonResponse({
          current: {
            temperature_2m: 15,
            apparent_temperature: 17.2,
            relative_humidity_2m: 60,
            wind_speed_10m: 10,
            weather_code: 2,
          },
          daily: {
            temperature_2m_min: [14.3],
            temperature_2m_max: [16.5],
            sunrise: ['2026-12-15T07:58'],
          },
        }),
      );

    render(<App />);

    expect(await screen.findByText('19.3°C')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /Remove Moscow/i }));
    expect(screen.getByText(/No saved locations yet/i)).toBeInTheDocument();
  });

  it('aborts overlapping refetch requests on the same saved item', async () => {
    localStorage.setItem(
      'weather-app:saved-locations',
      JSON.stringify([
        {
          id: '48.857,2.352',
          name: 'Paris, France',
          latitude: 48.857,
          longitude: 2.352,
          units: 'metric',
          status: 'success',
          weather: { tempC: 16, code: 1, fetchedAt: Date.now() },
        },
      ]),
    );

    const signals: AbortSignal[] = [];

    vi.mocked(fetch).mockImplementation((url, init) => {
      const urlStr = String(url);
      if (urlStr.includes('geocoding-api') || urlStr.includes('latitude=51.5')) {
        return new Promise(() => {});
      }

      if (init?.signal) signals.push(init.signal);

      if (signals.length === 1) {
        return new Promise(() => {});
      }

      return mockJsonResponse({
        current: { temperature_2m: 21, weather_code: 0 },
      });
    });

    const user = userEvent.setup();
    render(<App />);

    const refreshBtn = await screen.findByRole('button', {
      name: /Refresh weather for Paris, France/i,
    });

    await user.click(refreshBtn);
    await user.click(refreshBtn);

    await waitFor(() => expect(signals).toHaveLength(2));
    expect(signals[0].aborted).toBe(true);
    expect(signals[1].aborted).toBe(false);
  });
});
