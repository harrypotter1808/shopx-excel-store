import { useCart } from "../context/CartContext";

type Props = {
  open: boolean;
  onClose: () => void;
};

const CartDrawer = ({ open, onClose }: Props) => {
  const { items, removeFromCart, updateQuantity, clearCart, totalPrice } =
    useCart();

  if (!open) return null;

  return (
    <div className="cart-overlay" onClick={onClose}>
      <aside className="cart" onClick={(e) => e.stopPropagation()}>
        <div className="cart-header">
          <h3>Your cart</h3>
          <button className="ghost" onClick={onClose} aria-label="Close cart">
            Ã—
          </button>
        </div>

        <div className="cart-items">
          {items.length === 0 ? (
            <p className="muted">Your cart is empty.</p>
          ) : (
            items.map((item) => (
              <div className="cart-item" key={item.id}>
                <img src={item.image} alt={item.name} loading="lazy" />
                <div className="cart-item-info">
                  <div className="cart-row">
                    <span className="name">{item.name}</span>
                    <button
                      className="ghost"
                      onClick={() => removeFromCart(item.id)}
                    >
                      Remove
                    </button>
                  </div>
                  <div className="cart-row">
                    <div className="quantity">
                      <button
                        className="ghost"
                        aria-label="Decrease quantity"
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      >
                        -
                      </button>
                      <span>{item.quantity}</span>
                      <button
                        className="ghost"
                        aria-label="Increase quantity"
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      >
                        +
                      </button>
                    </div>
                    <span className="price">
                      ${(item.price * item.quantity).toFixed(2)}
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="cart-footer">
          <div className="cart-row">
            <span>Subtotal</span>
            <strong>${totalPrice.toFixed(2)}</strong>
          </div>
          <button className="primary" disabled={items.length === 0}>
            Checkout (demo)
          </button>
          <button className="secondary" onClick={clearCart} disabled={!items.length}>
            Clear cart
          </button>
        </div>
      </aside>
    </div>
  );
};

export default CartDrawer;
