import "./Loader.css";
export default function Loader({ label = "Caricamento..." }) {
  return (
    <div className="loader">
      <div className="spinner" />
      <span>{label}</span>
    </div>
  );
}