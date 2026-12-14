import { mapWeatherToSavedData } from './mapWeatherToSavedData';

describe('mapWeatherToSavedData', () => {
  it('maps API values to a saved location', () => {
    const mapped = mapWeatherToSavedData(
      { id: 1, name: 'Minsk', latitude: 53.9, longitude: 27.56 },
      {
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
      },
      'metric',
    );

    expect(mapped).toEqual(
      expect.objectContaining({
        name: 'Minsk',
        latitude: 53.9,
        longitude: 27.56,
        units: 'metric',
        status: 'success',
        weather: expect.objectContaining({ tempC: 20, code: 1 }),
      }),
    );
  });
});
