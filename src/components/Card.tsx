import '../styles/card.css'

interface CardProps {
  icon: string;
  title: string;
  description: string;
}

export default function Card({ icon, title, description }: CardProps) {
  return (
    <article className="solution-card">
      <span className="card-icon">{icon}</span>
      <h3>{title}</h3>
      <div className="card-line"></div>
      <p>{description}</p>
    </article>
  );
}