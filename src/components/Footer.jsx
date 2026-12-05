import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <h3 className="logo">Veloura <span>Modest</span></h3>
          <p>Elegant, modest and timeless abayas crafted with premium fabrics.</p>
        </div>
        <div>
          <h4>Quick Links</h4>
          <Link to="/shop">Shop All</Link>
          <Link to="/cart">Your Cart</Link>
          <Link to="/orders">Track Orders</Link>
        </div>
        <div>
          <h4>Customer Care</h4>
          <p>Free delivery on orders over Rs. 15,000</p>
          <p>Cash on Delivery available</p>
        </div>
      </div>
      <div className="copyright">© {new Date().getFullYear()} Veloura Modest. All rights reserved.</div>
    </footer>
  );
}
