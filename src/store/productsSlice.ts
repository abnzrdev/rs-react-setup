import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import fallbackProducts from '../data/products.json';
import type { Product } from '../types/shop';

export interface ProductsState {
  items: Product[];
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  usedFallback: boolean;
}

const initialState: ProductsState = {
  items: [],
  status: 'idle',
  usedFallback: false,
};

function isProductArray(data: unknown): data is Product[] {
  return (
    Array.isArray(data) &&
    data.every(
      (item) =>
        typeof item === 'object' &&
        item !== null &&
        typeof (item as Record<string, unknown>).id === 'number' &&
        typeof (item as Record<string, unknown>).title === 'string' &&
        typeof (item as Record<string, unknown>).price === 'number',
    )
  );
}

export const fetchProducts = createAsyncThunk<{ items: Product[]; usedFallback: boolean }, void>(
  'products/fetchProducts',
  async () => {
    try {
      const response = await fetch('https://fakestoreapi.com/products');
      if (!response.ok) {
        return { items: fallbackProducts, usedFallback: true };
      }
      const data: unknown = await response.json();
      if (!isProductArray(data)) {
        return { items: fallbackProducts, usedFallback: true };
      }
      return { items: data, usedFallback: false };
    } catch {
      return { items: fallbackProducts, usedFallback: true };
    }
  },
);

const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => ({
        ...state,
        status: 'loading',
      }))
      .addCase(fetchProducts.fulfilled, (_state, action) => ({
        items: action.payload.items,
        status: 'succeeded',
        usedFallback: action.payload.usedFallback,
      }))
      .addCase(fetchProducts.rejected, () => ({
        items: fallbackProducts,
        status: 'succeeded',
        usedFallback: true,
      }));
  },
});

export default productsSlice.reducer;
