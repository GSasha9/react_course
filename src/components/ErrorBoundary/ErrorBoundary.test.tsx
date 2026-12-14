import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import ErrorBoundary from './ErrorBoundary';
import ErrorBoundaryTestTrigger from './ErrorBoundaryTestTrigger';

describe('ErrorBoundary', () => {
  it('shows fallback UI and recovers after reset', async () => {
    const user = userEvent.setup();
    vi.spyOn(console, 'error').mockImplementation(() => undefined);

    render(
      <ErrorBoundary>
        <ErrorBoundaryTestTrigger />
      </ErrorBoundary>,
    );

    await user.click(screen.getByRole('button', { name: 'Test Error Boundary' }));

    expect(screen.getByRole('alert')).toHaveTextContent('Something went wrong');
    await user.click(screen.getByRole('button', { name: 'Try again' }));

    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
  });
});
