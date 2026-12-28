import { useEffect } from 'react';
import { fetchProducts } from '../store/productsSlice';
import { useAppDispatch, useAppSelector } from '../store';
import { ProductCard } from './ProductCard';

export function ProductList() {
  const dispatch = useAppDispatch();
  const { items, status, usedFallback } = useAppSelector((state) => state.products);

  useEffect(() => {
    if (status === 'idle') {
      void dispatch(fetchProducts());
    }
  }, [dispatch, status]);

  if (status === 'loading' && items.length === 0) {
    return <p>Loading products...</p>;
  }

  return (
    <section aria-label="Products">
      {usedFallback && <p className="notice">Showing local fallback catalog (products.json).</p>}
      <div className="product-grid">
        {items.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
