import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { Page404 } from './Page404';

describe('Page404', () => {
  it('renders the not-found message and a link back to the catalog', () => {
    render(
      <MemoryRouter>
        <Page404 />
      </MemoryRouter>,
    );

    expect(screen.getByRole('heading', { name: 'Page not found' })).toBeInTheDocument();
    expect(
      screen.getByText('The page you requested does not exist or may have been moved.'),
    ).toBeInTheDocument();

    const homeLink = screen.getByRole('link', { name: 'Back to characters' });
    expect(homeLink).toHaveAttribute('href', '/');
  });
});
