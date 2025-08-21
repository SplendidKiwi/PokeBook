// src/services/firestore.js
import { db } from "../firebase";
import { collection, getDocs, writeBatch, doc, setDoc, query, orderBy, onSnapshot, deleteDoc } from "firebase/firestore";

// Tutte le carte
export async function getAllCardsFromFirestore() {
  const snap = await getDocs(collection(db, "cards"));
  return snap.docs.map((d) => d.data());
}

// Subscription realtime carte
export function subscribeAllCards(callback) {
  const q = query(collection(db, "cards"), orderBy("name"));
  return onSnapshot(q, (snap) => {
    const data = snap.docs.map((d) => d.data());
    callback(data);
  });
}

// Scrittura in batch
export async function writeCardsInBatches(cards) {
  const chunk = 450; // Firestore batch limit
  for (let i = 0; i < cards.length; i += chunk) {
    const batch = writeBatch(db);
    const slice = cards.slice(i, i + chunk);
    slice.forEach((c) => {
      const ref = doc(db, "cards", c.id);
      batch.set(ref, c, { merge: true });
    });
    await batch.commit();
  }
}

// Portfolio
export async function addToPortfolio(uid, card, { quantity, buyPrice }) {
  const ref = doc(db, `users/${uid}/portfolio/${card.id}`);
  await setDoc(ref, {
    cardId: card.id,
    name: card.name,
    image: card.images?.small || card.images?.large || "",
    quantity: Number(quantity) || 1,
    buyPrice: Number(buyPrice) || 0,
    setName: card.setName || "Set n/d",
    number: card.number,
    rarity: card.rarity,
    priceSnapshot: card.tcgplayer?.prices?.holofoil?.low ?? null, // <--- qui
    createdAt: Date.now(),
    updatedAt: Date.now(),
  }, { merge: true });
}

export async function deleteFromPortfolio(uid, cardId) {
  const ref = doc(db, `users/${uid}/portfolio/${cardId}`);
  await deleteDoc(ref);
}

export function subscribePortfolio(uid, callback) {
  const q = query(collection(db, `users/${uid}/portfolio`), orderBy("createdAt", "desc"));
  return onSnapshot(q, (snap) => {
    const data = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
    callback(data);
  });
}
