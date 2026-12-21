import { fireEvent, render, screen } from '@testing-library/react';
import { vi } from 'vitest';
import type { SetURLSearchParams } from 'react-router';
import CharacterPagination from './CharacterPagination';

describe('CharacterPagination', () => {
  it('disables Prev on the first page and updates the next page', () => {
    const setSearchParams = vi.fn() as unknown as SetURLSearchParams;

    render(
      <CharacterPagination
        count={42}
        pages={2}
        currentPage={1}
        setSearchParams={setSearchParams}
      />,
    );

    expect(screen.getByRole('button', { name: 'Prev' })).toBeDisabled();
    fireEvent.click(screen.getByRole('button', { name: 'Next' }));

    expect(setSearchParams).toHaveBeenCalledOnce();
  });

  it('disables Next on the last page', () => {
    const setSearchParams = vi.fn() as unknown as SetURLSearchParams;

    render(
      <CharacterPagination
        count={42}
        pages={2}
        currentPage={2}
        setSearchParams={setSearchParams}
      />,
    );

    expect(screen.getByRole('button', { name: 'Next' })).toBeDisabled();
  });
});
