import { createSelector } from '@reduxjs/toolkit';
import type { RootState } from './index';

const selectCartItemsMap = (state: RootState) => state.cart.items;

export const selectCartItems = createSelector([selectCartItemsMap], (itemsMap) =>
  Object.values(itemsMap),
);

export const selectItemCount = createSelector([selectCartItems], (items) =>
  items.reduce((sum, item) => sum + item.quantity, 0),
);

export const selectSubtotal = createSelector([selectCartItems], (items) =>
  items.reduce((sum, item) => sum + item.product.price * item.quantity, 0),
);

export const selectItemQtyById = (state: RootState, productId: number): number =>
  state.cart.items[String(productId)]?.quantity ?? 0;
