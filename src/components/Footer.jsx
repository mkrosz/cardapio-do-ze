// Rodapé da landing page: navegação por âncoras, redes sociais e copyright.
import { BRAND_NAME, NAV_ITEMS, SOCIAL_LINKS } from '../config.js';

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container footer-content">
        <p className="footer-brand">{BRAND_NAME}</p>

        <nav aria-label="Navegação do rodapé">
          <ul className="footer-links">
            {NAV_ITEMS.map((item) => (
              <li key={item.id}>
                <a href={`#${item.id}`}>{item.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Redes sociais">
          <ul className="footer-links footer-social">
            {SOCIAL_LINKS.map((link) => (
              <li key={link.label}>
                <a href={link.url} target="_blank" rel="noopener noreferrer">
                  {link.label}
                  <span className="visually-hidden"> (abre em nova aba)</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <p className="footer-copy">
          &copy; {year} {BRAND_NAME}. Todos os direitos reservados.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
