import { act, renderHook } from '@testing-library/react';
import { useSavedLocations } from './useSavedLocations';

describe('useSavedLocations', () => {
  it('saves and removes a location through the reducer', () => {
    const { result } = renderHook(() => useSavedLocations());
    const location = { id: 1, name: 'Minsk', latitude: 53.9, longitude: 27.56 };
    const weather = {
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
    };

    act(() => result.current.saveLocation(location, weather, 'metric'));
    expect(result.current.savedLocations).toHaveLength(1);

    act(() =>
      result.current.dispatch({
        type: 'delete',
        payload: { id: result.current.savedLocations[0].id },
      }),
    );
    expect(result.current.savedLocations).toHaveLength(0);
  });
});
