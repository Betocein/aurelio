import { useState, useEffect } from 'react';
import { useCart } from '../context/CartContext';
import { checkStock } from '../services/api';
import './ProductCard.css';

export default function ProductCard({ producto }) {
  const { dispatch } = useCart();
  const [stock, setStock] = useState(null);
  const [revisandoStock, setRevisandoStock] = useState(true);

  useEffect(() => {
    let cancelado = false;
    setRevisandoStock(true);

    checkStock(producto.id)
      .then((result) => {
        if (!cancelado) {
          setStock(result.data);
          setRevisandoStock(false);
        }
      })
      .catch(() => {
        if (!cancelado) {
          setStock({ disponible: true, cantidad: 0 });
          setRevisandoStock(false);
        }
      });

    return () => { cancelado = true; };
  }, [producto.id]);

  return (
    <div className={`product-card ${producto.destacado ? 'destacado' : ''}`}>
      {producto.destacado && <span className="product-badge">Destacado</span>}
      {!revisandoStock && !stock?.disponible && (
        <span className="product-badge product-badge-agotado">Agotado</span>
      )}
      <div className="product-image">
        {producto.imagen ? (
          <img src={producto.imagen} alt={producto.nombre} />
        ) : (
          <div className="product-image-placeholder">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M17 8l-5-5m0 0L7 8m5-5v12" />
            </svg>
          </div>
        )}
      </div>
      <div className="product-info">
        <span className="product-laboratorio">{producto.laboratorio}</span>
        <h3 className="product-nombre">{producto.nombre}</h3>
        <p className="product-descripcion">{producto.descripcion}</p>
        {!revisandoStock && stock?.disponible && stock.cantidad <= 10 && (
          <span className="product-stock-bajo">Quedan {stock.cantidad} unidades</span>
        )}
        {producto.requiereReceta && (
          <span className="product-receta">Requiere receta medica</span>
        )}
        <div className="product-footer">
          <span className="product-precio">${producto.precio.toFixed(2)}</span>
          <button
            className="btn-agregar"
            aria-label="Agregar al carrito"
            onClick={() => dispatch({ type: 'AGREGAR', producto })}
            disabled={revisandoStock || !stock?.disponible}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 5v14M5 12h14" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
