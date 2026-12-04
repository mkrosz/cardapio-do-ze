// Seção principal (Hero) com a identidade da pizzaria.
import { BRAND_NAME, SLOGAN } from '../config.js';
import { buildWhatsAppUrl } from '../utils/helpers.js';

const HERO_MESSAGE = 'Olá! Gostaria de fazer um pedido de pizza.';

export default function Hero() {
  // Rolagem suave até o cardápio, mantendo a âncora como fallback sem JS.
  const handleMenuClick = (event) => {
    const target = document.getElementById('cardapio');
    if (target) {
      event.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      target.focus?.({ preventScroll: true });
    }
  };

  return (
    <section id="inicio" className="hero" aria-labelledby="hero-title">
      <div className="hero-content">
        <h1 id="hero-title" className="hero-title">
          {BRAND_NAME}
        </h1>
        <p className="hero-slogan">{SLOGAN}</p>
        <div className="hero-actions">
          <a href="#cardapio" className="btn btn-primary" onClick={handleMenuClick}>
            Ver Cardápio
          </a>
          <a
            href={buildWhatsAppUrl(HERO_MESSAGE)}
            className="btn btn-secondary"
            target="_blank"
            rel="noopener noreferrer"
          >
            Pedir pelo WhatsApp
          </a>
        </div>
      </div>
      <img
        className="hero-image"
        src="/images/hero.webp"
        alt="Pizza artesanal saindo do forno, com queijo derretido e manjericão"
        width="640"
        height="480"
        fetchpriority="high"
      />
    </section>
  );
}
