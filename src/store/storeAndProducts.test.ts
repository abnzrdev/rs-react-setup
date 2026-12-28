import { configureStore } from '@reduxjs/toolkit';
import { afterEach, describe, expect, it, vi } from 'vitest';
import fallbackProducts from '../data/products.json';
import cartReducer from './cartSlice';
import productsReducer, { fetchProducts } from './productsSlice';

function makeStore() {
  return configureStore({
    reducer: { products: productsReducer, cart: cartReducer },
  });
}

describe('productsSlice', () => {
  afterEach(() => {
    vi.restoreAllMocks();
    window.localStorage.clear();
  });

  it('handles fulfilled fetchProducts with API data', async () => {
    const apiProducts = [
      {
        id: 10,
        title: 'API Item',
        price: 25,
        description: 'Desc',
        category: 'test',
        image: 'https://example.com/item.png',
      },
    ];
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: true,
        json: vi.fn().mockResolvedValue(apiProducts),
      }),
    );

    const store = makeStore();
    await store.dispatch(fetchProducts());
    expect(store.getState().products.items).toEqual(apiProducts);
    expect(store.getState().products.usedFallback).toBe(false);
  });

  it('falls back to products.json on non-ok response', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: false,
        json: vi.fn().mockResolvedValue([]),
      }),
    );

    const store = makeStore();
    await store.dispatch(fetchProducts());
    expect(store.getState().products.items).toEqual(fallbackProducts);
    expect(store.getState().products.usedFallback).toBe(true);
  });

  it('falls back to products.json when fetch rejects', async () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('network error')));

    const store = makeStore();
    await store.dispatch(fetchProducts());
    expect(store.getState().products.usedFallback).toBe(true);
  });
});
