import { createContext, useContext, useReducer, useEffect } from 'react';

const CartContext = createContext();

function cartReducer(state, action) {
  switch (action.type) {
    case 'AGREGAR': {
      const existente = state.items.find((i) => i.id === action.producto.id);
      if (existente) {
        return {
          ...state,
          items: state.items.map((i) =>
            i.id === action.producto.id ? { ...i, cantidad: i.cantidad + 1 } : i
          ),
        };
      }
      return { ...state, items: [...state.items, { ...action.producto, cantidad: 1 }] };
    }
    case 'QUITAR':
      return { ...state, items: state.items.filter((i) => i.id !== action.id) };
    case 'ACTUALIZAR_CANTIDAD':
      return {
        ...state,
        items: state.items.map((i) =>
          i.id === action.id ? { ...i, cantidad: Math.max(1, action.cantidad) } : i
        ),
      };
    case 'VACIAR':
      return { ...state, items: [] };
    case 'SET_PAGO':
      return { ...state, metodoPago: action.metodo };
    case 'SET_DIRECCION':
      return { ...state, ...action.direccion };
    case 'LIMPIAR_CHECKOUT':
      return { ...state, metodoPago: '', calle: '', numero: '', colonia: '', ciudad: '', cp: '', indicaciones: '' };
    default:
      return state;
  }
}

const initialState = {
  items: [],
  metodoPago: '',
  calle: '',
  numero: '',
  colonia: '',
  ciudad: '',
  cp: '',
  indicaciones: '',
};

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(cartReducer, initialState, () => {
    try {
      const saved = localStorage.getItem('farmacia_cart');
      return saved ? JSON.parse(saved) : initialState;
    } catch {
      return initialState;
    }
  });

  useEffect(() => {
    localStorage.setItem('farmacia_cart', JSON.stringify(state));
  }, [state]);

  const totalItems = state.items.reduce((sum, i) => sum + i.cantidad, 0);
  const totalPrecio = state.items.reduce((sum, i) => sum + i.precio * i.cantidad, 0);

  return (
    <CartContext.Provider value={{ ...state, dispatch, totalItems, totalPrecio }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart debe usarse dentro de CartProvider');
  return ctx;
}
