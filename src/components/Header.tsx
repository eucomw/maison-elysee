import { useState, useEffect } from 'react'
import Button from './Button'
import '../styles/header.css'

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';

    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  return (
    <header className="site-header">
      <div className="container header-content">

        <a href="#hero" className="brand">
          <span>Maison Élysée</span>
          <small>PARFUMERIE DE NICHE</small>
        </a>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={menuOpen}
        >
          {menuOpen ? '✕' : '☰'}
        </button>

        <nav className={menuOpen ? 'navigation open' : 'navigation'}>
          <a href="#hero" onClick={() => setMenuOpen(false)}>Início</a>
          <a href="#solution" onClick={() => setMenuOpen(false)}>Experiências</a>
          <a href="#testimonials" onClick={() => setMenuOpen(false)}>Depoimentos</a>
          <a href="#pricing" onClick={() => setMenuOpen(false)}>Planos</a>
          <a href="#contact" onClick={() => setMenuOpen(false)}>Contato</a>
        </nav>

        <div className="header-actions">
          <a href="#contact">Login</a>
          <Button text="Cadastre-se" href="#contact" />
        </div>

      </div>
    </header>
  );
}