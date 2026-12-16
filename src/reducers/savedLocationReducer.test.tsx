import savedLocationReducer from './savedLocationReducer';
import type { SavedLocationState } from './savedLocationReducer';

const location: SavedLocationState = {
  id: 'minsk',
  name: 'Minsk',
  latitude: 53.9,
  longitude: 27.56,
  units: 'metric',
  status: 'idle',
};

describe('savedLocationReducer', () => {
  it('saves an item once', () => {
    expect(savedLocationReducer([], { type: 'save', payload: location })).toEqual([location]);
    expect(savedLocationReducer([location], { type: 'save', payload: location })).toEqual([
      location,
    ]);
  });

  it('sets loading and clears an old error', () => {
    const state = [{ ...location, status: 'error' as const, error: 'Failed' }];
    expect(savedLocationReducer(state, { type: 'loading', payload: { id: 'minsk' } })[0]).toEqual({
      ...location,
      status: 'loading',
    });
  });

  it('handles refetch, success, error, and delete', () => {
    expect(
      savedLocationReducer([location], {
        type: 'refetch',
        payload: { id: 'minsk' },
      }),
    ).toEqual([{ ...location, status: 'loading' }]);

    expect(
      savedLocationReducer([location], {
        type: 'success',
        payload: {
          id: 'minsk',
          weather: { tempC: 20, code: 1, fetchedAt: 123 },
        },
      }),
    ).toEqual([
      {
        ...location,
        status: 'success',
        weather: { tempC: 20, code: 1, fetchedAt: 123 },
      },
    ]);

    expect(
      savedLocationReducer([location], {
        type: 'error',
        payload: { id: 'minsk', error: 'Request failed' },
      }),
    ).toEqual([{ ...location, status: 'error', error: 'Request failed' }]);

    expect(savedLocationReducer([location], { type: 'delete', payload: { id: 'minsk' } })).toEqual(
      [],
    );
  });
});
