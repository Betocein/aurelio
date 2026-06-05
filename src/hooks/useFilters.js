import { useState, useMemo } from 'react';
import { productos, categorias } from '../data/productos';

export function useFilters() {
  const [categoria, setCategoria] = useState('todas');
  const [subcategoria, setSubcategoria] = useState('todas');
  const [busqueda, setBusqueda] = useState('');

  const breadcrumbs = useMemo(() => {
    const ruta = [{ nombre: 'Inicio', categoria: 'todas', subcategoria: 'todas' }];

    if (categoria !== 'todas') {
      const cat = categorias.find(c => c.id === categoria);
      if (cat) {
        ruta.push({ nombre: cat.nombre, categoria: cat.id, subcategoria: 'todas' });
      }

      if (subcategoria !== 'todas') {
        ruta.push({ nombre: subcategoria, categoria, subcategoria });
      }
    }

    return ruta;
  }, [categoria, subcategoria]);

  const productosFiltrados = useMemo(() => {
    let filtrados = productos;

    if (busqueda.trim()) {
      const q = busqueda.toLowerCase();
      filtrados = filtrados.filter(p =>
        p.nombre.toLowerCase().includes(q) ||
        p.descripcion.toLowerCase().includes(q) ||
        p.laboratorio.toLowerCase().includes(q)
      );
    }

    if (categoria !== 'todas') {
      filtrados = filtrados.filter(p => p.categoria === categoria);
    }

    if (subcategoria !== 'todas') {
      filtrados = filtrados.filter(p => p.subcategoria === subcategoria);
    }

    return filtrados;
  }, [categoria, subcategoria, busqueda]);

  const cambiarCategoria = (catId) => {
    setCategoria(catId);
    setSubcategoria('todas');
  };

  const cambiarSubcategoria = (subId) => {
    setSubcategoria(subId);
  };

  const limpiarFiltros = () => {
    setCategoria('todas');
    setSubcategoria('todas');
    setBusqueda('');
  };

  return {
    categoria,
    subcategoria,
    busqueda,
    setBusqueda,
    breadcrumbs,
    productosFiltrados,
    cambiarCategoria,
    cambiarSubcategoria,
    limpiarFiltros,
  };
}
