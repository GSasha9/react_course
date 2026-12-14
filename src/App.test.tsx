import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { vi } from 'vitest';
import { App } from './App';
import { getCityCoordinate, getWeather } from './api/weather';

vi.mock('./api/weather', () => ({
  getCityCoordinate: vi.fn(),
  getWeather: vi.fn(),
}));

describe('App', () => {
  beforeEach(() => {
    vi.mocked(getCityCoordinate).mockReset();
    vi.mocked(getWeather).mockReset();
  });

  it('renders the starting dashboard', () => {
    render(<App />);
    expect(screen.getByRole('heading', { name: /weather dashboard/iu })).toBeInTheDocument();
    expect(screen.getByText('No saved locations yet.')).toBeInTheDocument();
  });

  it('searches for a city and displays weather', async () => {
    const user = userEvent.setup();
    vi.mocked(getCityCoordinate).mockResolvedValue({
      id: 1,
      name: 'Minsk',
      latitude: 53.9,
      longitude: 27.56,
    });
    vi.mocked(getWeather).mockResolvedValue({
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
    });

    render(<App />);
    await user.type(screen.getByRole('textbox', { name: 'City' }), 'Minsk');
    await user.click(screen.getByRole('button', { name: 'Search' }));

    await waitFor(() => {
      expect(screen.getByRole('heading', { name: 'Minsk' })).toBeInTheDocument();
    });
    expect(screen.getByText('18')).toBeInTheDocument();
  });

  it('shows a human-readable search error', async () => {
    const user = userEvent.setup();
    vi.mocked(getCityCoordinate).mockRejectedValue(new Error('City not found'));

    HTMLDialogElement.prototype.showModal =
      HTMLDialogElement.prototype.showModal ??
      function showModal(this: HTMLDialogElement) {
        this.setAttribute('open', '');
      };
    HTMLDialogElement.prototype.close =
      HTMLDialogElement.prototype.close ??
      function close(this: HTMLDialogElement) {
        this.removeAttribute('open');
      };

    render(<App />);
    await user.type(screen.getByRole('textbox', { name: 'City' }), 'Unknown');
    await user.click(screen.getByRole('button', { name: 'Search' }));

    expect(await screen.findByText('City not found')).toBeInTheDocument();
  });

  it('the current result remains unchanged after changing units until Search is pressed', async () => {
    const user = userEvent.setup();
    vi.mocked(getCityCoordinate).mockResolvedValue({
      id: 1,
      name: 'Minsk',
      latitude: 53.9,
      longitude: 27.56,
    });
    vi.mocked(getWeather).mockResolvedValue({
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
    });

    render(<App />);
    await user.type(screen.getByRole('textbox', { name: 'City' }), 'Minsk');
    await user.click(screen.getByRole('button', { name: 'Search' }));
    expect(await screen.findByRole('button', { name: 'Save location' })).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Save location' }));
    expect(await screen.findByRole('button', { name: 'Location saved' })).toBeDisabled();

    await user.selectOptions(screen.getByRole('combobox', { name: 'Units' }), 'imperial');
    expect(screen.queryByRole('button', { name: 'Location saved' })).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Save location' })).not.toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Search' }));
    expect(await screen.findByRole('button', { name: 'Save location' })).toBeInTheDocument();
    expect(getWeather).toHaveBeenCalledTimes(2);
  });
});
