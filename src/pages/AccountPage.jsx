import { useAuth } from '../context/AuthContext';
import './Pages.css';

export default function AccountPage() {
  const { user, pedidos, logout } = useAuth();

  if (!user) {
    return (
      <div className="page auth-page">
        <div className="page-hero">
          <h1>Mi Cuenta</h1>
          <p>Debes iniciar sesión para ver tu perfil.</p>
          <a href="/login" className="cta-btn" style={{ display: 'inline-block', marginTop: 12 }}>
            Iniciar Sesión
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="page account-page">
      <div className="page-hero">
        <h1>Mi Cuenta</h1>
        <p>Bienvenido, {user.nombre}</p>
      </div>

      <div className="account-grid">
        <div className="account-card">
          <h3>👤 Mis Datos</h3>
          <p><strong>Nombre:</strong> {user.nombre}</p>
          <p><strong>Email:</strong> {user.email}</p>
          {user.telefono && <p><strong>Teléfono:</strong> {user.telefono}</p>}
        </div>

        <div className="account-card">
          <h3>📊 Resumen</h3>
          <p><strong>Pedidos realizados:</strong> {pedidos.length}</p>
          <p><strong>Miembro desde:</strong> {user.id ? new Date(user.id).toLocaleDateString() : 'Hoy'}</p>
        </div>
      </div>

      <div className="account-pedidos">
        <h2>Mis Pedidos</h2>
        {pedidos.length === 0 ? (
          <p className="account-empty">No has realizado ningún pedido aún.</p>
        ) : (
          <div className="pedidos-list">
            {pedidos.map((p) => (
              <div key={p.id} className="pedido-card">
                <div className="pedido-header">
                  <span className="pedido-id">Pedido #{p.id}</span>
                  <span className="pedido-fecha">{p.fecha}</span>
                  <span className="pedido-total">${p.total.toFixed(2)}</span>
                </div>
                <div className="pedido-body">
                  <p><strong>Método de pago:</strong> {p.metodoPago}</p>
                  <p><strong>Dirección:</strong> {p.direccion?.calle} {p.direccion?.numero}, {p.direccion?.colonia}, {p.direccion?.ciudad}</p>
                  <details>
                    <summary>Ver productos ({p.items?.length})</summary>
                    <ul className="pedido-items">
                      {p.items?.map((item, i) => (
                        <li key={i}>
                          {item.nombre} x{item.cantidad} — ${(item.precio * item.cantidad).toFixed(2)}
                        </li>
                      ))}
                    </ul>
                  </details>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="account-logout">
        <button className="btn-submit" style={{ background: '#e76f51', maxWidth: 300, margin: '0 auto' }} onClick={logout}>
          Cerrar Sesión
        </button>
      </div>
    </div>
  );
}
