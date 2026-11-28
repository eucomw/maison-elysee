import Card from './Card'
import '../styles/solutions.css'

export default function Solutions() {
  return (
    <section id="solution" className="py-xl">
      <div className="container">

        <div className="section-heading">
          <span>LA DIFFÉRENCE</span>

          <h2>Uma experiência além do perfume.</h2>

          <p>
            Conheça os diferenciais que tornam a Maison Élysée
            uma jornada olfativa verdadeiramente exclusiva.
          </p>
        </div>

        <div className="even-columns">

          <Card
            icon="✧"
            title="Curadoria exclusiva"
            description="Fragrâncias cuidadosamente selecionadas entre as mais prestigiadas casas de perfumaria de nicho."
          />

          <Card
            icon="♢"
            title="Autenticidade"
            description="Perfumes originais de casas renomadas, como Sospiro, Xerjoff, Nishane e Amouage."
          />

          <Card
            icon="❋"
            title="Descoberta olfativa"
            description="Explore novas fragrâncias todos os meses e descubra perfumes que traduzem sua personalidade."
          />

        </div>
      </div>
    </section>
  );
}