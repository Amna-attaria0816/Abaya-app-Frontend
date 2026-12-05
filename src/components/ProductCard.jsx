import { useState } from "react";
import { Link } from "react-router-dom";
import { money } from "../api.js";

export function ProductImage({ product, className = "" }) {
  const [failed, setFailed] = useState(false);
  if (!product.image || failed) {
    return (
      <div className={`img-placeholder ${className}`}>
        <span>V</span>
        <small>{product.category}</small>
      </div>
    );
  }
  return <img className={className} src={product.image} alt={product.name} onError={() => setFailed(true)} />;
}

export default function ProductCard({ product }) {
  return (
    <Link to={`/product/${product._id}`} className="card">
      <div className="card-img">
        <ProductImage product={product} />
        {product.stock === 0 && <span className="badge">Sold Out</span>}
      </div>
      <div className="card-body">
        <small>{product.category}</small>
        <h3>{product.name}</h3>
        <p className="price">{money(product.price)}</p>
      </div>
    </Link>
  );
}
