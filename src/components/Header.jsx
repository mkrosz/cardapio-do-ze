import { useState } from 'react';
import { BRAND_NAME, NAV_ITEMS } from '../config.js';

// Cabeçalho fixo com navegação por âncoras e menu hambúrguer em telas pequenas.
export default function Header() {
  const [open, setOpen] = useState(false);

  // Alterna a visibilidade do menu em telas pequenas.
  const toggleMenu = () => setOpen((current) => !current);

  // Fecha o menu ao selecionar um item.
  const closeMenu = () => setOpen(false);

  return (
    <header className="site-header">
      <div className="header-inner">
        <a href="#inicio" className="header-brand" onClick={closeMenu}>
          {BRAND_NAME}
        </a>
        <button
          type="button"
          className="menu-toggle"
          aria-expanded={open}
          aria-controls="main-nav"
          aria-label={open ? 'Fechar menu' : 'Abrir menu'}
          onClick={toggleMenu}
        >
          <span className="menu-toggle-bar" aria-hidden="true"></span>
          <span className="menu-toggle-bar" aria-hidden="true"></span>
          <span className="menu-toggle-bar" aria-hidden="true"></span>
        </button>
        <nav
          id="main-nav"
          className={open ? 'main-nav is-open' : 'main-nav'}
          aria-label="Navegação principal"
        >
          <ul className="nav-list">
            {NAV_ITEMS.map((item) => (
              <li key={item.id}>
                <a href={`#${item.id}`} className="nav-link" onClick={closeMenu}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
