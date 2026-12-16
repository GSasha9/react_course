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

  const { current, current_units } = weatherData;
  const updated = new Date(current.time).toLocaleString('en-EN', {
    day: 'numeric',
    month: 'long',
    hour: '2-digit',
    minute: '2-digit',
  });

  const details = [
    ['Rain', current.rain, current_units.rain],
    ['Humidity', current.relative_humidity_2m, current_units.relative_humidity_2m],
    ['Wind speed', current.wind_speed_10m, current_units.wind_speed_10m],
    ['Updated', updated, ''],
  ];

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
        <span className="weather-card__value">{current.temperature_2m}</span>
        <span className="weather-card__unit">{current_units.temperature_2m}</span>
      </p>
      <dl className="weather-card__details">
        {details.map(([label, value, unit]) => (
          <div className="weather-card__detail" key={label}>
            <dt>{label}</dt>
            <dd>
              {value} {unit}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

export default WeatherCard;
