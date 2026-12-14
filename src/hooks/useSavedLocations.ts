import { useReducer } from 'react';
import savedLocationReducer from '../reducers/savedLocationReducer';
import { mapWeatherToSavedData } from '../mappers/mapWeatherToSavedData';
import type { GeocodingResult } from '../api/weather.types';
import type { WeatherResponse } from '../api/weather.types';
import type { UnitsType } from '../types/units.type';

export function useSavedLocations() {
  const [savedLocations, dispatch] = useReducer(savedLocationReducer, []);

  function saveLocation(location: GeocodingResult, weather: WeatherResponse, units: UnitsType) {
    dispatch({
      type: 'save',
      payload: mapWeatherToSavedData(location, weather, units),
    });
  }

  return {
    savedLocations,
    dispatch,
    saveLocation,
  };
}
