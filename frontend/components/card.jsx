export default function Card({ title, description, action }) {
  return (
    <div className="feature-card">
      <h3>{title}</h3>
      <p>{description}</p>
      {action && <span className="sr-only">{action}</span>}
    </div>
  );
}