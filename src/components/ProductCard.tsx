import { memo } from 'react';
import { addItem } from '../store/cartSlice';
import { selectItemQtyById } from '../store/selectors';
import { useAppDispatch, useAppSelector, type RootState } from '../store';
import type { Product } from '../types/shop';

interface ProductCardProps {
  product: Product;
}

export const ProductCard = memo(function ProductCard({ product }: ProductCardProps) {
  const dispatch = useAppDispatch();
  const quantityInCart = useAppSelector((state: RootState) => selectItemQtyById(state, product.id));

  return (
    <article className="product-card">
      <img src={product.image} alt={product.title} loading="lazy" />
      <h3>{product.title}</h3>
      <p className="price">${product.price.toFixed(2)}</p>
      <button type="button" onClick={() => dispatch(addItem(product))}>
        Add to cart{quantityInCart > 0 ? ` (${quantityInCart})` : ''}
      </button>
    </article>
  );
});
