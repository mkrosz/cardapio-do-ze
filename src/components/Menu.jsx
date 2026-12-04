import { useEffect, useMemo, useState } from 'react';
import menuData from '../data/menu.json';
import { filterMenu } from '../utils/helpers.js';
import CategoryFilter from './CategoryFilter.jsx';
import PizzaCard from './PizzaCard.jsx';

// Tempo de espera (ms) antes de aplicar o texto digitado na busca.
const DEBOUNCE_MS = 200;

/**
 * Seção do cardápio: busca, filtro por categoria e grade de pizzas agrupadas.
 */
export default function Menu() {
  const [searchInput, setSearchInput] = useState('');
  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');

  // Aplica a busca com debounce para evitar filtragem a cada tecla.
  useEffect(() => {
    const timer = setTimeout(() => setQuery(searchInput), DEBOUNCE_MS);
    return () => clearTimeout(timer);
  }, [searchInput]);

  const categories = menuData.categories;

  const filtered = useMemo(
    () => filterMenu(categories, query, activeCategory),
    [categories, query, activeCategory]
  );

  const clearSearch = () => {
    setSearchInput('');
    setQuery('');
    setActiveCategory('all');
  };

  return (
    <section id="cardapio" className="section menu" aria-labelledby="cardapio-titulo">
      <div className="container">
        <h2 id="cardapio-titulo" className="section-title">
          Cardápio
        </h2>

        <div className="search-box">
          <label htmlFor="busca-pizza" className="search-label">
            Buscar pizza por nome ou ingrediente
          </label>
          <input
            id="busca-pizza"
            type="search"
            className="search-input"
            placeholder="Ex.: calabresa, queijo..."
            value={searchInput}
            onChange={(event) => setSearchInput(event.target.value)}
            autoComplete="off"
          />
        </div>

        <CategoryFilter
          categories={categories}
          active={activeCategory}
          onChange={setActiveCategory}
        />

        <div aria-live="polite">
          {filtered.length === 0 ? (
            <div className="no-results" role="status">
              <p>Nenhuma pizza encontrada</p>
              <button type="button" className="btn btn-secondary" onClick={clearSearch}>
                Limpar busca
              </button>
            </div>
          ) : (
            filtered.map((category) => (
              <div key={category.id} className="menu-category">
                <h3 className="category-title">{category.name}</h3>
                <div className="pizza-grid">
                  {category.pizzas.map((pizza) => (
                    <PizzaCard key={pizza.id} pizza={pizza} />
                  ))}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </section>
  );
}
