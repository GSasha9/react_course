import type { CartState } from '../app/store';

const STORAGE_KEY = 'user-cart';

export function getExistingCart(): CartState | null {
  try {
    const storedData = localStorage.getItem(STORAGE_KEY);

    const data: unknown = storedData && JSON.parse(storedData);

    return typeof data === 'object' && data !== null && 'items' in data
      ? (data as CartState)
      : null;
  } catch {
    return null;
  }
}
