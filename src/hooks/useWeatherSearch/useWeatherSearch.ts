import { useEffect, useState } from 'react';
import { unitsName, type UnitsType } from '../../types/units.type';
import type { GeocodingResult, WeatherResponse } from '../../api/weather.types';
import { getCityCoordinate, getWeather } from '../../api/weather';

interface SearchRequest {
  city: string;
  units: UnitsType;
}

export function useWeatherSearch() {
  const [searchedCity, setSearchedCity] = useState<string>('');
  const [currentLocation, setCurrentLocation] = useState<GeocodingResult | null>(null);
  const [units, setUnits] = useState<UnitsType>(unitsName.metric);
  const [searchedUnits, setSearchedUnits] = useState<UnitsType | null>(null);
  const [data, setData] = useState<WeatherResponse | null>(null);
  const [searchRequest, setSearchRequest] = useState<SearchRequest | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string>('');

  useEffect(() => {
    const controller = new AbortController();

    async function fetchWeather() {
      if (!searchRequest) return;
      try {
        setLoading(true);
        const cityData = await getCityCoordinate(searchRequest.city);

        const weather = await getWeather(
          cityData.latitude,
          cityData.longitude,
          searchRequest.units,
        );

        setSearchedCity(cityData.name);
        setCurrentLocation(cityData);
        setData(weather);
        setSearchedUnits(searchRequest.units);
      } catch (error) {
        if (controller.signal.aborted) return;

        if (error instanceof Error) {
          setErrorMessage(error.message);
        } else {
          setErrorMessage('Something went wrong. Try again');
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchWeather();

    return () => {
      controller.abort();
    };
  }, [searchRequest]);

  function searchWeather(city: string) {
    setSearchRequest({ city, units });
  }

  return {
    searchedCity,
    currentLocation,
    units,
    setUnits,
    searchedUnits,
    data,
    loading,
    errorMessage,
    searchWeather,
  };
}
