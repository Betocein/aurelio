import { createContext, useContext, useReducer, useEffect } from 'react';

const AuthContext = createContext();

function authReducer(state, action) {
  switch (action.type) {
    case 'REGISTRAR':
    case 'LOGIN':
      return { ...state, user: action.user, pedidos: state.pedidos };
    case 'LOGOUT':
      return { ...state, user: null };
    case 'AGREGAR_PEDIDO':
      return { ...state, pedidos: [action.pedido, ...state.pedidos] };
    case 'SET_USER':
      return { ...state, user: action.user };
    default:
      return state;
  }
}

const initialState = { user: null, pedidos: [] };

function init() {
  try {
    const session = localStorage.getItem('farmacia_session');
    if (session) {
      const user = JSON.parse(session);
      const saved = localStorage.getItem('farmacia_auth');
      const pedidos = saved ? JSON.parse(saved).pedidos || [] : [];
      return { user, pedidos };
    }
    const saved = localStorage.getItem('farmacia_auth');
    return saved ? JSON.parse(saved) : initialState;
  } catch {
    return initialState;
  }
}

export function AuthProvider({ children }) {
  const [state, dispatch] = useReducer(authReducer, initialState, init);

  useEffect(() => {
    localStorage.setItem('farmacia_auth', JSON.stringify(state));
  }, [state]);

  const login = (email, password) => {
    const users = getUsers();
    const user = users.find((u) => u.email === email && u.password === password);
    if (!user) return false;
    const { password: _, ...safe } = user;
    localStorage.setItem('farmacia_session', JSON.stringify(safe));
    dispatch({ type: 'LOGIN', user: safe });
    return true;
  };

  const register = (data) => {
    const users = getUsers();
    if (users.find((u) => u.email === data.email)) return 'email_exists';
    const newUser = { id: Date.now(), ...data };
    users.push(newUser);
    localStorage.setItem('farmacia_users', JSON.stringify(users));
    const { password: _, ...safe } = newUser;
    localStorage.setItem('farmacia_session', JSON.stringify(safe));
    dispatch({ type: 'REGISTRAR', user: safe });
    return true;
  };

  const logout = () => {
    localStorage.removeItem('farmacia_session');
    dispatch({ type: 'LOGOUT' });
  };

  const agregarPedido = (pedido) => {
    dispatch({ type: 'AGREGAR_PEDIDO', pedido: { id: Date.now(), fecha: new Date().toLocaleDateString(), ...pedido } });
  };

  return (
    <AuthContext.Provider value={{ ...state, login, register, logout, agregarPedido }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth debe usarse dentro de AuthProvider');
  return ctx;
}

function getUsers() {
  try {
    return JSON.parse(localStorage.getItem('farmacia_users') || '[]');
  } catch {
    return [];
  }
}
