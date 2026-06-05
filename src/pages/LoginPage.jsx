import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import './Pages.css';

export default function LoginPage() {
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    const ok = login(email, password);
    if (ok) {
      window.location.href = '/';
    } else {
      setError('Correo o contraseña incorrectos.');
    }
  };

  return (
    <div className="page auth-page">
      <div className="page-hero">
        <h1>Iniciar Sesión</h1>
        <p>Accede a tu cuenta para gestionar tus pedidos</p>
      </div>

      <form className="auth-form" onSubmit={handleSubmit}>
        {error && <div className="auth-error">{error}</div>}

        <div className="form-group">
          <label htmlFor="login-email">Correo electrónico</label>
          <input
            id="login-email"
            type="email"
            placeholder="tu@correo.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="login-password">Contraseña</label>
          <input
            id="login-password"
            type="password"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        <button type="submit" className="btn-submit">Iniciar Sesión</button>

        <p className="auth-alt">
          ¿No tienes cuenta? <a href="/registro">Regístrate aquí</a>
        </p>
      </form>
    </div>
  );
}
