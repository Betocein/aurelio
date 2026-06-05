import './Breadcrumbs.css';

export default function Breadcrumbs({ breadcrumbs, onNavigate }) {
  return (
    <nav className="breadcrumbs" aria-label="Breadcrumb">
      {breadcrumbs.map((item, index) => {
        const isLast = index === breadcrumbs.length - 1;
        return (
          <span key={index} className="breadcrumb-item">
            {index > 0 && <span className="breadcrumb-separator">›</span>}
            {isLast ? (
              <span className="breadcrumb-current">{item.nombre}</span>
            ) : (
              <button
                className="breadcrumb-link"
                onClick={() => onNavigate(item.categoria, item.subcategoria)}
              >
                {item.nombre}
              </button>
            )}
          </span>
        );
      })}
    </nav>
  );
}
