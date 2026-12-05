import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api, CATEGORIES } from "../api.js";
import ProductCard from "../components/ProductCard.jsx";

export default function Home() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    api("/products?featured=true").then(setProducts).catch(() => {});
  }, []);

  return (
    <>
      <section className="hero">
        <div className="container hero-inner">
          <p className="eyebrow">New Collection</p>
          <h1>Grace in Every <em>Detail</em></h1>
          <p className="hero-text">Discover luxury abayas designed for modesty, comfort and timeless elegance.</p>
          <div className="hero-buttons">
            <Link to="/shop" className="btn btn-gold">Shop Now</Link>
            <Link to="/shop?category=Embroidered" className="btn btn-light">Embroidered Edit</Link>
          </div>
        </div>
      </section>

      <section className="container section">
        <h2 className="title">Shop by Style</h2>
        <div className="category-grid">
          {CATEGORIES.map((c) => (
            <Link key={c} to={`/shop?category=${encodeURIComponent(c)}`} className="category-tile">
              <span>{c}</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="container section">
        <h2 className="title">Featured Abayas</h2>
        <div className="grid">
          {products.map((p) => <ProductCard key={p._id} product={p} />)}
        </div>
        {products.length === 0 && <p className="muted center">No featured products yet.</p>}
      </section>

      <section className="features">
        <div className="container features-grid">
          <div><h4>Premium Fabric</h4><p>Soft, breathable and long lasting.</p></div>
          <div><h4>Free Delivery</h4><p>On all orders above Rs. 15,000.</p></div>
          <div><h4>Cash on Delivery</h4><p>Pay when your order arrives.</p></div>
          <div><h4>Easy Support</h4><p>We are here to help you.</p></div>
        </div>
      </section>
    </>
  );
}
