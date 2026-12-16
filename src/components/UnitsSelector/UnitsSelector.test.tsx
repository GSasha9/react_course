import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import UnitsSelector from './UnitsSelector';

describe('UnitsSelector', () => {
  it('changes selected units', async () => {
    const user = userEvent.setup();
    const setUnits = vi.fn();

    render(<UnitsSelector units="metric" setUnits={setUnits} />);
    await user.selectOptions(screen.getByRole('combobox', { name: 'Units' }), 'imperial');

    expect(setUnits).toHaveBeenCalledWith('imperial');
  });

  it('shows the current units', () => {
    render(<UnitsSelector units="imperial" setUnits={vi.fn()} />);
    expect(screen.getByRole('combobox', { name: 'Units' })).toHaveValue('imperial');
  });
});
