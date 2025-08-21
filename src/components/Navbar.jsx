import { Link, useLocation } from "react-router-dom";
import { useState } from "react";
import "./Navbar.css";

export default function Navbar({ user, onLogin, onLogout }) {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);

  return (
    <nav className="nav">
      <div className="nav__inner">
        {/* Brand */}
        <div className="brand">
          <Link to="/cards" className="logo">PokeBook</Link>
        </div>

        {/* Links */}
        <div className="nav__links">
          {user && (
            <Link
              to="/portfolio"
              className={pathname === "/portfolio" ? "active" : ""}
            >
              Accedi al tuo Portfolio
            </Link>
          )}
        </div>

        {/* User / Login */}
        <div className="nav__user">
          {user ? (
            <div className="user-menu">
              <button
                className="user-btn"
                onClick={() => setOpen(!open)}
              >
                <img
                  src={user.photoURL || `https://ui-avatars.com/api/?name=${user.displayName}`}
                  alt="avatar"
                  className="avatar"
                />
                <span className="email">{user.displayName}</span>
              </button>

              {open && (
                <div className="dropdown">
                  <button onClick={onLogout}>Logout</button>
                </div>
              )}
            </div>
          ) : (
            <span>Il tuo raccoglitore digitale!</span>
          )}
        </div>
      </div>
    </nav>
  );
}
