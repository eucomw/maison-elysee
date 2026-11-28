import Button from './Button'
import '../styles/hero.css'

export default function Hero() {
  return (
    <section id="hero">
      <div className="container even-columns hero-content">

        <div className="hero-text">
          <span className="hero-label">
            HAUTE PARFUMERIE
          </span>

          <h1>
            Fragrâncias que transcendem o comum.
          </h1>

          <p>
            Descubra o universo da perfumaria de nicho.
            Uma curadoria exclusiva de fragrâncias extraordinárias,
            selecionadas para transformar sua identidade olfativa.
          </p>

          <div className="btn-wrapper">
            <Button text="Descubra nossos planos" href="#pricing" />
            <Button text="Conheça a Maison" href="#solution" />
          </div>
        </div>

        <div className="hero-images">
          <img
            className="hero-image-main"
            src="/images/perfume-1.jpg"
            alt="Fragrância exclusiva de nicho"
          />

          <img
            className="hero-image-secondary"
            src="/images/perfume-2.jpg"
            alt="Perfume de luxo Maison Élysée"
          />
        </div>

      </div>
    </section>
  );
}