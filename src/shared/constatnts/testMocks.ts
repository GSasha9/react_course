import type {
  Character,
  characterApiResponse,
} from '../../features/characters/types/character.types';

export const character: Character = {
  id: 1,
  name: 'Rick Sanchez',
  status: 'Alive',
  species: 'Human',
  type: '',
  gender: 'Male',
  origin: { name: 'Earth', url: '' },
  location: { name: 'Citadel', url: '' },
  image: 'https://example.com/rick.png',
  episode: ['episode-1', 'episode-2'],
  url: '',
  created: '2017-11-04T18:48:46.250Z',
};

export const response: characterApiResponse = {
  info: {
    count: 400,
    pages: 10,
  },
  results: [character],
};
