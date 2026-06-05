import ProductCard from './ProductCard';
import './ProductList.css';

export default function ProductList({ productos }) {
  if (productos.length === 0) {
    return (
      <div className="product-list-empty">
        <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <circle cx="11" cy="11" r="8" />
          <path d="M21 21l-4.35-4.35" />
        </svg>
        <h3>No se encontraron productos</h3>
        <p>Intenta con otros filtros o términos de búsqueda.</p>
      </div>
    );
  }

  return (
    <div className="product-list">
      <p className="product-list-count">{productos.length} producto(s) encontrado(s)</p>
      <div className="product-grid">
        {productos.map((producto) => (
          <ProductCard key={producto.id} producto={producto} />
        ))}
      </div>
    </div>
  );
}
