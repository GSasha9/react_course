import type { characterApiResponse } from '../types/character.types';

const BASE_URL = 'https://rickandmortyapi.com/api/character';

export async function searchCharacters(page: string, query?: string) {
  const url = new URL(BASE_URL);

  if (query) url.searchParams.set('name', query);

  url.searchParams.set('page', page ?? '1');

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error('Characters not found');
  }

  const data = (await response.json()) as characterApiResponse;

  if (!data) {
    throw new Error('Data not found');
  }

  return data;
}
