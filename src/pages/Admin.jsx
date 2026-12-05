import { useEffect, useState } from "react";
import { api, CATEGORIES, money } from "../api.js";

const emptyForm = { name: "", price: "", category: CATEGORIES[0], image: "", description: "", sizes: "52,54,56,58", colors: "Black", stock: 10, featured: false };
const STATUSES = ["Pending", "Confirmed", "Shipped", "Delivered", "Cancelled"];

export default function Admin() {
  const [tab, setTab] = useState("products");
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editId, setEditId] = useState(null);
  const [message, setMessage] = useState("");

  const load = () => {
    api("/products").then(setProducts).catch(() => {});
    api("/orders").then(setOrders).catch(() => {});
  };

  useEffect(load, []);

  const change = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({ ...form, [name]: type === "checkbox" ? checked : value });
  };

  const split = (text) => text.split(",").map((s) => s.trim()).filter(Boolean);

  const save = async (e) => {
    e.preventDefault();
    const body = { ...form, price: Number(form.price), stock: Number(form.stock), sizes: split(form.sizes), colors: split(form.colors) };
    try {
      if (editId) await api(`/products/${editId}`, { method: "PUT", body });
      else await api("/products", { method: "POST", body });
      setMessage(editId ? "Product updated" : "Product added");
      setForm(emptyForm);
      setEditId(null);
      load();
    } catch (err) {
      setMessage(err.message);
    }
  };

  const edit = (p) => {
    setEditId(p._id);
    setForm({ ...p, sizes: p.sizes.join(","), colors: p.colors.join(",") });
    window.scrollTo(0, 0);
  };

  const remove = async (id) => {
    if (!window.confirm("Delete this product?")) return;
    await api(`/products/${id}`, { method: "DELETE" });
    load();
  };

  const setStatus = async (id, status) => {
    await api(`/orders/${id}/status`, { method: "PUT", body: { status } });
    load();
  };

  return (
    <div className="container section">
      <h2 className="title">Admin Dashboard</h2>
      <div className="stats">
        <div><b>{products.length}</b><span>Products</span></div>
        <div><b>{orders.length}</b><span>Orders</span></div>
        <div><b>{money(orders.filter((o) => o.status !== "Cancelled").reduce((s, o) => s + o.totalPrice, 0))}</b><span>Revenue</span></div>
      </div>
      <div className="chips">
        <button className={`chip ${tab === "products" ? "active" : ""}`} onClick={() => setTab("products")}>Products</button>
        <button className={`chip ${tab === "orders" ? "active" : ""}`} onClick={() => setTab("orders")}>Orders</button>
      </div>

      {tab === "products" && (
        <>
          <form className="form-card wide" onSubmit={save}>
            <h3>{editId ? "Edit Product" : "Add New Product"}</h3>
            <div className="two-col">
              <input name="name" placeholder="Name" value={form.name} onChange={change} required />
              <input name="price" type="number" placeholder="Price" value={form.price} onChange={change} required />
              <select name="category" value={form.category} onChange={change}>{CATEGORIES.map((c) => <option key={c}>{c}</option>)}</select>
              <input name="stock" type="number" placeholder="Stock" value={form.stock} onChange={change} />
              <input name="sizes" placeholder="Sizes (comma separated)" value={form.sizes} onChange={change} />
              <input name="colors" placeholder="Colors (comma separated)" value={form.colors} onChange={change} />
            </div>
            <input name="image" placeholder="Image URL (or /images/abaya1.jpg)" value={form.image} onChange={change} />
            <textarea name="description" placeholder="Description" rows="3" value={form.description} onChange={change} />
            <label className="check"><input type="checkbox" name="featured" checked={form.featured} onChange={change} /> Show on home page</label>
            {message && <p className="success">{message}</p>}
            <div className="hero-buttons">
              <button className="btn btn-gold">{editId ? "Update" : "Add Product"}</button>
              {editId && <button type="button" className="btn btn-outline" onClick={() => { setEditId(null); setForm(emptyForm); }}>Cancel</button>}
            </div>
          </form>

          <div className="table-wrap">
            <table>
              <thead><tr><th>Name</th><th>Category</th><th>Price</th><th>Stock</th><th></th></tr></thead>
              <tbody>
                {products.map((p) => (
                  <tr key={p._id}>
                    <td>{p.name}</td><td>{p.category}</td><td>{money(p.price)}</td><td>{p.stock}</td>
                    <td className="actions"><button className="link-btn" onClick={() => edit(p)}>Edit</button><button className="link-btn danger" onClick={() => remove(p._id)}>Delete</button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}

      {tab === "orders" && (
        <div className="table-wrap">
          <table>
            <thead><tr><th>Order</th><th>Customer</th><th>Items</th><th>Total</th><th>Status</th></tr></thead>
            <tbody>
              {orders.map((o) => (
                <tr key={o._id}>
                  <td>#{o._id.slice(-6).toUpperCase()}<br /><small className="muted">{new Date(o.createdAt).toLocaleDateString()}</small></td>
                  <td>{o.shipping.fullName}<br /><small className="muted">{o.shipping.phone} · {o.shipping.city}</small></td>
                  <td>{o.items.map((i) => `${i.name} × ${i.qty}`).join(", ")}</td>
                  <td>{money(o.totalPrice)}</td>
                  <td>
                    <select value={o.status} onChange={(e) => setStatus(o._id, e.target.value)}>
                      {STATUSES.map((s) => <option key={s}>{s}</option>)}
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
