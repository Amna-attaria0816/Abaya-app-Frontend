import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { api, money } from "../api.js";
import { useCart } from "../context/CartContext.jsx";
import { ProductImage } from "../components/ProductCard.jsx";

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addItem } = useCart();
  const [product, setProduct] = useState(null);
  const [size, setSize] = useState("");
  const [color, setColor] = useState("");
  const [qty, setQty] = useState(1);
  const [error, setError] = useState("");

  useEffect(() => {
    api(`/products/${id}`)
      .then((p) => {
        setProduct(p);
        setSize(p.sizes[0] || "");
        setColor(p.colors[0] || "");
      })
      .catch((e) => setError(e.message));
  }, [id]);

  if (error) return <p className="container section center">{error}</p>;
  if (!product) return <p className="container section center muted">Loading...</p>;

  const add = (goToCart) => {
    addItem({ product: product._id, name: product.name, image: product.image, category: product.category, price: product.price, size, color, qty });
    if (goToCart) navigate("/cart");
  };

  return (
    <div className="container section detail">
      <div className="detail-img"><ProductImage product={product} /></div>
      <div className="detail-info">
        <small className="muted">{product.category}</small>
        <h1>{product.name}</h1>
        <p className="price big">{money(product.price)}</p>
        <p className="desc">{product.description}</p>

        <h4>Size</h4>
        <div className="chips">
          {product.sizes.map((s) => <button key={s} className={`chip ${size === s ? "active" : ""}`} onClick={() => setSize(s)}>{s}</button>)}
        </div>

        <h4>Color</h4>
        <div className="chips">
          {product.colors.map((c) => <button key={c} className={`chip ${color === c ? "active" : ""}`} onClick={() => setColor(c)}>{c}</button>)}
        </div>

        <h4>Quantity</h4>
        <div className="qty">
          <button onClick={() => setQty(Math.max(1, qty - 1))}>-</button>
          <span>{qty}</span>
          <button onClick={() => setQty(Math.min(product.stock || 1, qty + 1))}>+</button>
        </div>

        <p className={product.stock > 0 ? "stock ok" : "stock out"}>{product.stock > 0 ? `${product.stock} in stock` : "Out of stock"}</p>

        <div className="hero-buttons">
          <button className="btn btn-outline" disabled={product.stock === 0} onClick={() => add(false)}>Add to Cart</button>
          <button className="btn btn-gold" disabled={product.stock === 0} onClick={() => add(true)}>Buy Now</button>
        </div>
      </div>
    </div>
  );
}
