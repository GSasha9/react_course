import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Provider } from 'react-redux';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { clearCart, itemAdded, store, type CartItem } from '../../../../app/store';
import CatalogCard from './CatalogCard';

const item: CartItem = {
  id: 1,
  title: 'Canvas backpack',
  price: 42.5,
  description: 'A practical backpack',
  category: 'accessories',
  image: '/backpack.png',
  quantity: 1,
};

beforeEach(() => {
  store.dispatch(clearCart());
});

afterEach(() => {
  store.dispatch(clearCart());
});

describe('CatalogCard', () => {
  it('increments quantity and removes the item when decreasing from one', async () => {
    const user = userEvent.setup();
    store.dispatch(itemAdded(item));

    const { rerender } = render(
      <Provider store={store}>
        <CatalogCard item={item} />
      </Provider>,
    );

    await user.click(screen.getByRole('button', { name: 'Increase Canvas backpack quantity' }));
    expect(store.getState().cart.items[0]?.quantity).toBe(2);
    expect(store.getState().cart.totalItemsCount).toBe(2);

    rerender(
      <Provider store={store}>
        <CatalogCard item={{ ...item, quantity: 2 }} />
      </Provider>,
    );
    await user.click(screen.getByRole('button', { name: 'Decrease Canvas backpack quantity' }));
    expect(store.getState().cart.items[0]?.quantity).toBe(1);

    rerender(
      <Provider store={store}>
        <CatalogCard item={item} />
      </Provider>,
    );
    await user.click(screen.getByRole('button', { name: 'Decrease Canvas backpack quantity' }));

    expect(store.getState().cart.items).toEqual([]);
    expect(store.getState().cart.totalItemsCount).toBe(0);
    expect(store.getState().cart.totalPrice).toBe(0);
  });
});
