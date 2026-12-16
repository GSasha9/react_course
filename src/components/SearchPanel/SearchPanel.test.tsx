import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import SearchPanel from './SearchPanel';

describe('SearchPanel', () => {
  it('passes city and unit changes to callbacks', async () => {
    const user = userEvent.setup();
    const setCity = vi.fn();
    const setUnit = vi.fn();
    const onSearch = vi.fn();

    render(
      <SearchPanel
        city="Minsk"
        setCity={setCity}
        unit="metric"
        setUnit={setUnit}
        onSearch={onSearch}
      />,
    );

    await user.clear(screen.getByRole('textbox', { name: 'City' }));
    await user.type(screen.getByRole('textbox', { name: 'City' }), 'London');
    await user.selectOptions(screen.getByRole('combobox', { name: 'Units' }), 'imperial');

    expect(setCity).toHaveBeenCalledWith('Minskn');
    expect(setUnit).toHaveBeenCalledWith('imperial');
  });

  it('searches with the submitted city', async () => {
    const user = userEvent.setup();
    const onSearch = vi.fn();

    render(
      <SearchPanel
        city="Minsk"
        setCity={vi.fn()}
        unit="metric"
        setUnit={vi.fn()}
        onSearch={onSearch}
      />,
    );
    await user.click(screen.getByRole('button', { name: 'Search' }));

    expect(onSearch).toHaveBeenCalledWith('Minsk');
  });
});
