import { configureStore } from '@reduxjs/toolkit';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Provider } from 'react-redux';
import { describe, expect, it, vi } from 'vitest';
import { App } from '../App';
import { ThemeProvider } from '../context/ThemeContext';
import fallbackProducts from '../data/products.json';
import cartReducer from '../store/cartSlice';
import productsReducer from '../store/productsSlice';

function createTestStore() {
  return configureStore({
    reducer: {
      products: productsReducer,
      cart: cartReducer,
    },
    preloadedState: {
      products: {
        items: fallbackProducts,
        status: 'succeeded' as const,
        usedFallback: true,
      },
      cart: { items: {} },
    },
  });
}

describe('Mini-shop flow', () => {
  it('adds, adjusts quantity, removes, clears, navigates, and toggles theme', async () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('offline in unit test')));
    const user = userEvent.setup();
    const store = createTestStore();

    render(
      <Provider store={store}>
        <ThemeProvider>
          <App />
        </ThemeProvider>
      </Provider>,
    );

    const addButtons = await screen.findAllByRole('button', {
      name: /add to cart/iu,
    });
    await user.click(addButtons[0]);
    expect(screen.getByTestId('header-cart-count')).toHaveTextContent('Cart: 1');

    await user.click(screen.getByRole('button', { name: /increase quantity/iu }));
    expect(screen.getByTestId('cart-subtotal')).toHaveTextContent('Subtotal: $99.98');

    await user.click(screen.getByRole('button', { name: /decrease quantity/iu }));
    expect(screen.getByTestId('header-cart-count')).toHaveTextContent('Cart: 1');

    await user.click(screen.getByRole('button', { name: /architecture/iu }));
    expect(
      screen.getByRole('heading', { name: /context vs\. store rationale/iu }),
    ).toBeInTheDocument();
    expect(screen.getByTestId('header-cart-count')).toHaveTextContent('Cart: 1');

    await user.click(screen.getByRole('button', { name: /catalog/iu }));
    await user.click(screen.getByRole('button', { name: /theme:/iu }));
    expect(document.documentElement.dataset.theme).toBe('dark');

    await user.click(screen.getByRole('button', { name: /remove/iu }));
    expect(screen.getByText(/your cart is empty/iu)).toBeInTheDocument();
  });
});
