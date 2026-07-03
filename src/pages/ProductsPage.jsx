import { useState, useEffect, useCallback } from 'react';
import Breadcrumbs from '../components/Breadcrumbs';
import Sidebar from '../components/Sidebar';
import ProductList from '../components/ProductList';
import { useFilters } from '../hooks/useFilters';
import { fetchProducts } from '../services/api';
import './Pages.css';

export default function ProductsPage() {
  const {
    categoria,
    subcategoria,
    busqueda,
    breadcrumbs,
    cambiarCategoria,
    cambiarSubcategoria,
  } = useFilters();

  const [productos, setProductos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');
  const [busquedaLocal, setBusquedaLocal] = useState('');

  const cargarProductos = useCallback(async () => {
    setCargando(true);
    setError('');
    try {
      const result = await fetchProducts({ categoria, subcategoria, busqueda: busquedaLocal });
      setProductos(result.data);
    } catch (err) {
      setError(err.message);
      setProductos([]);
    } finally {
      setCargando(false);
    }
  }, [categoria, subcategoria, busquedaLocal]);

  useEffect(() => {
    cargarProductos();
  }, [cargarProductos]);

  const limpiarFiltros = () => {
    cambiarCategoria('todas');
    cambiarSubcategoria('todas');
    setBusquedaLocal('');
  };

  return (
    <div className="page products-page">
      <div className="page-hero">
        <h1>Productos</h1>
        <p>Encuentra todo lo que necesitas para tu salud y bienestar</p>
      </div>

      <Breadcrumbs
        breadcrumbs={breadcrumbs}
        onNavigate={(cat, sub) => {
          cambiarCategoria(cat);
          if (sub) cambiarSubcategoria(sub);
        }}
      />

      <div className="products-header">
        <div className="products-search">
          <svg className="search-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="8" />
            <path d="M21 21l-4.35-4.35" />
          </svg>
          <input
            type="text"
            placeholder="Buscar productos, laboratorios..."
            value={busquedaLocal}
            onChange={(e) => setBusquedaLocal(e.target.value)}
          />
          {busquedaLocal && (
            <button className="search-clear" onClick={() => setBusquedaLocal('')}>X</button>
          )}
        </div>
        <button className="btn-limpiar" onClick={limpiarFiltros}>
          Limpiar Filtros
        </button>
      </div>

      <div className="content-layout">
        <Sidebar
          categoria={categoria}
          subcategoria={subcategoria}
          onCategoriaChange={cambiarCategoria}
          onSubcategoriaChange={cambiarSubcategoria}
        />
        {cargando ? (
          <div className="product-list-loading">
            <div className="spinner" />
            <p>Cargando productos...</p>
          </div>
        ) : error ? (
          <div className="product-list-error">
            <p>{error}</p>
            <button className="btn-limpiar" onClick={cargarProductos}>Reintentar</button>
          </div>
        ) : (
          <ProductList productos={productos} />
        )}
      </div>
    </div>
  );
}
