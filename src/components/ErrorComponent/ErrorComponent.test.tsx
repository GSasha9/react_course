import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import ErrorComponent from './ErrorComponent';

beforeAll(() => {
  HTMLDialogElement.prototype.showModal =
    HTMLDialogElement.prototype.showModal ??
    function showModal(this: HTMLDialogElement) {
      this.setAttribute('open', '');
    };
  HTMLDialogElement.prototype.close =
    HTMLDialogElement.prototype.close ??
    function close(this: HTMLDialogElement) {
      this.removeAttribute('open');
    };
});

describe('ErrorComponent', () => {
  it('shows an error and closes the dialog', async () => {
    const user = userEvent.setup();
    const { container } = render(<ErrorComponent errorMessage="City not found" />);

    expect(screen.getByText('City not found')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Close' }));

    expect(container.querySelector('dialog')).not.toHaveAttribute('open');
  });

  it('renders no visible dialog for an empty message', () => {
    const { container } = render(<ErrorComponent errorMessage="" />);
    expect(container.querySelector('dialog')).not.toHaveAttribute('open');
  });
});
