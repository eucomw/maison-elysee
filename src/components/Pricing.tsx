import PricingCard from './PricingCard'
import '../styles/pricing.css'

export default function Pricing() {
  return (
    <section id="pricing" className="py-xl">
      <div className="container">

        <div className="section-heading">
          <span>LE CLUB PRIVÉ</span>

          <h2>Seu passaporte para o extraordinário.</h2>

          <p>
            Escolha a experiência que combina com você
            e descubra um novo universo de fragrâncias.
          </p>
        </div>

        <div className="even-columns pricing-grid">

          <PricingCard
            name="Découverte"
            price={89}
            description="O primeiro passo na perfumaria de nicho."
            features={[
              '2 decants de 5 ml por mês',
              'Curadoria mensal',
              'Fragrâncias selecionadas',
              'Guia de notas olfativas'
            ]}
          />

          <PricingCard
            name="Exclusif"
            price={159}
            description="Uma jornada olfativa ainda mais exclusiva."
            features={[
              '4 decants de 5 ml por mês',
              'Curadoria personalizada',
              'Casas de perfumaria premium',
              'Guia de notas olfativas',
              'Frete grátis'
            ]}
            featured
          />

          <PricingCard
            name="Privé"
            price={249}
            description="Para os verdadeiros apaixonados por perfumes."
            features={[
              '6 decants de 5 ml por mês',
              'Fragrâncias raras e exclusivas',
              'Curadoria personalizada',
              'Acesso antecipado a novidades',
              'Frete grátis',
              'Benefícios exclusivos'
            ]}
          />

        </div>
      </div>
    </section>
  );
}