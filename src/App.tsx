import SearchPanel from './components/SearchPanel/SearchPanel';
import { unitsName } from './types/units.type';
import type { UnitsType } from './types/units.type';
import { useState } from 'react';
import './App.scss';
import { getCityCoordinate, getWeather } from './api/weather';
import type { WeatherResponse } from './api/weather.types';
import WeatherCard from './components/WeatherCard/WeatherCard';

export function App() {
  const [city, setCity] = useState<string>('');
  const [searchedCity, setSearchedCity] = useState<string>('');
  const [units, setUnits] = useState<UnitsType>(unitsName.metric);
  const [data, setData] = useState<WeatherResponse | null>(null);

  async function handleSearch(submittedCity: string) {
    const cityData = await getCityCoordinate(submittedCity);
    const weather = await getWeather(cityData.latitude, cityData.longitude, units);
    setSearchedCity(cityData.name);
    setData(weather);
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
        <WeatherCard city={searchedCity} weatherData={data} />
      </section>
    </main>
  );
}
