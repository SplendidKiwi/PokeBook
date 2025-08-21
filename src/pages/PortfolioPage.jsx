import { useEffect, useMemo, useState } from "react";
import { subscribePortfolio, deleteFromPortfolio } from "../services/firestore";
import Loader from "../components/Loader";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
import "./PortfolioPage.css";

export default function PortfolioPage({ user }) {
  const [rows, setRows] = useState(null);

  useEffect(() => {
    const unsub = subscribePortfolio(user.uid, setRows);
    return () => unsub();
  }, [user.uid]);

  // Calcola prezzo attuale, valore e PnL
  const merged = useMemo(() => {
    if (!rows) return null;

    const getCurrentPrice = (r) => {
      if (r.priceSnapshot != null) return r.priceSnapshot;

      const prices = r.tcgplayer?.prices;
      if (!prices) return null;

      const holo = prices.holofoil;
      const normal = prices.normal;

      return (
        holo?.average ??
        holo?.low ??
        holo?.mid ??
        holo?.market ??
        normal?.average ??
        normal?.low ??
        normal?.mid ??
        normal?.market ??
        null
      );
    };

    return rows.map((r) => {
      const current = getCurrentPrice(r);
      const buy = r.buyPrice || 0;
      const qty = r.quantity || 1;
      const pnl = current != null ? (current - buy) * qty : null;
      const value = current != null ? current * qty : null;

      return {
        ...r,
        currentPrice: current,
        pnl,
        value,
      };
    });
  }, [rows]);

  const totals = useMemo(() => {
    if (!merged) return null;
    const qty = merged.reduce((s, r) => s + (r.quantity || 0), 0);
    const value = merged.reduce((s, r) => s + (r.value || 0), 0);
    const cost = merged.reduce((s, r) => s + (r.buyPrice || 0) * (r.quantity || 0), 0);
    const pnl = value - cost;
    return { qty, value, cost, pnl };
  }, [merged]);

  if (!merged) return <div className="container"><Loader /></div>;

  const handleDelete = async (cardId) => {
    if (!window.confirm("Sei sicuro di voler eliminare questa carta dal portfolio?")) return;
    await deleteFromPortfolio(user.uid, cardId);
  };

  return (
    <div className="container portfolio">
      <div className="summary card">
        <div className="cell"><span className="k">Carte</span><span className="v">{totals.qty}</span></div>
        <div className="cell"><span className="k">Valore</span><span className="v">{formatC(totals.value)}</span></div>
        <div className="cell"><span className="k">Costo</span><span className="v">{formatC(totals.cost)}</span></div>
        <div className="cell"><span className="k">PnL</span><span className={`v ${totals.pnl >= 0 ? "pos" : "neg"}`}>{formatC(totals.pnl)}</span></div>
      </div>

      <div className="table card">
        <div className="thead">
          <div>Card</div>
          <div>Quantità</div>
          <div>Prezzo Acquisto</div>
          <div>Prezzo Attuale</div>
          <div>Valore</div>
          <div>PnL</div>
          <div>Elimina</div>
        </div>
        <div className="tbody">
          {merged.map(row => (
            <div className="tr" key={row.id}>
              <div className="name">
                <img src={row.image} alt="" />
                <div>
                  <div className="n">{row.name}</div>
                  <div className="s">{row.setName} • {row.id} • {row.rarity}</div>
                </div>
              </div>
              <div>{row.quantity}</div>
              <div>{formatC(row.buyPrice)}</div>
              <div>{row.currentPrice != null ? formatC(row.currentPrice) : "—"}</div>
              <div>{row.value != null ? formatC(row.value) : "—"}</div>
              <div className={row.pnl >= 0 ? "pos" : "neg"}>{row.pnl != null ? formatC(row.pnl) : "—"}</div>
              <button className="delete-btn" onClick={() => handleDelete(row.id)}>
                <DeleteOutlineIcon />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function formatC(v) {
  if (v == null) return "—";
  return `€ ${Number(v).toFixed(2)}`;
}
