import PropTypes from 'prop-types';

/**
 * Barra de filtro por categoria.
 * Exibe a opção "Todas" (id "all") seguida das categorias do cardápio.
 * A categoria ativa recebe aria-pressed="true" e a classe de destaque.
 */
export default function CategoryFilter({ categories, active, onChange }) {
  const options = [{ id: 'all', name: 'Todas' }, ...categories];

  return (
    <div className="category-filter" role="group" aria-label="Filtrar por categoria">
      {options.map((option) => {
        const isActive = option.id === active;
        return (
          <button
            key={option.id}
            type="button"
            className={`category-button${isActive ? ' category-button-active' : ''}`}
            aria-pressed={isActive}
            onClick={() => onChange(option.id)}
          >
            {option.name}
          </button>
        );
      })}
    </div>
  );
}

CategoryFilter.propTypes = {
  categories: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string.isRequired,
      name: PropTypes.string.isRequired,
    })
  ).isRequired,
  active: PropTypes.string.isRequired,
  onChange: PropTypes.func.isRequired,
};
