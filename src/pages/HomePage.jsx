import Carousel from '../components/Carousel';
import { productos } from '../data/productos';
import './Pages.css';

const servicios = [
  {
    icono: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#2a9d8f" strokeWidth="2">
        <rect x="1" y="3" width="15" height="13" rx="2" />
        <polygon points="16 8 20 8 23 11 23 16 16 16 16 8" />
        <circle cx="5.5" cy="18.5" r="2.5" />
        <circle cx="18.5" cy="18.5" r="2.5" />
      </svg>
    ),
    titulo: 'Envio a Domicilio',
    descripcion: 'Entrega gratuita en compras mayores a $500. Recibe tus productos en la puerta de tu casa.',
  },
  {
    icono: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#e76f51" strokeWidth="2">
        <circle cx="12" cy="12" r="10" />
        <path d="M12 6v6l4 2" />
      </svg>
    ),
    titulo: 'Preparacion de Recetas',
    descripcion: 'Surtimos tu receta medica de manera rapida y segura con medicamentos originales.',
  },
  {
    icono: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#457b9d" strokeWidth="2">
        <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
      </svg>
    ),
    titulo: 'Toma de Presion',
    descripcion: 'Servicio gratuito de toma de presion arterial en todas nuestras sucursales.',
  },
  {
    icono: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#e9c46a" strokeWidth="2">
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
      </svg>
    ),
    titulo: 'Programa de Lealtad',
    descripcion: 'Acumula puntos con cada compra y canjealos por productos y descuentos exclusivos.',
  },
];

export default function HomePage() {
  const destacados = productos.filter((p) => p.destacado).slice(0, 8);

  return (
    <div className="page">
      <Carousel />

      <section className="home-section">
        <h2 className="section-title">Por que elegir SaludPlus?</h2>
        <div className="beneficios-grid">
          <div className="beneficio-card">
            <div className="beneficio-icon">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#2a9d8f" strokeWidth="2">
                <path d="M22 11.08V12a10 10 0 11-5.93-9.14" />
                <polyline points="22 4 12 14.01 9 11.01" />
              </svg>
            </div>
            <h3>Productos Originales</h3>
            <p>Trabajamos directamente con laboratorios y distribuidores autorizados para garantizar la autenticidad de cada producto.</p>
          </div>
          <div className="beneficio-card">
            <div className="beneficio-icon">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#2a9d8f" strokeWidth="2">
                <line x1="12" y1="1" x2="12" y2="23" />
                <path d="M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6" />
              </svg>
            </div>
            <h3>Mejores Precios</h3>
            <p>Ofrecemos precios competitivos en todo nuestro catalogo con promociones semanales y descuentos por volumen.</p>
          </div>
          <div className="beneficio-card">
            <div className="beneficio-icon">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#2a9d8f" strokeWidth="2">
                <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0016.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 002 8.5c0 2.3 1.5 4.05 3 5.5l7 7 7-7z" />
              </svg>
            </div>
            <h3>Asesoria Farmaceutica</h3>
            <p>Nuestro equipo de farmaceuticos esta siempre disponible para resolver tus dudas y recomendarte el mejor tratamiento.</p>
          </div>
          <div className="beneficio-card">
            <div className="beneficio-icon">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#2a9d8f" strokeWidth="2">
                <circle cx="12" cy="12" r="10" />
                <polyline points="12 6 12 12 16 14" />
              </svg>
            </div>
            <h3>Atencion Rapida</h3>
            <p>Procesamos tu pedido en minutos. Servicio express con entrega en menos de 2 horas en la zona metropolitana.</p>
          </div>
        </div>
      </section>

      <section className="home-section">
        <h2 className="section-title">Productos Destacados</h2>
        <div className="destacados-grid">
          {destacados.map((p) => (
            <div key={p.id} className="destacado-card">
              <div className="destacado-img">
                <img src={p.imagen} alt={p.nombre} loading="lazy" />
              </div>
              <div className="destacado-body">
                <span className="destacado-laboratorio">{p.laboratorio}</span>
                <h3>{p.nombre}</h3>
                <span className="destacado-precio">${p.precio.toFixed(2)}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="home-section home-servicios">
        <h2 className="section-title">Nuestros Servicios</h2>
        <div className="servicios-grid">
          {servicios.map((s, i) => (
            <div key={i} className="servicio-card">
              <span className="servicio-icon">{s.icono}</span>
              <h3>{s.titulo}</h3>
              <p>{s.descripcion}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="home-section home-cta">
        <div className="cta-content">
          <h2>Listo para cuidar tu salud?</h2>
          <p>Visita nuestra tienda en linea y descubre todo lo que tenemos para ti.</p>
          <a href="/productos" className="cta-btn">Ver Productos</a>
        </div>
      </section>
    </div>
  );
}
