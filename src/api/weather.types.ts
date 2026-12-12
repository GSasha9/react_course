export interface GeocodingResult {
  id: number;
  name: string;
  latitude: number;
  longitude: number;
}

export interface GeocodingResponse {
  results?: GeocodingResult[];
}

export interface WeatherResponse {
  current: {
    rain: number;
    relative_humidity_2m: number;
    temperature_2m: number;
    time: string;
    weather_code: number;
    wind_speed_10m: number;
  };
  current_units: {
    rain: string;
    relative_humidity_2m: string;
    temperature_2m: string;
    time: string;
    weather_code: string;
    wind_speed_10m: string;
  };
}
