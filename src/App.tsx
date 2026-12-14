import SearchPanel from './components/SearchPanel/SearchPanel';
import { unitsName } from './types/units.type';
import type { UnitsType } from './types/units.type';
import { useState } from 'react';
import './App.scss';
import { getCityCoordinate, getWeather } from './api/weather';
import type { WeatherResponse } from './api/weather.types';
import WeatherCard from './components/WeatherCard/WeatherCard';
import ErrorComponent from './components/ErrorComponent/ErrorComponent';
import Loading from './components/Loading/Loading';

export function App() {
  const [city, setCity] = useState<string>('');
  const [searchedCity, setSearchedCity] = useState<string>('');
  const [units, setUnits] = useState<UnitsType>(unitsName.metric);
  const [data, setData] = useState<WeatherResponse | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string>('');

  async function handleSearch(submittedCity: string) {
    setLoading(true);
    setErrorMessage('');

    try {
      const cityData = await getCityCoordinate(submittedCity);
      const weather = await getWeather(cityData.latitude, cityData.longitude, units);
      setSearchedCity(cityData.name);
      setData(weather);
    } catch (error) {
      if (error instanceof Error) {
        setErrorMessage(error.message);
      } else {
        setErrorMessage('Something went wrong. Try again');
      }
    } finally {
      console.log(errorMessage);
      setLoading(false);
    }
  }

  return (
    <main className="app">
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
        {!loading && data && <WeatherCard city={searchedCity} weatherData={data} />}
        {errorMessage && <ErrorComponent errorMessage={errorMessage} />}
      </section>
    </main>
  );
}
