import "./SearchBar.css";
export default function SearchBar({ value, onChange, rarity, setRarity }){
  return (
    <div className="searchbar">
      <input className="input" placeholder="Cerca per nome o set..." value={value} onChange={(e)=>onChange(e.target.value)} />
      <select className="select" value={rarity} onChange={e=>setRarity(e.target.value)}>
        <option value="">Tutte le rarità</option>
        <option>Common</option>
        <option>Uncommon</option>
        <option>Rare</option>
        <option>Ultra Rare</option>
        <option>Secret Rare</option>
        <option>Unknown</option>
      </select>
    </div>
  );
}
