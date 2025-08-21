import CardItem from "./CardItem";
import "./CardGrid.css";

export default function CardGrid({ cards, onAdd }){
  return (
    <div className="cardgrid">
      {cards.map((c)=> (
        <CardItem key={c.id} card={c} onAdd={onAdd} />
      ))}
    </div>
  );
}