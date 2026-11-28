import TestimonialCard from './TestimonialCard'
import '../styles/testimonials.css'

const testimonials = [
  {
    name: 'Isabella Martins',
    text: 'A Maison Élysée transformou minha relação com a perfumaria. Descobri fragrâncias que jamais imaginaria experimentar.',
    image: '/images/avatar-1.svg',
    stars: 5
  },
  {
    name: 'Gabriel Almeida',
    text: 'Uma curadoria impecável. Finalmente pude conhecer perfumes de nicho antes de investir em um frasco completo.',
    image: '/images/avatar-2.svg',
    stars: 5
  },
  {
    name: 'Mariana Costa',
    text: 'Cada entrega é uma experiência diferente. A seleção das fragrâncias é simplesmente maravilhosa.',
    image: '/images/avatar-3.svg',
    stars: 5
  },
  {
    name: 'Rafael Oliveira',
    text: 'Excelente oportunidade para explorar novas casas de perfumaria e descobrir minha assinatura olfativa.',
    image: '/images/avatar-4.svg',
    stars: 4
  }
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-xl">

      <div className="container section-heading">
        <span>LES TÉMOIGNAGES</span>

        <h2>Experiências que deixam marcas.</h2>

        <p>
          Conheça as experiências de quem compartilha
          nossa paixão pela perfumaria de nicho.
        </p>
      </div>

      <div className="carousel">
        <div className="carousel-track">

          {[0, 1].map((group) => (
            <div
              className="carousel-group"
              key={group}
              aria-hidden={group === 1}
            >
              {testimonials.map((item) => (
                <TestimonialCard
                  key={item.name}
                  name={item.name}
                  text={item.text}
                  image={item.image}
                  stars={item.stars}
                />
              ))}
            </div>
          ))}

        </div>
      </div>

      <p className="testimonial-disclaimer">
        Depoimentos ilustrativos para fins acadêmicos.
      </p>

    </section>
  );
}