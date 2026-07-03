import './Pages.css';

export default function ContactPage() {
  return (
    <div className="page contact-page">
      <div className="page-hero">
        <h1>Contacto</h1>
        <p>Estamos aqui para ayudarte. Contactanos por cualquiera de estos medios</p>
      </div>

      <div className="contact-grid">
        <div className="contact-info">
          <div className="contact-card">
            <div className="contact-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#2a9d8f" strokeWidth="2">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
            </div>
            <h3>Direccion</h3>
            <p>Av. Principal #123, Col. Centro<br />Ciudad de Mexico, CP 06600</p>
          </div>
          <div className="contact-card">
            <div className="contact-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#2a9d8f" strokeWidth="2">
                <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
              </svg>
            </div>
            <h3>Telefono</h3>
            <p><a href="tel:+525512345678">(55) 1234-5678</a></p>
            <p><a href="tel:+525598765432">(55) 9876-5432</a></p>
          </div>
          <div className="contact-card">
            <div className="contact-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#2a9d8f" strokeWidth="2">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                <polyline points="22,6 12,13 2,6" />
              </svg>
            </div>
            <h3>Correo Electronico</h3>
            <p><a href="mailto:contacto@farmaciasaludplus.com">contacto@farmaciasaludplus.com</a></p>
          </div>
          <div className="contact-card">
            <div className="contact-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#2a9d8f" strokeWidth="2">
                <circle cx="12" cy="12" r="10" />
                <polyline points="12 6 12 12 16 14" />
              </svg>
            </div>
            <h3>Horarios</h3>
            <p>Lunes a Viernes: 7:00 AM - 10:00 PM<br />Sabados: 8:00 AM - 9:00 PM<br />Domingos: 9:00 AM - 6:00 PM</p>
          </div>
        </div>

        <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
          <h2>Envia un mensaje</h2>
          <div className="form-group">
            <label htmlFor="nombre">Nombre completo</label>
            <input type="text" id="nombre" placeholder="Tu nombre" required />
          </div>
          <div className="form-group">
            <label htmlFor="email">Correo electronico</label>
            <input type="email" id="email" placeholder="tu@correo.com" required />
          </div>
          <div className="form-group">
            <label htmlFor="telefono">Telefono</label>
            <input type="tel" id="telefono" placeholder="(55) 1234-5678" />
          </div>
          <div className="form-group">
            <label htmlFor="asunto">Asunto</label>
            <select id="asunto">
              <option value="">Selecciona un asunto</option>
              <option value="consulta">Consulta general</option>
              <option value="pedido">Pedido y entregas</option>
              <option value="receta">Receta medica</option>
              <option value="reclamo">Reclamo o sugerencia</option>
              <option value="corporativo">Servicio corporativo</option>
            </select>
          </div>
          <div className="form-group">
            <label htmlFor="mensaje">Mensaje</label>
            <textarea id="mensaje" rows="5" placeholder="Escribe tu mensaje aqui..." required />
          </div>
          <button type="submit" className="btn-submit">Enviar Mensaje</button>
        </form>
      </div>

      <div className="contact-social">
        <h3>Redes sociales</h3>
        <div className="social-links">
          <a href="#" className="social-link">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"/></svg>
            Facebook
          </a>
          <a href="#" className="social-link">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="5"/><circle cx="17.5" cy="6.5" r="1.5"/></svg>
            Instagram
          </a>
          <a href="#" className="social-link">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/></svg>
            Twitter/X
          </a>
          <a href="#" className="social-link">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M21 11.5a8.38 8.38 0 01-.9 3.8 8.5 8.5 0 01-7.6 4.7 8.38 8.38 0 01-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 01-.9-3.8 8.5 8.5 0 014.7-7.6 8.38 8.38 0 013.8-.9h.5a8.48 8.48 0 018 8v.5z"/></svg>
            WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}
