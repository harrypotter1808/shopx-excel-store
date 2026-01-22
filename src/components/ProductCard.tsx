import type { Product } from "../data/products";
import { useCart } from "../context/CartContext";

const ProductCard = ({ product }: { product: Product }) => {
  const { addToCart } = useCart();

  return (
    <article className="product-card">
      <div className="image-wrap">
        <img src={product.image} alt={product.name} loading="lazy" />
      </div>
      <div className="product-body">
        <div>
          <p className="category">{product.category}</p>
          <h3>{product.name}</h3>
          <p className="description">{product.description}</p>
        </div>
        <div className="product-footer">
          <span className="price">${product.price.toFixed(2)}</span>
          <button onClick={() => addToCart(product)}>Add to cart</button>
        </div>
      </div>
    </article>
  );
};

export default ProductCard;
