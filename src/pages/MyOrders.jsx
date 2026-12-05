import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { api, money } from "../api.js";

export default function MyOrders() {
  const { state } = useLocation();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api("/orders/mine").then(setOrders).catch(() => {}).finally(() => setLoading(false));
  }, []);

  return (
    <div className="container section">
      <h2 className="title">My Orders</h2>
      {state?.placed && <div className="success">Thank you! Your order has been placed successfully.</div>}
      {loading && <p className="muted center">Loading...</p>}
      {!loading && orders.length === 0 && <p className="muted center">You have no orders yet.</p>}
      {orders.map((o) => (
        <div className="order-card" key={o._id}>
          <div className="order-head">
            <div><small className="muted">Order</small><b> #{o._id.slice(-6).toUpperCase()}</b></div>
            <span className={`status ${o.status.toLowerCase()}`}>{o.status}</span>
          </div>
          {o.items.map((i, idx) => (
            <div className="line" key={idx}><span>{i.name} ({i.size}, {i.color}) × {i.qty}</span><span>{money(i.price * i.qty)}</span></div>
          ))}
          <div className="line total"><span>Total</span><span>{money(o.totalPrice)}</span></div>
          <small className="muted">Placed on {new Date(o.createdAt).toLocaleDateString()} · Deliver to {o.shipping.city}</small>
        </div>
      ))}
    </div>
  );
}
