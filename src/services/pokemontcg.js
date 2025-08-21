// src/services/pokemontcg.js
import { writeCardsInBatches } from "./firestore";

const API_BASE = "https://api.pokemontcg.io/v2";
const API_KEY = "b244198a-2866-49ec-b44f-a136169828dc";

async function syncAllCardsToFirestore({ onProgress } = {}) {
  const pageSize = 250;
  let page = 1;
  let totalCount = null;
  let done = 0;

  const headers = { "X-Api-Key": API_KEY };

  while (true) {
    const url = `${API_BASE}/cards?page=${page}&pageSize=${pageSize}`;
    const res = await fetch(url, { headers });
    if (!res.ok) throw new Error(`PokemonTCG API error: ${res.status}`);
    const json = await res.json();

    if (!totalCount) totalCount = json.totalCount;

    const normalized = json.data.map((c) => {
      let tcgPrices = null;
      if (c.tcgplayer?.prices) {
        tcgPrices = {};
        for (const [variant, data] of Object.entries(c.tcgplayer.prices)) {
          tcgPrices[variant] = {
            low: data.low ?? null,
            high: data.high ?? null,
            market: data.market ?? null,
          };
        }
      }

      let cmPrices = null;
      if (c.cardmarket?.prices) {
        const p = c.cardmarket.prices;
        cmPrices = {
          average: p.averageSellPrice ?? null,
          low: p.lowPrice ?? null,
          trend: p.trendPrice ?? null,
        };
      }

      return {
        id: c.id,
        artist: c.artist,
        name: c.name,
        number: c.number || "",
        rarity: c.rarity || "Unknown",
        setName: c.set?.name || "",
        setReleaseDate: c.set?.releaseDate || "",
        printedTotal: c.set?.printedTotal || null,
        images: { small: c.images?.small, large: c.images?.large },
        tcgplayer: tcgPrices,
        cardmarket: cmPrices,
        priceSnapshot: getBestPrice(c) ?? null,
        updatedAt: Date.now(),
        description: c.flavorText || null,
      };
    });

    await writeCardsInBatches(normalized);

    done += normalized.length;
    onProgress?.(done, totalCount);

    const fetched = page * pageSize;
    if (fetched >= totalCount) break;
    page += 1;

    await new Promise((r) => setTimeout(r, 200));
  }
}

function getBestPrice(card) {
  if (card.tcgplayer) {
    const first = Object.values(card.tcgplayer)[0];
    if (first?.market) return first.market;
  }
  if (card.cardmarket?.trend) return card.cardmarket.trend;
  return null;
}

export const PokemonTCG = { syncAllCardsToFirestore };
