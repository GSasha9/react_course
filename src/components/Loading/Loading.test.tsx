import { render, screen } from '@testing-library/react';
import Loading from './Loading';

describe('Loading', () => {
  it('shows the loading message', () => {
    render(<Loading />);
    expect(screen.getByText('Loading weather...')).toBeInTheDocument();
  });
});
