import "../styles/cards.css";

export default function Card({ id, url, title, onClick }) {
  return (
    <div className="card" onClick={() => onClick(id)}>
      <img src={url} alt={title} />
      <p>{title}</p>
    </div>
  );
}
