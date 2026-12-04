import { useState } from 'react';
import { SIZES } from '../config.js';
import { formatPrice, buildWhatsAppUrl, buildOrderMessage } from '../utils/helpers.js';

// Textos exibidos para cada selo.
const BADGE_LABELS = {
  'mais-pedida': 'Mais pedida',
  nova: 'Nova',
  vegetariana: 'Vegetariana',
  picante: 'Picante',
};

/**
 * Cartão de uma pizza do cardápio: imagem, ingredientes, selos,
 * preços por tamanho e botão de pedido via WhatsApp.
 */
export default function PizzaCard({ pizza }) {
  const availableSizes = SIZES.filter((size) => pizza.prices?.[size.key] != null);
  const [selected, setSelected] = useState(availableSizes[0]?.key ?? null);

  const badges = (pizza.badges || []).filter((b) => BADGE_LABELS[b]).slice(0, 2);
  const selectedSize = SIZES.find((size) => size.key === selected);

  const handleOrder = () => {
    if (!selectedSize) return;
    const url = buildWhatsAppUrl(buildOrderMessage(pizza.name, selectedSize.label));
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const groupName = `size-${pizza.id}`;

  return (
    <article className="pizza-card">
      <img
        className="pizza-card-image"
        src={pizza.image}
        alt={`Pizza ${pizza.name}`}
        width="400"
        height="300"
        loading="lazy"
        decoding="async"
      />
      <div className="pizza-card-body">
        <h3 className="pizza-card-title">{pizza.name}</h3>
        {badges.length > 0 && (
          <ul className="badge-list">
            {badges.map((badge) => (
              <li
                key={badge}
                className={`badge badge-${badge}`}
                aria-label={`Selo: ${BADGE_LABELS[badge]}`}
              >
                {BADGE_LABELS[badge]}
              </li>
            ))}
          </ul>
        )}
        <p className="pizza-card-ingredients">{pizza.ingredients}</p>

        <ul className="price-list">
          {SIZES.map((size) => {
            const value = pizza.prices?.[size.key];
            return (
              <li key={size.key} className="price-item">
                <span className="price-size">{size.label}</span>
                <span className={value == null ? 'price-value unavailable' : 'price-value'}>
                  {value == null ? 'Indisponível' : formatPrice(value)}
                </span>
              </li>
            );
          })}
        </ul>

        {availableSizes.length > 0 ? (
          <>
            <fieldset className="size-selector">
              <legend>Escolha o tamanho</legend>
              {availableSizes.map((size) => {
                const inputId = `${groupName}-${size.key}`;
                return (
                  <span key={size.key} className="size-option">
                    <input
                      type="radio"
                      id={inputId}
                      name={groupName}
                      value={size.key}
                      checked={selected === size.key}
                      onChange={() => setSelected(size.key)}
                    />
                    <label htmlFor={inputId}>{size.label}</label>
                  </span>
                );
              })}
            </fieldset>
            <button type="button" className="btn btn-primary" onClick={handleOrder}>
              Pedir
            </button>
          </>
        ) : (
          <p className="unavailable">Pizza indisponível no momento</p>
        )}
      </div>
    </article>
  );
}
