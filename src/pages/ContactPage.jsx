import './Pages.css';

export default function ContactPage() {
  return (
    <div className="page contact-page">
      <div className="page-hero">
        <h1>Contacto</h1>
        <p>Estamos aquí para ayudarte. Contáctanos por cualquiera de estos medios</p>
      </div>

      <div className="contact-grid">
        <div className="contact-info">
          <div className="contact-card">
            <span className="contact-icon">📍</span>
            <h3>Dirección</h3>
            <p>Av. Principal #123, Col. Centro<br />Ciudad de México, CP 06600</p>
          </div>
          <div className="contact-card">
            <span className="contact-icon">📞</span>
            <h3>Teléfono</h3>
            <p><a href="tel:+525512345678">(55) 1234-5678</a></p>
            <p><a href="tel:+525598765432">(55) 9876-5432</a></p>
          </div>
          <div className="contact-card">
            <span className="contact-icon">✉️</span>
            <h3>Correo Electrónico</h3>
            <p><a href="mailto:contacto@farmaciasaludplus.com">contacto@farmaciasaludplus.com</a></p>
          </div>
          <div className="contact-card">
            <span className="contact-icon">🕐</span>
            <h3>Horarios</h3>
            <p>Lunes a Viernes: 7:00 AM - 10:00 PM<br />Sábados: 8:00 AM - 9:00 PM<br />Domingos: 9:00 AM - 6:00 PM</p>
          </div>
        </div>

        <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
          <h2>Envíanos un mensaje</h2>
          <div className="form-group">
            <label htmlFor="nombre">Nombre completo</label>
            <input type="text" id="nombre" placeholder="Tu nombre" required />
          </div>
          <div className="form-group">
            <label htmlFor="email">Correo electrónico</label>
            <input type="email" id="email" placeholder="tu@correo.com" required />
          </div>
          <div className="form-group">
            <label htmlFor="telefono">Teléfono</label>
            <input type="tel" id="telefono" placeholder="(55) 1234-5678" />
          </div>
          <div className="form-group">
            <label htmlFor="asunto">Asunto</label>
            <select id="asunto">
              <option value="">Selecciona un asunto</option>
              <option value="consulta">Consulta general</option>
              <option value="pedido">Pedido y entregas</option>
              <option value="receta">Receta médica</option>
              <option value="reclamo">Reclamo o sugerencia</option>
              <option value="corporativo">Servicio corporativo</option>
            </select>
          </div>
          <div className="form-group">
            <label htmlFor="mensaje">Mensaje</label>
            <textarea id="mensaje" rows="5" placeholder="Escribe tu mensaje aquí..." required />
          </div>
          <button type="submit" className="btn-submit">Enviar Mensaje</button>
        </form>
      </div>

      <div className="contact-social">
        <h3>Síguenos en redes sociales</h3>
        <div className="social-links">
          <a href="#" className="social-link">📘 Facebook</a>
          <a href="#" className="social-link">📸 Instagram</a>
          <a href="#" className="social-link">🐦 Twitter/X</a>
          <a href="#" className="social-link">📱 WhatsApp</a>
        </div>
      </div>
    </div>
  );
}
