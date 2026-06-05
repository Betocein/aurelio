import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import './Header.css';

const navLinks = [
  { path: '/', label: 'Inicio' },
  { path: '/productos', label: 'Productos' },
  { path: '/servicios', label: 'Servicios' },
  { path: '/nosotros', label: 'Nosotros' },
  { path: '/salud', label: 'Consejos de Salud' },
  { path: '/contacto', label: 'Contacto' },
];

export default function Header() {
  const { totalItems } = useCart();
  const { user } = useAuth();

  return (
    <header className="header">
      <div className="header-inner">
        <a href="/" className="header-logo">
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#2a9d8f" strokeWidth="2">
            <path d="M9 21V9l3-3 3 3v12M5 21h14" />
          </svg>
          <div>
            <h1>Farmacia <span>SaludPlus</span></h1>
            <p className="header-slogan">Tu salud es nuestra prioridad</p>
          </div>
        </a>

        <nav className="header-nav">
          {navLinks.map((link) => (
            <a key={link.path} href={link.path} className="header-nav-link">
              {link.label}
            </a>
          ))}
          <a href="/carrito" className="header-nav-link cart-link">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="9" cy="21" r="1" />
              <circle cx="20" cy="21" r="1" />
              <path d="M1 1h4l2.68 13.39a2 2 0 002 1.61h9.72a2 2 0 002-1.61L23 6H6" />
            </svg>
            {totalItems > 0 && <span className="cart-badge">{totalItems}</span>}
          </a>
          {user ? (
            <a href="/cuenta" className="header-nav-link user-link">{user.nombre}</a>
          ) : (
            <a href="/login" className="header-nav-link login-link">Iniciar Sesión</a>
          )}
        </nav>
      </div>
    </header>
  );
}
