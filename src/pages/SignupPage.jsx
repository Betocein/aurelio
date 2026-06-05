import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import './Pages.css';

export default function SignupPage() {
  const { register } = useAuth();
  const [form, setForm] = useState({ nombre: '', email: '', telefono: '', password: '', confirmar: '' });
  const [error, setError] = useState('');

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (form.password.length < 6) {
      setError('La contraseña debe tener al menos 6 caracteres.');
      return;
    }
    if (form.password !== form.confirmar) {
      setError('Las contraseñas no coinciden.');
      return;
    }

    const result = register({ nombre: form.nombre, email: form.email, telefono: form.telefono, password: form.password });
    if (result === 'email_exists') {
      setError('Ya existe una cuenta con este correo.');
    } else {
      window.location.href = '/';
    }
  };

  return (
    <div className="page auth-page">
      <div className="page-hero">
        <h1>Crear Cuenta</h1>
        <p>Regístrate para guardar tus pedidos y agilizar tus compras</p>
      </div>

      <form className="auth-form" onSubmit={handleSubmit}>
        {error && <div className="auth-error">{error}</div>}

        <div className="form-group">
          <label htmlFor="reg-nombre">Nombre completo</label>
          <input id="reg-nombre" name="nombre" type="text" placeholder="Tu nombre" value={form.nombre} onChange={handleChange} required />
        </div>

        <div className="form-group">
          <label htmlFor="reg-email">Correo electrónico</label>
          <input id="reg-email" name="email" type="email" placeholder="tu@correo.com" value={form.email} onChange={handleChange} required />
        </div>

        <div className="form-group">
          <label htmlFor="reg-telefono">Teléfono</label>
          <input id="reg-telefono" name="telefono" type="tel" placeholder="(55) 1234-5678" value={form.telefono} onChange={handleChange} />
        </div>

        <div className="form-group">
          <label htmlFor="reg-password">Contraseña</label>
          <input id="reg-password" name="password" type="password" placeholder="Mínimo 6 caracteres" value={form.password} onChange={handleChange} required />
        </div>

        <div className="form-group">
          <label htmlFor="reg-confirmar">Confirmar contraseña</label>
          <input id="reg-confirmar" name="confirmar" type="password" placeholder="Repite la contraseña" value={form.confirmar} onChange={handleChange} required />
        </div>

        <button type="submit" className="btn-submit">Crear Cuenta</button>

        <p className="auth-alt">
          ¿Ya tienes cuenta? <a href="/login">Inicia sesión</a>
        </p>
      </form>
    </div>
  );
}
