import { useState } from 'react';
import { loginUser } from '../services/api';
import './Pages.css';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [cargando, setCargando] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setCargando(true);

    try {
      const result = await loginUser({ email, password });
      if (result.ok) {
        localStorage.setItem('farmacia_session', JSON.stringify(result.data.user));
        window.location.href = '/';
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setCargando(false);
    }
  };

  return (
    <div className="page auth-page">
      <div className="page-hero">
        <h1>Iniciar Sesion</h1>
        <p>Accede a tu cuenta para gestionar tus pedidos</p>
      </div>

      <form className="auth-form" onSubmit={handleSubmit}>
        {error && <div className="auth-error">{error}</div>}

        <div className="form-group">
          <label htmlFor="login-email">Correo electronico</label>
          <input
            id="login-email"
            type="email"
            placeholder="tu@correo.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            disabled={cargando}
          />
        </div>

        <div className="form-group">
          <label htmlFor="login-password">Contrasena</label>
          <input
            id="login-password"
            type="password"
            placeholder="********"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            disabled={cargando}
          />
        </div>

        <button type="submit" className="btn-submit" disabled={cargando}>
          {cargando ? 'Iniciando sesion...' : 'Iniciar Sesion'}
        </button>

        <p className="auth-alt">
          No tienes cuenta? <a href="/registro">Registrate aqui</a>
        </p>
      </form>
    </div>
  );
}
