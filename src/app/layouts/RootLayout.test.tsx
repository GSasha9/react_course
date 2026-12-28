import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import type { Dispatch, SetStateAction } from 'react';
import { Provider } from 'react-redux';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { clearCart, itemAdded, store } from '../store';
import { ThemeContext, type ThemeContextType } from '../../context/ThemeContext/ThemeContext';
import RootLayout from './RootLayout';

const item = {
  id: 1,
  title: 'Canvas backpack',
  price: 42.5,
  description: 'A practical backpack',
  category: 'accessories',
  image: '/backpack.png',
  quantity: 2,
};

beforeEach(() => {
  store.dispatch(clearCart());
});

afterEach(() => {
  store.dispatch(clearCart());
});

describe('RootLayout', () => {
  it('renders navigation and cart summary and requests the next theme', async () => {
    const user = userEvent.setup();
    const setTheme = vi.fn<Dispatch<SetStateAction<ThemeContextType>>>();
    store.dispatch(itemAdded(item));

    render(
      <Provider store={store}>
        <ThemeContext.Provider value={{ theme: 'light', setTheme }}>
          <MemoryRouter initialEntries={['/']}>
            <Routes>
              <Route path="/" element={<RootLayout />}>
                <Route index element={<p>Catalog route content</p>} />
                <Route path="cart" element={<p>Cart route content</p>} />
              </Route>
            </Routes>
          </MemoryRouter>
        </ThemeContext.Provider>
      </Provider>,
    );

    expect(screen.getByRole('heading', { name: 'Mini-shop' })).toBeInTheDocument();
    expect(screen.getByText('2 items')).toBeInTheDocument();
    expect(screen.getByText('$85.00')).toBeInTheDocument();
    expect(screen.getByText('Catalog route content')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Switch to dark theme' }));
    expect(setTheme).toHaveBeenCalledWith('dark');

    await user.click(screen.getByRole('link', { name: /^Cart/iu }));
    expect(screen.getByText('Cart route content')).toBeInTheDocument();
  });
});
