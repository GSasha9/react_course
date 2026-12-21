import { render, screen } from '@testing-library/react';
import { character } from '../../../../shared/constatnts/testMocks';
import CharacterCard from './CharacterCard';

describe('CharacterCard', () => {
  it('renders character details and image', () => {
    render(<CharacterCard {...character} />);

    expect(screen.getByRole('heading', { name: 'Rick Sanchez' })).toBeInTheDocument();
    expect(screen.getByRole('img', { name: 'Rick Sanchez' })).toBeInTheDocument();
    expect(screen.getByText('Alive')).toBeInTheDocument();
    expect(screen.getByText('Human')).toBeInTheDocument();
    expect(screen.getByText('Male')).toBeInTheDocument();
    expect(screen.getByText('Earth')).toBeInTheDocument();
    expect(screen.getByText('Citadel')).toBeInTheDocument();
  });
});
