import { useLocation } from 'react-router-dom';
import './Pages.css';

export default function NotFoundPage() {
  const location = useLocation();

  return (
    <div className="page not-found-page" style={{ textAlign: 'center', padding: '80px 20px' }}>
      <span style={{ fontSize: 64, display: 'block', marginBottom: 16 }}>🔍</span>
      <h1 style={{ fontSize: 28, color: '#264653', margin: '0 0 8px' }}>Página no encontrada</h1>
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
