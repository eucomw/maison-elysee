import '../styles/pricing-card.css'

interface PricingCardProps {
  name: string;
  price: number;
  description: string;
  features: string[];
  featured?: boolean;
}

export default function PricingCard({
  name,
  price,
  description,
  features,
  featured
}: PricingCardProps) {
  return (
    <article className={featured ? 'pricing-card featured' : 'pricing-card'}>

      {featured && <span className="plan-badge">MAIS ESCOLHIDO</span>}

      <h3>{name}</h3>

      <p>{description}</p>

      <div className="plan-price">
        <span>R$</span>
        <strong>{price}</strong>
        <small>/mês</small>
      </div>

      <ul>
        {features.map((feature) => (
          <li key={feature}>✓ {feature}</li>
        ))}
      </ul>

      <a href="#contact" className="plan-button">
        Escolher plano
      </a>

    </article>
  );
}