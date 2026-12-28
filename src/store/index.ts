import { configureStore } from '@reduxjs/toolkit';
import { useDispatch, useSelector, type TypedUseSelectorHook } from 'react-redux';
import cartReducer, { type CartState } from './cartSlice';
import productsReducer from './productsSlice';
import type { CartItem } from '../types/shop';

const CART_STORAGE_KEY = 'mini-shop-cart';

function isValidCartItem(value: unknown): value is CartItem {
  if (typeof value !== 'object' || value === null) return false;
  const record = value as Record<string, unknown>;
  const product = record.product as Record<string, unknown> | undefined;
  return (
    typeof record.quantity === 'number' &&
    record.quantity > 0 &&
    typeof product === 'object' &&
    product !== null &&
    typeof product.id === 'number' &&
    typeof product.title === 'string' &&
    typeof product.price === 'number'
  );
}

function loadCartFromStorage(): CartState {
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return { items: {} };
    const parsed: unknown = JSON.parse(raw);
    if (typeof parsed !== 'object' || parsed === null) return { items: {} };

    const itemsRecord = (parsed as Record<string, unknown>).items;
    if (typeof itemsRecord !== 'object' || itemsRecord === null) {
      return { items: {} };
    }

    const safeItems: Record<string, CartItem> = {};
    for (const [key, entry] of Object.entries(itemsRecord as Record<string, unknown>)) {
      if (isValidCartItem(entry)) {
        safeItems[key] = entry;
      }
    }
    return { items: safeItems };
  } catch {
    return { items: {} };
  }
}

export const store = configureStore({
  reducer: {
    products: productsReducer,
    cart: cartReducer,
  },
  preloadedState: {
    cart: loadCartFromStorage(),
  },
});

store.subscribe(() => {
  try {
    const { cart } = store.getState();
    window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
  } catch {
    // Ignore storage quota / private-mode errors
  }
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export const useAppDispatch: () => AppDispatch = useDispatch;
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
