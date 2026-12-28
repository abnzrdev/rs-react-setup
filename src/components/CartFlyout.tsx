import { clearCart, removeItem, setQuantity } from '../store/cartSlice';
import { selectCartItems, selectItemCount, selectSubtotal } from '../store/selectors';
import { useAppDispatch, useAppSelector } from '../store';
import type { CartItem } from '../types/shop';

function CartRow({ item }: { item: CartItem }) {
  const dispatch = useAppDispatch();
  const { product, quantity } = item;

  return (
    <li className="cart-row">
      <div>
        <strong>{product.title}</strong>
        <div>${(product.price * quantity).toFixed(2)}</div>
      </div>
      <div className="qty-controls">
        <button
          type="button"
          aria-label={`Decrease quantity of ${product.title}`}
          onClick={() => dispatch(setQuantity({ productId: product.id, quantity: quantity - 1 }))}
        >
          -
        </button>
        <span data-testid={`qty-${product.id}`}>{quantity}</span>
        <button
          type="button"
          aria-label={`Increase quantity of ${product.title}`}
          onClick={() => dispatch(setQuantity({ productId: product.id, quantity: quantity + 1 }))}
        >
          +
        </button>
        <button type="button" onClick={() => dispatch(removeItem(product.id))}>
          Remove
        </button>
      </div>
    </li>
  );
}

export function CartFlyout() {
  const dispatch = useAppDispatch();
  const items = useAppSelector(selectCartItems);
  const itemCount = useAppSelector(selectItemCount);
  const subtotal = useAppSelector(selectSubtotal);

  return (
    <aside className="cart-flyout" aria-label="Cart summary">
      <h2>Cart ({itemCount})</h2>
      {items.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <>
          <ul className="cart-list">
            {items.map((item) => (
              <CartRow key={item.product.id} item={item} />
            ))}
          </ul>
          <div className="cart-footer">
            <strong data-testid="cart-subtotal">Subtotal: ${subtotal.toFixed(2)}</strong>
            <button type="button" onClick={() => dispatch(clearCart())}>
              Clear
            </button>
          </div>
        </>
      )}
    </aside>
  );
}
