import { categorias } from '../data/productos';
import './Sidebar.css';

export default function Sidebar({ categoria, subcategoria, onCategoriaChange, onSubcategoriaChange }) {
  const catSeleccionada = categorias.find(c => c.id === categoria);

  return (
    <aside className="sidebar">
      <h2 className="sidebar-title">Categorías</h2>

      <ul className="sidebar-categorias">
        <li>
          <button
            className={`sidebar-cat-btn ${categoria === 'todas' ? 'active' : ''}`}
            onClick={() => onCategoriaChange('todas')}
          >
            Todas las Categorías
          </button>
        </li>
        {categorias.map((cat) => (
          <li key={cat.id}>
            <button
              className={`sidebar-cat-btn ${categoria === cat.id ? 'active' : ''}`}
              onClick={() => onCategoriaChange(cat.id)}
            >
              {cat.nombre}
            </button>
          </li>
        ))}
      </ul>

      {catSeleccionada && (
        <div className="sidebar-subcategorias">
          <h3 className="sidebar-subtitle">Subcategorías</h3>
          <ul>
            <li>
              <button
                className={`sidebar-sub-btn ${subcategoria === 'todas' ? 'active' : ''}`}
                onClick={() => onSubcategoriaChange('todas')}
              >
                Todas
              </button>
            </li>
            {catSeleccionada.subcategorias.map((sub) => (
              <li key={sub}>
                <button
                  className={`sidebar-sub-btn ${subcategoria === sub ? 'active' : ''}`}
                  onClick={() => onSubcategoriaChange(sub)}
                >
                  {sub}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </aside>
  );
}
