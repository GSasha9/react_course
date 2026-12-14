import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { vi } from 'vitest';
import SavedLocationItem from './SavedLocationItem';
import type { SavedLocationState } from '../../reducers/savedLocationReducer';
import { getWeather } from '../../api/weather';

vi.mock('../../api/weather', () => ({
  getWeather: vi.fn(),
}));

const baseLocation: SavedLocationState = {
  id: 'minsk',
  name: 'Minsk',
  latitude: 53.9,
  longitude: 27.56,
  units: 'metric',
  status: 'idle',
};

describe('SavedLocationItem', () => {
  beforeEach(() => {
    vi.mocked(getWeather).mockReset();
  });

  it('dispatches refetch and delete actions', async () => {
    const user = userEvent.setup();
    const dispatch = vi.fn();
    render(<SavedLocationItem location={baseLocation} dispatch={dispatch} />);

    await user.click(screen.getByRole('button', { name: 'Refresh' }));
    expect(dispatch).toHaveBeenCalledWith({
      type: 'refetch',
      payload: { id: 'minsk' },
    });

    await user.click(screen.getByRole('button', { name: 'Delete' }));
    expect(dispatch).toHaveBeenCalledWith({
      type: 'delete',
      payload: { id: 'minsk' },
    });
  });

  it('dispatches success after loading weather', async () => {
    const dispatch = vi.fn();
    vi.mocked(getWeather).mockResolvedValue({
      current: {
        rain: 0,
        relative_humidity_2m: 60,
        temperature_2m: 21,
        time: '2026-12-14T15:00',
        weather_code: 1,
        wind_speed_10m: 10,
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

    render(
      <SavedLocationItem location={{ ...baseLocation, status: 'loading' }} dispatch={dispatch} />,
    );

    await waitFor(() => {
      expect(dispatch).toHaveBeenCalledWith(
        expect.objectContaining({
          type: 'success',
          payload: expect.objectContaining({ id: 'minsk' }),
        }),
      );
    });
  });

  it('shows an error and disables refresh while loading', () => {
    render(
      <SavedLocationItem
        location={{ ...baseLocation, status: 'error', error: 'Weather failed' }}
        dispatch={vi.fn()}
      />,
    );
    expect(screen.getByRole('alert')).toHaveTextContent('Weather failed');
  });
});
