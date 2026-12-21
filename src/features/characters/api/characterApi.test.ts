import { character, response } from '../../../shared/constatnts/testMocks';
import { searchCharacters } from './characterApi';

describe('characterApi', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('returns characters result', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => response,
      }),
    );

    await expect(searchCharacters('1')).resolves.toEqual({
      info: {
        count: 400,
        pages: 10,
      },
      results: [character],
    });
  });
});
