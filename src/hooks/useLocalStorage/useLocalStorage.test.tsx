import { renderHook } from '@testing-library/react';
import { describe, beforeEach } from 'vitest';
import { useLocalStorage } from './useLocalStorage';
import { act } from 'react';
import type { SavedLocationState } from '../../reducers/savedLocationReducer';

describe('useLocalStorage', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('should return empty array if localStorage is clear', () => {
    const { result } = renderHook(() => useLocalStorage());
    expect(result.current.savedList).toEqual([]);
  });

  it('should return saved locations from localStotage', () => {
    const locations = [{ city: 'Minsk', unit: 'metric' }];

    localStorage.setItem('saved-locations', JSON.stringify(locations));

    const { result } = renderHook(() => useLocalStorage());

    expect(result.current.savedList).toEqual(locations);
  });

  it('should save new location to the localStoarge', () => {
    const { result } = renderHook(() => useLocalStorage());
    const locations: SavedLocationState = {
      id: '1',
      name: 'Minsk',
      units: 'metric',
      latitude: 1,
      longitude: 2,
      status: 'success',
    };

    act(() => {
      result.current.setSavedList([locations]);
    });

    expect(result.current.savedList).toEqual([locations]);

    expect(localStorage.getItem('saved-locations')).toBe(JSON.stringify([locations]));
  });
});
