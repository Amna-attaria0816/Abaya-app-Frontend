import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import { useCart } from "../context/CartContext.jsx";

export default function Navbar() {
  const { user, logout } = useAuth();
  const { count } = useCart();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <header className="navbar">
      <div className="container nav-inner">
        <Link to="/" className="logo">Veloura <span>Modest</span></Link>
        <nav className="nav-links">
          <NavLink to="/" end>Home</NavLink>
          <NavLink to="/shop">Shop</NavLink>
          {user && <NavLink to="/orders">My Orders</NavLink>}
          {user && user.role === "admin" && <NavLink to="/admin">Admin</NavLink>}
        </nav>
        <div className="nav-actions">
          <Link to="/cart" className="cart-link">Cart <b>{count}</b></Link>
          {user ? (
            <button className="btn btn-outline small" onClick={handleLogout}>Logout</button>
          ) : (
            <Link to="/login" className="btn btn-gold small">Login</Link>
          )}
        </div>
      </div>
    </header>
  );
}
