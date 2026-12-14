import type { WeatherResponse } from '../../api/weather.types';
import './WeatherCard.scss';

interface WeatherCardProps {
  city: string;
  weatherData: WeatherResponse | null;
  isSaved: boolean;
  onSave: () => void;
}

function WeatherCard({ city, weatherData, isSaved, onSave }: WeatherCardProps) {
  if (!weatherData) return null;

  return (
    <section className="weather-card" aria-labelledby="weather-card-title">
      <header className="weather-card__header">
        <div>
          <p className="weather-card__eyebrow">Current weather</p>
          <h2 className="weather-card__title" id="weather-card-title">
            {city}
          </h2>
        </div>
        <button
          type="button"
          className="weather-card__save"
          aria-label={isSaved ? 'Location saved' : 'Save location'}
          aria-pressed={isSaved}
          disabled={isSaved}
          onClick={onSave}
          title={isSaved ? 'Location saved' : 'Save location'}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M6 3h12v18l-6-4-6 4V3Z" />
          </svg>
        </button>
      </header>
      <p className="weather-card__temperature">
        <span className="weather-card__value">{weatherData.current.temperature_2m}</span>
        <span className="weather-card__unit">{weatherData.current_units.temperature_2m}</span>
      </p>
      <dl className="weather-card__details">
        <div className="weather-card__detail">
          <dt>Rain</dt>
          <dd>
            {weatherData.current.rain} {weatherData.current_units.rain}
          </dd>
        </div>
        <div className="weather-card__detail">
          <dt>Humidity</dt>
          <dd>
            {weatherData.current.relative_humidity_2m}{' '}
            {weatherData.current_units.relative_humidity_2m}
          </dd>
        </div>
        <div className="weather-card__detail">
          <dt>Wind speed</dt>
          <dd>
            {weatherData.current.wind_speed_10m} {weatherData.current_units.wind_speed_10m}
          </dd>
        </div>
        <div className="weather-card__detail">
          <dt>Updated</dt>
          <dd>
            {new Date(weatherData.current.time).toLocaleString('en-EN', {
              day: 'numeric',
              month: 'long',
              hour: '2-digit',
              minute: '2-digit',
            })}
          </dd>
        </div>
      </dl>
    </section>
  );
}

export default WeatherCard;
