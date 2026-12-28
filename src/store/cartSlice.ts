import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { CartItem, Product } from '../types/shop';

export interface CartState {
  items: Record<string, CartItem>;
}

const initialState: CartState = {
  items: {},
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addItem: (state, action: PayloadAction<Product>) => {
      const key = String(action.payload.id);
      const existing = state.items[key];
      const nextQuantity = existing ? existing.quantity + 1 : 1;

      return {
        ...state,
        items: {
          ...state.items,
          [key]: {
            product: action.payload,
            quantity: nextQuantity,
          },
        },
      };
    },
    removeItem: (state, action: PayloadAction<number>) => {
      const key = String(action.payload);
      const { [key]: _removed, ...remaining } = state.items;
      return {
        ...state,
        items: remaining,
      };
    },
    setQuantity: (state, action: PayloadAction<{ productId: number; quantity: number }>) => {
      const key = String(action.payload.productId);
      const existing = state.items[key];
      if (!existing) {
        return state;
      }

      if (action.payload.quantity <= 0) {
        const { [key]: _removed, ...remaining } = state.items;
        return {
          ...state,
          items: remaining,
        };
      }

      return {
        ...state,
        items: {
          ...state.items,
          [key]: {
            ...existing,
            quantity: action.payload.quantity,
          },
        },
      };
    },
    clearCart: () => ({
      items: {},
    }),
  },
});

export const { addItem, removeItem, setQuantity, clearCart } = cartSlice.actions;
export default cartSlice.reducer;
