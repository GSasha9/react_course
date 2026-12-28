import { getProducts } from './catalogApi';

const mockProduct = {
  id: 1,
  title: 'Dress',
  price: 25,
  description: 'Beautiful dress',
  category: 'Clothes',
  image: 'dress.jpg',
};

describe('product API', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('returns a geocoding result', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => [mockProduct],
      }),
    );

    await expect(getProducts()).resolves.toEqual([
      {
        id: 1,
        title: 'Dress',
        price: 25,
        description: 'Beautiful dress',
        category: 'Clothes',
        image: 'dress.jpg',
      },
    ]);
  });
});
