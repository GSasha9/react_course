import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import WeatherCard from './WeatherCard';
import type { WeatherResponse } from '../../api/weather.types';

const weather: WeatherResponse = {
  current: {
    rain: 0,
    relative_humidity_2m: 65,
    temperature_2m: 18,
    time: '2026-12-14T15:00',
    weather_code: 2,
    wind_speed_10m: 12,
  },
  current_units: {
    rain: 'mm',
    relative_humidity_2m: '%',
    temperature_2m: '°C',
    time: 'iso8601',
    weather_code: 'wmo code',
    wind_speed_10m: 'km/h',
  },
};

describe('WeatherCard', () => {
  it('renders null when weather data is unavailable', () => {
    const { container } = render(
      <WeatherCard city="Minsk" weatherData={null} isSaved={false} onSave={vi.fn()} />,
    );
    expect(container).toBeEmptyDOMElement();
  });

  it('shows weather details and saves unsaved location', async () => {
    const user = userEvent.setup();
    const onSave = vi.fn();
    render(<WeatherCard city="Minsk" weatherData={weather} isSaved={false} onSave={onSave} />);

    expect(screen.getByRole('heading', { name: 'Minsk' })).toBeInTheDocument();
    expect(screen.getByText('18')).toBeInTheDocument();
    expect(screen.getByText('65 %')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Save location' }));
    expect(onSave).toHaveBeenCalledOnce();
  });

  it('disables the save button for an already saved location', () => {
    render(<WeatherCard city="Minsk" weatherData={weather} isSaved onSave={vi.fn()} />);
    expect(screen.getByRole('button', { name: 'Location saved' })).toBeDisabled();
  });
});
