import { useEffect, useState } from 'react';
import type { SavedLocationState } from '../../reducers/savedLocationReducer';

const STORAGE_KEY = 'saved-locations';

export function useLocalStorage() {
  const [savedList, setSavedList] = useState<SavedLocationState[]>(() => {
    try {
      const storedData = localStorage.getItem(STORAGE_KEY);

      return storedData ? JSON.parse(storedData) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(savedList));
  }, [savedList]);
  return {
    savedList,
    setSavedList,
  };
}
