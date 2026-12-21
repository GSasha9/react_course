import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import ErrorComponent from './ErrorComponent';

function showModal(this: HTMLDialogElement) {
  this.setAttribute('open', '');
}

function closeDialog(this: HTMLDialogElement) {
  this.removeAttribute('open');
}

beforeAll(() => {
  HTMLDialogElement.prototype.showModal = HTMLDialogElement.prototype.showModal ?? showModal;
  HTMLDialogElement.prototype.close = HTMLDialogElement.prototype.close ?? closeDialog;
});

describe('ErrorComponent', () => {
  it('shows an error and closes the dialog', async () => {
    const user = userEvent.setup();
    const setErrorMessage = vi.fn();
    const { container } = render(
      <ErrorComponent errorMessage="City not found" setErrorMessage={setErrorMessage} />,
    );

    expect(screen.getByText('City not found')).toBeInTheDocument();
    expect(container.querySelector('dialog')).toHaveAttribute('open');
    await user.click(screen.getByRole('button', { name: 'Close' }));

    expect(setErrorMessage).toHaveBeenCalledWith('');
    expect(container.querySelector('dialog')).not.toHaveAttribute('open');
  });

  it('renders no visible dialog for an empty message', () => {
    const { container } = render(<ErrorComponent errorMessage="" setErrorMessage={vi.fn()} />);
    expect(container.querySelector('dialog')).not.toHaveAttribute('open');
  });
});
