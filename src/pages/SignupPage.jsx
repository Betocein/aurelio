import { useState } from 'react';
import { registerUser } from '../services/api';
import './Pages.css';

export default function SignupPage() {
  const [form, setForm] = useState({ nombre: '', email: '', telefono: '', password: '', confirmar: '' });
  const [error, setError] = useState('');
  const [cargando, setCargando] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (form.password !== form.confirmar) {
      setError('Las contrasenas no coinciden.');
      return;
    }

    setCargando(true);

    try {
      const result = await registerUser({
        nombre: form.nombre,
        email: form.email,
        telefono: form.telefono,
        password: form.password,
      });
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
        <h1>Crear Cuenta</h1>
        <p>Registrate para guardar tus pedidos y agilizar tus compras</p>
      </div>

      <form className="auth-form" onSubmit={handleSubmit}>
        {error && <div className="auth-error">{error}</div>}

        <div className="form-group">
          <label htmlFor="reg-nombre">Nombre completo</label>
          <input id="reg-nombre" name="nombre" type="text" placeholder="Tu nombre" value={form.nombre} onChange={handleChange} required disabled={cargando} />
        </div>

        <div className="form-group">
          <label htmlFor="reg-email">Correo electronico</label>
          <input id="reg-email" name="email" type="email" placeholder="tu@correo.com" value={form.email} onChange={handleChange} required disabled={cargando} />
        </div>

        <div className="form-group">
          <label htmlFor="reg-telefono">Telefono</label>
          <input id="reg-telefono" name="telefono" type="tel" placeholder="(55) 1234-5678" value={form.telefono} onChange={handleChange} disabled={cargando} />
        </div>

        <div className="form-group">
          <label htmlFor="reg-password">Contrasena</label>
          <input id="reg-password" name="password" type="password" placeholder="Minimo 6 caracteres" value={form.password} onChange={handleChange} required disabled={cargando} />
        </div>

        <div className="form-group">
          <label htmlFor="reg-confirmar">Confirmar contrasena</label>
          <input id="reg-confirmar" name="confirmar" type="password" placeholder="Repite la contrasena" value={form.confirmar} onChange={handleChange} required disabled={cargando} />
        </div>

        <button type="submit" className="btn-submit" disabled={cargando}>
          {cargando ? 'Registrando...' : 'Crear Cuenta'}
        </button>

        <p className="auth-alt">
          Ya tienes cuenta? <a href="/login">Inicia sesion</a>
        </p>
      </form>
    </div>
  );
}
