import { act, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Provider } from 'react-redux';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { clearCart, itemAdded, store, type CartItem } from '../../app/store';
import CartRout from './CartRout';

const item: CartItem = {
  id: 1,
  title: 'Canvas backpack',
  price: 42.5,
  description: 'A practical backpack',
  category: 'accessories',
  image: '/backpack.png',
  quantity: 2,
};

function renderCartRoute() {
  return render(
    <Provider store={store}>
      <MemoryRouter>
        <CartRout />
      </MemoryRouter>
    </Provider>,
  );
}

beforeEach(() => {
  store.dispatch(clearCart());
});

afterEach(() => {
  store.dispatch(clearCart());
});

describe('CartRout', () => {
  it('shows an empty-cart message and a link back to products', () => {
    renderCartRoute();

    expect(screen.getByText('Your cart is empty.')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Browse products' })).toHaveAttribute('href', '/');
    expect(screen.queryByRole('button', { name: 'Clear cart' })).not.toBeInTheDocument();
  });

  it('updates the displayed summary when a cart quantity changes', async () => {
    const user = userEvent.setup();
    act(() => {
      store.dispatch(itemAdded(item));
    });
    renderCartRoute();

    const summary = screen.getByRole('complementary', { name: 'Cart summary' });
    expect(within(summary).getByText('2')).toBeInTheDocument();
    expect(within(summary).getByText('$85.00')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Increase quantity of Canvas backpack' }));

    expect(within(summary).getByText('3')).toBeInTheDocument();
    expect(within(summary).getByText('$127.50')).toBeInTheDocument();
  });

  it('removes a cart item and clears the cart', async () => {
    const user = userEvent.setup();
    store.dispatch(itemAdded(item));
    renderCartRoute();

    await user.click(screen.getByRole('button', { name: 'Remove' }));
    expect(screen.getByText('Your cart is empty.')).toBeInTheDocument();

    act(() => {
      store.dispatch(itemAdded(item));
    });
    await user.click(screen.getByRole('button', { name: 'Clear cart' }));

    expect(screen.getByText('Your cart is empty.')).toBeInTheDocument();
  });
});
