import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-col">
          <h4>Farmacia SaludPlus</h4>
          <p>Tu salud es nuestra prioridad. Más de 15 años cuidando de ti y tu familia.</p>
          <p className="footer-slogan">🩺 Calidad, confianza y bienestar</p>
        </div>
        <div className="footer-col">
          <h4>Enlaces Rápidos</h4>
          <a href="/">Inicio</a>
          <a href="/productos">Productos</a>
          <a href="/servicios">Servicios</a>
          <a href="/nosotros">Nosotros</a>
          <a href="/contacto">Contacto</a>
        </div>
        <div className="footer-col">
          <h4>Atención al Cliente</h4>
          <p>📞 (55) 1234-5678</p>
          <p>✉️ contacto@farmaciasaludplus.com</p>
          <p>🕐 Lun-Vie: 7AM-10PM</p>
          <p>🕐 Sáb: 8AM-9PM, Dom: 9AM-6PM</p>
        </div>
        <div className="footer-col">
          <h4>Síguenos</h4>
          <div className="footer-social">
            <a href="#">📘 Facebook</a>
            <a href="#">📸 Instagram</a>
            <a href="#">🐦 Twitter/X</a>
            <a href="#">📱 WhatsApp</a>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} Farmacia SaludPlus &mdash; Todos los derechos reservados</p>
      </div>
    </footer>
  );
}
