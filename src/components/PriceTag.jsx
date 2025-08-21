import "./PriceTag.css";
export default function PriceTag({ cm, tcg }){
  const cmTrend = cm?.trendPrice ?? cm?.avg1 ?? cm?.avg7 ?? null;
  const tcgMarket = (() => {
    if (!tcg) return null;
    const first = Object.values(tcg)[0];
    return first?.market ?? first?.mid ?? null;
  })();
  return (
    <div className="price">
      <div>
        <span className="label">CardMarket</span>
        <span className="value">{cmTrend ? `€ ${cmTrend.toFixed(2)}` : "—"}</span>
      </div>
      <div>
        <span className="label">TCGPlayer</span>
        <span className="value">{tcgMarket ? `$ ${tcgMarket.toFixed(2)}` : "—"}</span>
      </div>
    </div>
  );
}