import '../styles/footer.css'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">

        <div className="footer-content">

          <div className="footer-brand">
            <h2>Maison Élysée</h2>
            <span>PARFUMERIE DE NICHE</span>

            <p>
              O extraordinário em cada essência.
              Uma jornada pelo universo da alta perfumaria.
            </p>
          </div>

          <div className="footer-links">
            <h3>Explore</h3>
            <a href="#hero">Início</a>
            <a href="#solution">Experiências</a>
            <a href="#testimonials">Depoimentos</a>
            <a href="#pricing">Planos</a>
          </div>

          <div className="footer-links">
            <h3>Atendimento</h3>
            <a href="#contact">Fale conosco</a>
            <a href="#contact">Dúvidas frequentes</a>
            <a href="#contact">Seja um assinante</a>
          </div>

          <div className="footer-links">
            <h3>La Maison</h3>
            <p>Cascavel — PR, Brasil</p>
            <p>Segunda a sexta</p>
            <p>09h às 18h</p>
          </div>

        </div>

        <div className="footer-bottom">
          <p>
            © {new Date().getFullYear()} Maison Élysée.
            Todos os direitos reservados.
          </p>

          <p>Projeto acadêmico — UNIPAR</p>
        </div>

      </div>
    </footer>
  );
}