import { render, screen } from '@testing-library/react';
import RootLayout from './app/layouts/RootLayout';
import { MemoryRouter } from 'react-router';

describe('App', () => {
  it('renders nav menu', () => {
    render(
      <MemoryRouter>
        <RootLayout />
      </MemoryRouter>,
    );

    const homeLink = screen.getByRole('link', { name: 'Home' });
    const aboutLink = screen.getByRole('link', { name: 'About' });

    expect(homeLink).toBeInTheDocument();
    expect(aboutLink).toBeInTheDocument();
  });
});
