// src/App.jsx
import { Routes, Route, Navigate } from "react-router-dom";
import useAuth from "./hooks/useAuth";
import Navbar from "./components/Navbar";
import CardsPage from "./pages/CardsPage";
import PortfolioPage from "./pages/PortfolioPage";
import { loginWithGoogle, logout } from "./firebase";
import { useEffect, useState } from "react";

export default function App() {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div
        style={{
          height: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#121212",
          color: "#fff",
          fontSize: "1.2rem",
        }}
      >
        Caricamento in corso...
      </div>
    );
  }

  return (
    <>
      <Navbar user={user} onLogin={loginWithGoogle} onLogout={logout} />
      <Routes>
        <Route path="/" element={<Navigate to="/cards" replace />} />
        <Route
          path="/cards"
          element={user ? <CardsPage user={user} /> : <Guest onLogin={loginWithGoogle} />}
        />
        <Route
          path="/portfolio"
          element={user ? <PortfolioPage user={user} /> : <Guest onLogin={loginWithGoogle} />}
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <Toast />
    </>
  );
}

function Guest({ onLogin }) {
  return (
    <div className="container" style={{ padding: "40px 0" }}>
      <h1 className="logo">PokeBook</h1>
      <p style={{ color: "var(--muted)" }}>
        Accedi con Google per visualizzare e gestire le tue carte Pokémon.
      </p>
      <AuthPanel onLogin={onLogin} />
    </div>
  );
}

function AuthPanel({ onLogin }) {
  return (
    <div style={{ display: "flex", gap: 12, marginTop: 14 }}>
      <button className="btn primary" onClick={onLogin}>
        Accedi con Google
      </button>
    </div>
  );
}

function Toast() {
  const [msg, setMsg] = useState(null);

  useEffect(() => {
    const on = (e) => {
      setMsg(e.detail.text);
      setTimeout(() => setMsg(null), 2200);
    };
    window.addEventListener("toast", on);
    return () => window.removeEventListener("toast", on);
  }, []);

  if (!msg) return null;
  return <div className="toast">{msg}</div>;
}
