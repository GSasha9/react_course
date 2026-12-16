import { useCallback } from 'react';
import savedLocationReducer, {
  type SavedLocationAction,
} from '../../reducers/savedLocationReducer';
import { mapWeatherToSavedData } from '../../mappers/mapWeatherToSavedData';
import type { GeocodingResult } from '../../api/weather.types';
import type { WeatherResponse } from '../../api/weather.types';
import type { UnitsType } from '../../types/units.type';
import { useLocalStorage } from '../useLocalStorage/useLocalStorage';

export function useSavedLocations() {
  const { savedList, setSavedList } = useLocalStorage();

  const dispatch = useCallback(
    (action: SavedLocationAction) => {
      setSavedList((prev) => savedLocationReducer(prev, action));
    },
    [setSavedList],
  );

  function saveLocation(location: GeocodingResult, weather: WeatherResponse, units: UnitsType) {
    dispatch({
      type: 'save',
      payload: mapWeatherToSavedData(location, weather, units),
    });
  }

  return {
    savedLocations: savedList,
    dispatch,
    saveLocation,
  };
}
