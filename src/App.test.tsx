import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Provider } from 'react-redux';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { App } from './App';
import { clearCart, store } from './app/store';

vi.mock('./feature/catalog/api/catalogApi', () => ({
  getProducts: vi.fn().mockResolvedValue([]),
}));

beforeEach(() => {
  store.dispatch(clearCart());
});

afterEach(() => {
  store.dispatch(clearCart());
});

describe('App', () => {
  it('applies the selected theme to the document root', async () => {
    const user = userEvent.setup();

    render(
      <Provider store={store}>
        <App />
      </Provider>,
    );

    expect(screen.getByRole('heading', { name: /mini-shop/iu })).toBeInTheDocument();
    await waitFor(() => {
      expect(document.documentElement).toHaveAttribute('data-theme', 'light');
    });

    await user.click(screen.getByRole('button', { name: 'Switch to dark theme' }));
    await waitFor(() => {
      expect(document.documentElement).toHaveAttribute('data-theme', 'dark');
    });

    await user.click(screen.getByRole('button', { name: 'Switch to light theme' }));
    await waitFor(() => {
      expect(document.documentElement).toHaveAttribute('data-theme', 'light');
    });
  });
});
