import { render, screen } from '@testing-library/react';
import { character } from '../../../../shared/constatnts/testMocks';
import CharacterList from './CharacterList';

describe('CharacterList', () => {
  it('renders an empty list when no characters are provided', () => {
    const { container } = render(<CharacterList data={[]} />);
    expect(container.querySelectorAll('li')).toHaveLength(0);
  });

  it('renders a card for each character', () => {
    render(<CharacterList data={[character]} />);
    expect(screen.getByRole('heading', { name: 'Rick Sanchez' })).toBeInTheDocument();
  });
});
