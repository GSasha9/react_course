import { fireEvent, render, screen } from '@testing-library/react';
import { vi } from 'vitest';
import CharacterSearchBar from './CharacterSearchBar';

describe('CharacterSearchBar', () => {
  it('updates the input and submits the search query', () => {
    const setSearchQuery = vi.fn();
    const handleSearch = vi.fn();

    const { rerender } = render(
      <CharacterSearchBar
        searchQuery=""
        setSearchQuery={setSearchQuery}
        handleSearch={handleSearch}
      />,
    );

    fireEvent.change(screen.getByRole('textbox', { name: 'Search characters' }), {
      target: { value: 'Rick' },
    });
    expect(setSearchQuery).toHaveBeenCalledWith('Rick');

    rerender(
      <CharacterSearchBar
        searchQuery="Rick"
        setSearchQuery={setSearchQuery}
        handleSearch={handleSearch}
      />,
    );
    fireEvent.click(screen.getByRole('button', { name: 'Search' }));

    expect(handleSearch).toHaveBeenCalledWith('Rick');
  });
});
