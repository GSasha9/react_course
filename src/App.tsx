import SearchPanel from './components/SearchPanel/SearchPanel';
import { useState } from 'react';
import './App.scss';
import WeatherCard from './components/WeatherCard/WeatherCard';
import ErrorComponent from './components/ErrorComponent/ErrorComponent';
import Loading from './components/Loading/Loading';
import SavedLocations from './components/SavedLocations/SavedLocations';
import { createWeatherId } from './utils/createWeatherId';
import ErrorBoundary from './components/ErrorBoundary/ErrorBoundary';
import ErrorBoundaryTestTrigger from './components/ErrorBoundary/ErrorBoundaryTestTrigger';
import { useSavedLocations } from './hooks/useSavedLocations/useSavedLocations';
import { useWeatherSearch } from './hooks/useWeatherSearch/useWeatherSearch';

export function App() {
  const [city, setCity] = useState('');

  const {
    searchedCity,
    currentLocation,
    units,
    searchedUnits,
    setUnits,
    data,
    loading,
    errorMessage,
    searchWeather,
  } = useWeatherSearch();

  const { savedLocations, dispatch, saveLocation } = useSavedLocations();

  function handleSaveLocation() {
    if (!currentLocation || !data || !searchedUnits) return;

    saveLocation(currentLocation, data, searchedUnits);
  }

  const currentSavedId =
    currentLocation && data && searchedUnits
      ? createWeatherId(
          currentLocation.name,
          currentLocation.latitude,
          currentLocation.longitude,
          searchedUnits,
          data.current.temperature_2m,
          data.current.weather_code,
          data.current.time,
        )
      : null;

  const isCurrentLocationSaved =
    currentSavedId !== null && savedLocations.some((location) => location.id === currentSavedId);
  return (
    <ErrorBoundary>
      <main className="app">
        <div className="app__layout">
          <section className="app__panel">
            <h1 className="app__title">Weather Dashboard</h1>
            <SearchPanel
              city={city}
              setCity={setCity}
              unit={units}
              setUnit={setUnits}
              onSearch={searchWeather}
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
        <ErrorBoundaryTestTrigger />
      </main>
    </ErrorBoundary>
  );
}
