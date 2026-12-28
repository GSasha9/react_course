import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Provider } from 'react-redux';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { clearCart, store } from '../../app/store';
import { getProducts, type Product } from '../../feature/catalog/api/catalogApi';
import CatalogRout from './CatalogRout';

vi.mock('../../feature/catalog/api/catalogApi', () => ({
  getProducts: vi.fn(),
}));

const products: Product[] = [
  {
    id: 1,
    title: 'Canvas backpack',
    price: 42.5,
    description: 'A practical backpack',
    category: 'accessories',
    image: '/backpack.png',
  },
];

beforeEach(() => {
  store.dispatch(clearCart());
  vi.mocked(getProducts).mockResolvedValue(products);
});

afterEach(() => {
  store.dispatch(clearCart());
  vi.mocked(getProducts).mockReset();
});

describe('CatalogRout', () => {
  it('renders fetched products and reflects Redux cart quantity changes', async () => {
    const user = userEvent.setup();

    render(
      <Provider store={store}>
        <CatalogRout />
      </Provider>,
    );

    await waitFor(() => {
      expect(screen.getByRole('heading', { name: 'Canvas backpack' })).toBeInTheDocument();
    });
    expect(getProducts).toHaveBeenCalledOnce();
    expect(screen.getByRole('button', { name: 'Add to cart' })).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Add to cart' }));

    expect(
      screen.getByRole('button', { name: 'Increase Canvas backpack quantity' }),
    ).toBeInTheDocument();
    expect(screen.getByLabelText('Quantity in cart: 1')).toBeInTheDocument();
  });
});
