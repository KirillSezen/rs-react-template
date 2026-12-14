import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import WeatherCard from './WeatherCard';

function mockJsonResponse(data: unknown, ok = true) {
  return Promise.resolve({
    ok,
    json: () => Promise.resolve(data),
  } as Response);
}

describe('WeatherCard', () => {
  it('shows loading spinner while fetching and renders weather data on success', async () => {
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
            temperature_2m: 22.4,
            apparent_temperature: 20.2,
            relative_humidity_2m: 55,
            wind_speed_10m: 12,
            weather_code: 1,
          },
          daily: {
            temperature_2m_min: [18.3],
            temperature_2m_max: [24.5],
            sunrise: ['2026-12-14T07:58'],
          },
        }),
      );

    render(<WeatherCard query="Moscow" units="metric" onSave={vi.fn()} savedIds={[]} />);

    expect(screen.getByRole('status')).toHaveTextContent(/Loading weather for Moscow/i);

    expect(await screen.findByText('Moscow, Russia')).toBeInTheDocument();
    expect(screen.getByText('22.4')).toBeInTheDocument();
    expect(screen.getByText(/55%/)).toBeInTheDocument();

    const calledGeoUrl = String(fetchMock.mock.calls[0][0]);
    expect(calledGeoUrl).toContain('name=Moscow');
  });

  it('displays error message when city is not found', async () => {
    vi.mocked(fetch).mockImplementationOnce(() => mockJsonResponse({ results: [] }));

    render(<WeatherCard query="Atlantis" units="metric" onSave={vi.fn()} savedIds={[]} />);

    expect(await screen.findByText(/City "Atlantis" not found/i)).toBeInTheDocument();
  });

  it('normalizes Fahrenheit temperature to Celsius when saving an imperial result', async () => {
    const onSave = vi.fn();
    vi.mocked(fetch)
      .mockImplementationOnce(() =>
        mockJsonResponse({
          results: [
            { name: 'Miami', country: 'United States', latitude: 25.76, longitude: -80.19 },
          ],
        }),
      )
      .mockImplementationOnce(() =>
        mockJsonResponse({
          current: {
            temperature_2m: 77.0,
            apparent_temperature: 75.2,
            relative_humidity_2m: 70,
            wind_speed_10m: 10,
            weather_code: 0,
          },
          daily: {
            temperature_2m_min: [73.3],
            temperature_2m_max: [78.5],
            sunrise: ['2026-12-12T07:58'],
          },
        }),
      );

    const user = userEvent.setup();
    render(<WeatherCard query="Miami" units="imperial" onSave={onSave} savedIds={[]} />);

    await screen.findByText('77.0');
    await user.click(screen.getByRole('button', { name: /\+ Save/i }));

    expect(onSave).toHaveBeenCalledWith(
      expect.objectContaining({
        name: 'Miami, United States',
        units: 'imperial',
        weather: expect.objectContaining({ tempC: 25, code: 0 }),
      }),
    );
  });

  it('aborts in-flight request when query changes before completion', async () => {
    let firstSignal: AbortSignal | undefined;

    vi.mocked(fetch).mockImplementation((_url, init) => {
      if (!firstSignal) {
        firstSignal = init?.signal ?? undefined;
        return new Promise(() => {});
      }
      return mockJsonResponse({
        results: [{ name: 'Paris', country: 'France', latitude: 48.85, longitude: 2.35 }],
      });
    });

    const { rerender } = render(
      <WeatherCard query="Berlin" units="metric" onSave={vi.fn()} savedIds={[]} />,
    );

    await waitFor(() => expect(firstSignal).toBeDefined());
    expect(firstSignal?.aborted).toBe(false);

    rerender(<WeatherCard query="Paris" units="metric" onSave={vi.fn()} savedIds={[]} />);

    expect(firstSignal?.aborted).toBe(true);
  });
});
