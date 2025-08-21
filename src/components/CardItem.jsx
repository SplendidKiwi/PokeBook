import { useState } from "react";
import Prices from "./Prices";
import "./CardItem.css";

export default function CardItem({ card, onAdd }) {
  const [isLarge, setIsLarge] = useState(false);

  const handleClick = () => setIsLarge(true);
  const handleClose = () => setIsLarge(false);

  const rarityColors = {
    Common: "#ccc",
    Uncommon: "#00ff00",
    Rare: "#00bfff",
    "Rare Holo": "#ff7f00",
    "Rare Ultra": "#ff00ff",
    "Ultra Rare": "#ffd700",
    "Rare Holo EX": "#ff1493",
    "Secret Rare": "#ff4500",
  };

  return (
    <>
      {/* Card piccola */}
      <article className="card carditem small" onClick={handleClick}>
        <div className="thumb">
          <img
            src={card.images?.small || card.images?.large}
            alt={card.name}
            loading="lazy"
          />
          <span
            className="badge rarity"
            style={{ backgroundColor: rarityColors[card.rarity] || "#ffcb05" }}
          >
            {card.rarity || "Unknown"}
          </span>
        </div>

        <div className="meta">
          <h3 className="card-title">{card.name}</h3>
          <div className="sub">
            Set: {card.setName || "n/d"} • {card.id}
          </div>

          <div className="sub">
            Click for view details and prices!
          </div>

          {onAdd && (
            <button
              className="btn primary full"
              onClick={(e) => {
                e.stopPropagation();
                onAdd(card);
              }}
            >
              Add to Portfolio
            </button>
          )}
        </div>
      </article>

      {/* Overlay card grande */}
      {isLarge && (
        <div className="overlay" onClick={handleClose}>
          <article className="card carditem large" onClick={(e) => e.stopPropagation()}>
            <div className="thumb large-thumb">
              <img
                src={card.images?.large || card.images?.small}
                alt={card.name}
                loading="lazy"
              />
              <span
                className="badge rarity"
                style={{ backgroundColor: rarityColors[card.rarity] || "#ffcb05" }}
              >
                {card.rarity || "Unknown"}
              </span>
            </div>

            <div className="meta">
              <h3 className="card-title">{card.name}</h3>
              <div className="sub">
                Set: {card.setName || "n/d"} • {card.id || ""}
              </div>
              <div className="sub">Card Number: #{card.number}</div>
              <div className="sub">Artist: {card.artist}</div>
              <div className="sub">
                Printed total: {card.printedTotal ? `${card.printedTotal}` : "stampe n/d"}
              </div>
              {card.description && <p className="description">{card.description}</p>}

              <Prices tcgplayer={card.tcgplayer} cardmarket={card.cardmarket} />

              {onAdd && (
                <button
                  className="btn primary full"
                  onClick={(e) => {
                    e.stopPropagation();
                    onAdd(card);
                  }}
                >
                  Add to Portfolio
                </button>
              )}
            </div>
          </article>
        </div>
      )}
    </>
  );
}
