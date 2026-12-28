import { describe, expect, it } from 'vitest';
import cartReducer, { addItem, clearCart, removeItem, setQuantity } from './cartSlice';
import type { Product } from '../types/shop';

const sampleProduct: Product = {
  id: 1,
  title: 'Backpack',
  price: 50,
  description: 'Bag',
  category: 'bags',
  image: 'https://example.com/bag.png',
};

describe('cartSlice', () => {
  it('adds, updates quantity, removes, and clears items immutably', () => {
    let state = cartReducer(undefined, { type: 'unknown' });
    expect(state.items).toEqual({});

    state = cartReducer(state, addItem(sampleProduct));
    state = cartReducer(state, addItem(sampleProduct));
    expect(state.items['1']?.quantity).toBe(2);

    state = cartReducer(state, setQuantity({ productId: 1, quantity: 4 }));
    expect(state.items['1']?.quantity).toBe(4);

    state = cartReducer(state, setQuantity({ productId: 1, quantity: 0 }));
    expect(state.items['1']).toBeUndefined();

    state = cartReducer(state, setQuantity({ productId: 999, quantity: 2 }));
    expect(state.items['999']).toBeUndefined();

    state = cartReducer(state, addItem(sampleProduct));
    state = cartReducer(state, removeItem(1));
    expect(state.items).toEqual({});

    state = cartReducer(state, addItem(sampleProduct));
    state = cartReducer(state, clearCart());
    expect(state.items).toEqual({});
  });
});
