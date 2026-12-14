import SearchPanel from './components/SearchPanel/SearchPanel';
import { unitsName } from './types/units.type';
import type { UnitsType } from './types/units.type';
import { useReducer, useState } from 'react';
import './App.scss';
import { getCityCoordinate, getWeather } from './api/weather';
import type { WeatherResponse } from './api/weather.types';
import WeatherCard from './components/WeatherCard/WeatherCard';
import ErrorComponent from './components/ErrorComponent/ErrorComponent';
import Loading from './components/Loading/Loading';
import SavedLocations from './components/SavedLocations/SavedLocations';
import savedLocationReducer from './reducers/savedLocationReducer';
import { mapWeatherToSavedData } from './mappers/mapWeatherToSavedData';
import type { GeocodingResult } from './api/weather.types';
import { createWeatherId } from './utils/createWeatherId';

export function App() {
  const [city, setCity] = useState<string>('');
  const [searchedCity, setSearchedCity] = useState<string>('');
  const [currentLocation, setCurrentLocation] = useState<GeocodingResult | null>(null);
  const [units, setUnits] = useState<UnitsType>(unitsName.metric);
  const [data, setData] = useState<WeatherResponse | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string>('');
  const [savedLocations, dispatch] = useReducer(savedLocationReducer, []);

  async function handleSearch(submittedCity: string) {
    setLoading(true);
    setErrorMessage('');

    try {
      const cityData = await getCityCoordinate(submittedCity);
      const weather = await getWeather(cityData.latitude, cityData.longitude, units);
      setSearchedCity(cityData.name);
      setCurrentLocation(cityData);
      setData(weather);
    } catch (error) {
      if (error instanceof Error) {
        setErrorMessage(error.message);
      } else {
        setErrorMessage('Something went wrong. Try again');
      }
    } finally {
      setLoading(false);
    }
  }

  function handleSaveLocation() {
    if (!currentLocation || !data) return;

    dispatch({
      type: 'save',
      payload: mapWeatherToSavedData(currentLocation, data, units),
    });
  }

  const currentSavedId =
    currentLocation && data
      ? createWeatherId(
          currentLocation.name,
          currentLocation.latitude,
          currentLocation.longitude,
          units,
          data.current.temperature_2m,
          data.current.weather_code,
          data.current.time,
        )
      : null;

  const isCurrentLocationSaved =
    currentSavedId !== null && savedLocations.some((location) => location.id === currentSavedId);
  return (
    <main className="app">
      <div className="app__layout">
        <section className="app__panel">
          <h1 className="app__title">Weather Dashboard</h1>
          <SearchPanel
            city={city}
            setCity={setCity}
            unit={units}
            setUnit={setUnits}
            onSearch={handleSearch}
          />
          {loading && <Loading />}
          {!loading && data && (
            <WeatherCard
              city={searchedCity}
              weatherData={data}
              isSaved={isCurrentLocationSaved}
              onSave={handleSaveLocation}
            />
          )}
          {errorMessage && <ErrorComponent errorMessage={errorMessage} />}
        </section>

        <SavedLocations locations={savedLocations} dispatch={dispatch} />
      </div>
    </main>
  );
}
