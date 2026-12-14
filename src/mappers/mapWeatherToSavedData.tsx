import type { WeatherResponse, GeocodingResult } from '../api/weather.types';
import type { SavedLocationState, Units } from '../reducers/savedLocationReducer';
import { createWeatherId } from '../utils/createWeatherId';

export function mapWeatherToSavedData(
  geoCoordinates: GeocodingResult,
  weatherData: WeatherResponse,
  units: Units,
): SavedLocationState {
  const id = createWeatherId(
    geoCoordinates.name,
    geoCoordinates.latitude,
    geoCoordinates.longitude,
    units,
    weatherData.current.temperature_2m,
    weatherData.current.weather_code,
    weatherData.current.time,
  );

  return {
    id: id,
    name: geoCoordinates.name,
    latitude: geoCoordinates.latitude,
    longitude: geoCoordinates.longitude,
    units,
    weather: {
      tempC: weatherData.current.temperature_2m,
      code: weatherData.current.weather_code,
      fetchedAt: Date.parse(weatherData.current.time),
    },
    status: 'success',
  };
}
