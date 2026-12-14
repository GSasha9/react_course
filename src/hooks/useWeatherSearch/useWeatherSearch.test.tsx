import { act, renderHook, waitFor } from '@testing-library/react';
import { vi } from 'vitest';
import { useWeatherSearch } from '../useWeatherSearch/useWeatherSearch';
import { getCityCoordinate, getWeather } from '../../api/weather';

vi.mock('../../api/weather', () => ({
  getCityCoordinate: vi.fn(),
  getWeather: vi.fn(),
}));

describe('useWeatherSearch', () => {
  beforeEach(() => {
    vi.mocked(getCityCoordinate).mockReset();
    vi.mocked(getWeather).mockReset();
  });

  it('returns successful search data', async () => {
    vi.mocked(getCityCoordinate).mockResolvedValue({
      id: 1,
      name: 'Minsk',
      latitude: 53.9,
      longitude: 27.56,
    });
    vi.mocked(getWeather).mockResolvedValue({
      current: {
        rain: 0,
        relative_humidity_2m: 60,
        temperature_2m: 20,
        time: '2026-12-14T15:00',
        weather_code: 1,
        wind_speed_10m: 10,
      },
      current_units: {
        rain: 'mm',
        relative_humidity_2m: '%',
        temperature_2m: '°C',
        time: 'iso8601',
        weather_code: 'wmo code',
        wind_speed_10m: 'km/h',
      },
    });

    const { result } = renderHook(() => useWeatherSearch());
    act(() => result.current.searchWeather('Minsk'));

    await waitFor(() => expect(result.current.data).not.toBeNull());
    expect(result.current.searchedCity).toBe('Minsk');
    expect(result.current.searchedUnits).toBe('metric');
  });

  it('exposes a human-readable error', async () => {
    vi.mocked(getCityCoordinate).mockRejectedValue(new Error('City not found'));
    const { result } = renderHook(() => useWeatherSearch());

    act(() => result.current.searchWeather('Unknown'));

    await waitFor(() => expect(result.current.errorMessage).toBe('City not found'));
  });
});
