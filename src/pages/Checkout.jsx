import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { api, money, shippingFor } from "../api.js";
import { useCart } from "../context/CartContext.jsx";
import { useAuth } from "../context/AuthContext.jsx";

export default function Checkout() {
  const { items, subtotal, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ fullName: user?.name || "", phone: user?.phone || "", address: "", city: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const shipping = shippingFor(subtotal);

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await api("/orders", {
        method: "POST",
        body: { items: items.map(({ product, qty, size, color }) => ({ product, qty, size, color })), shipping: form },
      });
      clearCart();
      navigate("/orders", { state: { placed: true } });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (items.length === 0) return <p className="container section center">Your cart is empty.</p>;

  return (
    <div className="container section">
      <h2 className="title">Checkout</h2>
      <div className="cart-layout">
        <form className="form-card" onSubmit={submit}>
          <h3>Shipping Details</h3>
          <input name="fullName" placeholder="Full name" value={form.fullName} onChange={change} required />
          <input name="phone" placeholder="Phone number" value={form.phone} onChange={change} required />
          <input name="city" placeholder="City" value={form.city} onChange={change} required />
          <textarea name="address" placeholder="Complete address" rows="3" value={form.address} onChange={change} required />
          <div className="pay-box">Payment Method: <b>Cash on Delivery</b></div>
          {error && <p className="error">{error}</p>}
          <button className="btn btn-gold full" disabled={loading}>{loading ? "Placing order..." : "Place Order"}</button>
        </form>
        <div className="summary">
          <h3>Your Order</h3>
          {items.map((i) => (
            <div className="line" key={`${i.product}-${i.size}-${i.color}`}>
              <span>{i.name} × {i.qty}</span><span>{money(i.price * i.qty)}</span>
            </div>
          ))}
          <div className="line"><span>Shipping</span><span>{shipping === 0 ? "Free" : money(shipping)}</span></div>
          <div className="line total"><span>Total</span><span>{money(subtotal + shipping)}</span></div>
        </div>
      </div>
    </div>
  );
}
