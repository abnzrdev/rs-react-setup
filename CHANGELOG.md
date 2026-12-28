# CHANGELOG

## Session 1 — Setup & Baseline Verification

- Branched `state-management_abnzrdev` from `state-management`.
- Verified `oxlint`, `oxfmt`, `tsc --noEmit`, `vite build`, `vitest`, and `verify-harness.mjs` (removed leftover `.vercel/` folder).

## Session 2 — Redux Toolkit Store & Theme Context

- Chose **Redux Toolkit** over Zustand for strict conventions, DevTools, `createSelector` memoization, and Task 4 pairing with RTK Query.
- Placed **theme** in `ThemeContext` (infrequent cross-cutting UI state) and **products + cart** in Redux Toolkit with `localStorage` persistence and a `products.json` fallback.
