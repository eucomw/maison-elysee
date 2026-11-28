import '../styles/testimonial-card.css'

interface TestimonialCardProps {
  name: string;
  text: string;
  image: string;
  stars: number;
}

export default function TestimonialCard({
  name,
  text,
  image,
  stars
}: TestimonialCardProps) {
  return (
    <article className="testimonial-card">

      <img src={image} alt={name} />

      <h3>{name}</h3>

      <p>{text}</p>

      <div className="stars">
        {'★'.repeat(stars)}
        {'☆'.repeat(5 - stars)}
      </div>

    </article>
  );
}