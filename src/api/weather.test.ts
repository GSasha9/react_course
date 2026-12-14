import { getCityCoordinate, getWeather } from './weather';

describe('weather API', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('returns a geocoding result', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => ({
          results: [{ id: 1, name: 'Minsk', latitude: 53.9, longitude: 27.56 }],
        }),
      }),
    );

    await expect(getCityCoordinate('Minsk')).resolves.toEqual({
      id: 1,
      name: 'Minsk',
      latitude: 53.9,
      longitude: 27.56,
    });
  });

  it('throws when a city is not found', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: true, json: async () => ({}) }));
    await expect(getCityCoordinate('Unknown')).rejects.toThrow('City not found');
  });

  it('returns weather and supports request signals', async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ current: { temperature_2m: 20 } }),
    });
    vi.stubGlobal('fetch', fetchMock);

    await expect(getWeather(53.9, 27.56, 'metric', new AbortController().signal)).resolves.toEqual({
      current: { temperature_2m: 20 },
    });
    expect(fetchMock).toHaveBeenCalledWith(
      expect.any(URL),
      expect.objectContaining({ signal: expect.any(AbortSignal) }),
    );
  });

  it('throws for failed HTTP responses', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: false }));
    await expect(getWeather(53.9, 27.56, 'metric')).rejects.toThrow('Weather request failed');
  });
});
