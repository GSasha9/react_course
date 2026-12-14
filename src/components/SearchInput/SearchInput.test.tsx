import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import SearchInput from './SearchInput';

describe('SearchInput', () => {
  it('updates the city value through user input', async () => {
    const user = userEvent.setup();
    const setCity = vi.fn();

    const { rerender } = render(<SearchInput city="" setCity={setCity} />);
    await user.type(screen.getByRole('textbox', { name: 'City' }), 'Minsk');

    expect(setCity).toHaveBeenCalledWith('M');
    expect(setCity).toHaveBeenLastCalledWith('k');

    rerender(<SearchInput city="Minsk" setCity={setCity} />);
    expect(screen.getByRole('textbox', { name: 'City' })).toHaveValue('Minsk');
  });
});
