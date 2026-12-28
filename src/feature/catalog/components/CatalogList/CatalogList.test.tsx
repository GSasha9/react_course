import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Provider } from 'react-redux';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { clearCart, store, type CartItem } from '../../../../app/store';
import CatalogList from './CatalogList';

const items: CartItem[] = [
  {
    id: 1,
    title: 'Canvas backpack',
    price: 42.5,
    description: 'A practical backpack',
    category: 'accessories',
    image: '/backpack.png',
    quantity: 0,
  },
  {
    id: 2,
    title: 'Travel mug',
    price: 18,
    description: 'A reusable mug',
    category: 'accessories',
    image: '/mug.png',
    quantity: 0,
  },
];

beforeEach(() => {
  store.dispatch(clearCart());
});

afterEach(() => {
  store.dispatch(clearCart());
});

describe('CatalogList', () => {
  it('renders product cards and adds the selected product to the Redux cart', async () => {
    const user = userEvent.setup();

    render(
      <Provider store={store}>
        <CatalogList items={items} />
      </Provider>,
    );

    expect(screen.getAllByRole('listitem')).toHaveLength(2);
    expect(screen.getByRole('heading', { name: 'Canvas backpack' })).toBeInTheDocument();
    expect(screen.getByText('$18.00')).toBeInTheDocument();

    const backpackCard = screen.getByRole('heading', { name: 'Canvas backpack' }).closest('li');

    if (!backpackCard) {
      throw new Error('Canvas backpack heading is not inside a list item');
    }

    await user.click(within(backpackCard).getByRole('button', { name: 'Add to cart' }));

    expect(store.getState().cart.items).toEqual([{ ...items[0], quantity: 1 }]);
    expect(store.getState().cart.totalItemsCount).toBe(1);
    expect(store.getState().cart.totalPrice).toBe(42.5);
  });
});
