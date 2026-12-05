import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";
import { money, shippingFor } from "../api.js";
import { ProductImage } from "../components/ProductCard.jsx";

export default function Cart() {
  const { items, updateQty, removeItem, subtotal, keyOf } = useCart();
  const navigate = useNavigate();
  const shipping = shippingFor(subtotal);

  if (items.length === 0) {
    return (
      <div className="container section center">
        <h2 className="title">Your cart is empty</h2>
        <Link to="/shop" className="btn btn-gold">Continue Shopping</Link>
      </div>
    );
  }

  return (
    <div className="container section">
      <h2 className="title">Shopping Cart</h2>
      <div className="cart-layout">
        <div className="cart-list">
          {items.map((i) => (
            <div className="cart-row" key={keyOf(i)}>
              <div className="cart-thumb"><ProductImage product={i} /></div>
              <div className="cart-info">
                <h4>{i.name}</h4>
                <small className="muted">Size {i.size} · {i.color}</small>
                <p className="price">{money(i.price)}</p>
              </div>
              <div className="qty">
                <button onClick={() => updateQty(keyOf(i), i.qty - 1)}>-</button>
                <span>{i.qty}</span>
                <button onClick={() => updateQty(keyOf(i), i.qty + 1)}>+</button>
              </div>
              <button className="link-btn" onClick={() => removeItem(keyOf(i))}>Remove</button>
            </div>
          ))}
        </div>
        <div className="summary">
          <h3>Order Summary</h3>
          <div className="line"><span>Subtotal</span><span>{money(subtotal)}</span></div>
          <div className="line"><span>Shipping</span><span>{shipping === 0 ? "Free" : money(shipping)}</span></div>
          <div className="line total"><span>Total</span><span>{money(subtotal + shipping)}</span></div>
          <button className="btn btn-gold full" onClick={() => navigate("/checkout")}>Proceed to Checkout</button>
        </div>
      </div>
    </div>
  );
}
