import "./Prices.css";

export default function Prices({ tcgplayer, cardmarket }) {
  // Estrai i prezzi TCGPlayer (holofoil)
  const tcg = tcgplayer?.holofoil ?? null;

  // Estrai i prezzi CardMarket
  const cm = cardmarket ?? null;

  if (!tcg && !cm) return <div className="prices">Prezzi: n/d</div>;

  return (
    <div className="prices">
      {tcg && (
        <div className="price-group">
          <span className="price-label">TCGPlayer:</span>
          <span className="price-badge">Low: {tcg.low ?? "n/d"}$</span>
          <span className="price-badge">High: {tcg.high ?? "n/d"}$</span>
          <span className="price-badge">Market: {tcg.market ?? "n/d"}$</span>
        </div>
      )}

      {cm && (
        <div className="price-group">
          <span className="price-label">CardMarket:</span>
          <span className="price-badge">Low: {cm.low ?? "n/d"}$</span>
          <span className="price-badge">Trend: {cm.trend ?? "n/d"}$</span>
          <span className="price-badge">Average: {cm.average ?? "n/d"}$</span>
        </div>
      )}
    </div>
  );
}
