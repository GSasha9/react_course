import { render, screen } from '@testing-library/react';
import AboutRoute from './AboutRoute';

describe('AboutRoute', () => {
  it('renders author information and an external course link', () => {
    render(<AboutRoute />);

    expect(
      screen.getByRole('heading', { name: 'Hello, my name is Sasha Hurbanava' }),
    ).toBeInTheDocument();

    const courseLink = screen.getByRole('link', { name: 'Explore the React course' });
    expect(courseLink).toHaveAttribute('href', 'https://rs.school/courses/reactjs/');
  });
});
