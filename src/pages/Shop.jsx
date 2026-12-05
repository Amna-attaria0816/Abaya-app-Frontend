import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { api, CATEGORIES } from "../api.js";
import ProductCard from "../components/ProductCard.jsx";

export default function Shop() {
  const [params, setParams] = useSearchParams();
  const category = params.get("category") || "All";
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("new");
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => {
      const query = new URLSearchParams({ category, search, sort }).toString();
      api(`/products?${query}`)
        .then(setProducts)
        .catch(() => setProducts([]))
        .finally(() => setLoading(false));
    }, 250);
    return () => clearTimeout(timer);
  }, [category, search, sort]);

  return (
    <div className="container section">
      <h2 className="title">Our Collection</h2>
      <div className="chips">
        {["All", ...CATEGORIES].map((c) => (
          <button key={c} className={`chip ${category === c ? "active" : ""}`} onClick={() => setParams(c === "All" ? {} : { category: c })}>
            {c}
          </button>
        ))}
      </div>
      <div className="toolbar">
        <input placeholder="Search abayas..." value={search} onChange={(e) => setSearch(e.target.value)} />
        <select value={sort} onChange={(e) => setSort(e.target.value)}>
          <option value="new">Newest</option>
          <option value="low">Price: Low to High</option>
          <option value="high">Price: High to Low</option>
        </select>
      </div>
      {loading ? <p className="muted center">Loading...</p> : (
        <div className="grid">{products.map((p) => <ProductCard key={p._id} product={p} />)}</div>
      )}
      {!loading && products.length === 0 && <p className="muted center">No abayas found.</p>}
    </div>
  );
}
