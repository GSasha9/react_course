import { render, screen } from '@testing-library/react';
import SavedLocations from './SavedLocations';
import type { SavedLocationState } from '../../reducers/savedLocationReducer';

describe('SavedLocations', () => {
  it('shows an empty state', () => {
    render(<SavedLocations locations={[]} dispatch={vi.fn()} />);
    expect(screen.getByText('No saved locations yet.')).toBeInTheDocument();
  });

  it('renders saved location items', () => {
    const location: SavedLocationState = {
      id: 'minsk',
      name: 'Minsk',
      latitude: 53.9,
      longitude: 27.56,
      units: 'metric',
      status: 'idle',
    };

    render(<SavedLocations locations={[location]} dispatch={vi.fn()} />);
    expect(screen.getByRole('heading', { name: 'Saved locations' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Minsk' })).toBeInTheDocument();
  });
});
