import type { GeocodingResponse, GeocodingResult, WeatherResponse } from './weather.types';

const GEO_URL = 'https://geocoding-api.open-meteo.com/v1/search';

const WEATHER_URL = 'https://api.open-meteo.com/v1/forecast';

export async function getCityCoordinate(
  city: string,
  signal?: AbortSignal,
): Promise<GeocodingResult> {
  const url = new URL(GEO_URL);

  url.searchParams.set('name', city);
  url.searchParams.set('count', '1');
  url.searchParams.set('language', 'en');
  url.searchParams.set('format', 'json');

  const response = await fetch(url, { signal });

  if (!response.ok) {
    throw new Error('City search failed');
  }

  const data = (await response.json()) as GeocodingResponse;

  if (!data.results?.length) {
    throw new Error('City not found');
  }

  return data.results[0];
}

export async function getWeather(
  latitude: number,
  longitude: number,
  units: string,
  signal?: AbortSignal,
): Promise<WeatherResponse> {
  const url = new URL(WEATHER_URL);

  url.searchParams.set('latitude', latitude.toString());
  url.searchParams.set('longitude', longitude.toString());
  url.searchParams.set(
    'current',
    'temperature_2m,relative_humidity_2m,rain,wind_speed_10m,weather_code',
  );

  url.searchParams.set('timezone', 'auto');

  url.searchParams.set('temperature_unit', units === 'metric' ? 'celsius' : 'fahrenheit');

  url.searchParams.set('wind_speed_unit', units === 'metric' ? 'kmh' : 'mph');

  url.searchParams.set('precipitation_unit', units === 'metric' ? 'mm' : 'inch');

  const response = await fetch(url, { signal });

  if (!response.ok) {
    throw new Error('Weather request failed');
  }

  const weather = await response.json();

  return weather;
}
