import { useLocation } from 'react-router-dom';
import './Pages.css';

export default function NotFoundPage() {
  const location = useLocation();

  return (
    <div className="page not-found-page" style={{ textAlign: 'center', padding: '80px 20px' }}>
      <div style={{ marginBottom: 16 }}>
        <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#ccc" strokeWidth="1.5">
          <circle cx="11" cy="11" r="8" />
          <path d="M21 21l-4.35-4.35" />
          <line x1="8" y1="11" x2="14" y2="11" />
        </svg>
      </div>
      <h1 style={{ fontSize: 28, color: '#264653', margin: '0 0 8px' }}>Pagina no encontrada</h1>
      <p style={{ fontSize: 15, color: '#888', margin: '0 0 24px' }}>
        La ruta <strong>{location.pathname}</strong> no existe.
      </p>
      <a
        href="/"
        style={{
          display: 'inline-block',
          background: '#2a9d8f',
          color: '#fff',
          padding: '10px 28px',
          borderRadius: 24,
          textDecoration: 'none',
          fontWeight: 700,
        }}
      >
        Volver al Inicio
      </a>
    </div>
  );
}
