// Seção de promoções e combos: exibe apenas promoções ativas.
import promotions from '../data/promotions.json';
import { formatPrice, buildWhatsAppUrl } from '../utils/helpers.js';

export default function Promotions() {
  const activePromotions = promotions.filter((promo) => promo.active === true);

  // Sem promoções ativas, a seção não é renderizada.
  if (activePromotions.length === 0) return null;

  return (
    <section id="promocoes" className="section promotions" aria-labelledby="promocoes-title">
      <div className="container">
        <h2 id="promocoes-title" className="section-title">
          Promoções e Combos
        </h2>
        <ul className="promotions-list">
          {activePromotions.map((promo) => {
            const message = `Olá! Gostaria de pedir a promoção ${promo.title}.`;
            const hasOriginal = promo.originalPrice !== null && promo.originalPrice !== undefined;
            return (
              <li key={promo.id} className="promotion-card">
                <h3 className="promotion-title">{promo.title}</h3>
                <p className="promotion-description">{promo.description}</p>
                <p className="promotion-prices">
                  {hasOriginal && (
                    <del className="promotion-original-price">
                      <span className="visually-hidden">Preço original: </span>
                      {formatPrice(promo.originalPrice)}
                    </del>
                  )}{' '}
                  <strong className="promotion-price">
                    <span className="visually-hidden">Preço promocional: </span>
                    {formatPrice(promo.price)}
                  </strong>
                </p>
                <a
                  className="btn btn-primary"
                  href={buildWhatsAppUrl(message)}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Pedir ${promo.title} pelo WhatsApp (abre em nova aba)`}
                >
                  Pedir via WhatsApp
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
