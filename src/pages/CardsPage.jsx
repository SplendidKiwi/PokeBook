// src/pages/CardsPage.jsx
import { useEffect, useMemo, useState } from "react";
import { subscribeAllCards, getAllCardsFromFirestore, addToPortfolio } from "../services/firestore";
import { PokemonTCG } from "../services/pokemontcg";
import CardGrid from "../components/CardGrid";
import Loader from "../components/Loader";
import SearchBar from "../components/SearchBar";
import "./CardsPage.css";

export default function CardsPage({ user }) {
  const [cards, setCards] = useState([]);
  const [loading, setLoading] = useState(true);
  const [syncing, setSyncing] = useState(false);
  const [progress, setProgress] = useState({ done: 0, total: 0 });
  const [q, setQ] = useState("");
  const [rarity, setRarity] = useState("");

  useEffect(() => {
    if (!user) {
      setLoading(false);
      return;
    }

    let unsub;

    (async () => {
      unsub = subscribeAllCards((rows) => {
        setCards(rows || []);
        setLoading(false);
      });

      try {
        const cardsSnapshot = await getAllCardsFromFirestore();
        const lastUpdated = localStorage.getItem("lastCardsSync") || 0;
        const oneWeek = 1000 * 60 * 60 * 24 * 7;

        if (cardsSnapshot.length === 0 || Date.now() - lastUpdated > oneWeek) {
          setSyncing(true);
          setProgress({ done: 0, total: 0 });

          await PokemonTCG.syncAllCardsToFirestore({
            onProgress: (done, total) => setProgress({ done, total }),
          });

          localStorage.setItem("lastCardsSync", Date.now());
        }
      } catch (e) {
        console.error("Sync error:", e);
        window.dispatchEvent(
          new CustomEvent("toast", { detail: { text: e.message } })
        );
      } finally {
        setSyncing(false);
      }
    })();

    return () => unsub && unsub();
  }, [user]);

  const filtered = useMemo(() => {
    const term = q.trim().toLowerCase();
    return cards.filter((c) => {
      const matchesText = !term || `${c.name} ${c.setName}`.toLowerCase().includes(term);
      const matchesRarity = !rarity || c.rarity === rarity;
      return matchesText && matchesRarity;
    });
  }, [cards, q, rarity]);

  async function handleAdd(card) {
    if (!user) return;

    let buyPriceInput = prompt(
      `Inserisci il prezzo di acquisto per ${card.name}:`,
      card.tcgplayer?.prices?.holofoil?.low ?? 0
    );
    if (buyPriceInput === null) return;
    const buyPrice = Number(buyPriceInput);
    if (isNaN(buyPrice)) {
      alert("Prezzo non valido");
      return;
    }

    const image = card.images?.small || card.images?.large || "";

    await addToPortfolio(
      user.uid,
      { ...card, images: { small: image, large: image } },
      { quantity: 1, buyPrice }
    );

    window.dispatchEvent(
      new CustomEvent("toast", { detail: { text: "Aggiunta al portfolio" } })
    );
  }

  if (!user) {
    return (
      <div className="container" style={{ padding: "40px 0" }}>
        <h1>Benvenuto in PokeBook</h1>
        <p>Accedi per visualizzare le carte e gestire il portfolio.</p>
      </div>
    );
  }

  return (
    <div className="container" style={{ padding: "20px 0" }}>
      {loading && <Loader text="Caricamento carte..." />}
      {syncing && (
        <Loader text={`Sincronizzazione carte... ${progress.done}/${progress.total}`} />
      )}

      <SearchBar
        value={q}
        onChange={setQ}
        rarity={rarity}
        setRarity={setRarity}
      />

      <CardGrid cards={filtered} onAdd={handleAdd} />
    </div>
  );
}
