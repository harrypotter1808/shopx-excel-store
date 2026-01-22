import { useState } from "react";
import { useCart } from "../context/CartContext";
import CartDrawer from "./CartDrawer";

const Header = () => {
  const { totalItems } = useCart();
  const [open, setOpen] = useState(false);

  return (
    <>
      <header className="header">
        <div className="logo">ShopX</div>
        <nav className="nav">
          <a href="#products">Products</a>
          <a href="#about">About</a>
        </nav>
        <button className="cart-btn" onClick={() => setOpen(true)}>
          <span>Cart</span>
          <span className="badge">{totalItems}</span>
        </button>
      </header>
      <CartDrawer open={open} onClose={() => setOpen(false)} />
    </>
  );
};

export default Header;
