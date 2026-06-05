import Carousel from '../components/Carousel';
import { productos } from '../data/productos';
import './Pages.css';

const servicios = [
  { icono: '🚚', titulo: 'Envío a Domicilio', descripcion: 'Entrega gratuita en compras mayores a $500. Recibe tus productos en la puerta de tu casa.' },
  { icono: '💊', titulo: 'Preparación de Recetas', descripcion: 'Surtimos tu receta médica de manera rápida y segura con medicamentos originales.' },
  { icono: '🩺', titulo: 'Toma de Presión', descripcion: 'Servicio gratuito de toma de presión arterial en todas nuestras sucursales.' },
  { icono: '⭐', titulo: 'Programa de Lealtad', descripcion: 'Acumula puntos con cada compra y canjéalos por productos y descuentos exclusivos.' },
];

export default function HomePage() {
  const destacados = productos.filter((p) => p.destacado).slice(0, 8);

  return (
    <div className="page">
      <Carousel />

      <section className="home-section">
        <h2 className="section-title">¿Por qué elegir SaludPlus?</h2>
        <div className="beneficios-grid">
          <div className="beneficio-card">
            <span className="beneficio-icon">✅</span>
            <h3>Productos Originales</h3>
            <p>Trabajamos directamente con laboratorios y distribuidores autorizados para garantizar la autenticidad de cada producto.</p>
          </div>
          <div className="beneficio-card">
            <span className="beneficio-icon">💰</span>
            <h3>Mejores Precios</h3>
            <p>Ofrecemos precios competitivos en todo nuestro catálogo con promociones semanales y descuentos por volumen.</p>
          </div>
          <div className="beneficio-card">
            <span className="beneficio-icon">👩‍⚕️</span>
            <h3>Asesoría Farmacéutica</h3>
            <p>Nuestro equipo de farmacéuticos está siempre disponible para resolver tus dudas y recomendarte el mejor tratamiento.</p>
          </div>
          <div className="beneficio-card">
            <span className="beneficio-icon">⏰</span>
            <h3>Atención Rápida</h3>
            <p>Procesamos tu pedido en minutos. Servicio exprés con entrega en menos de 2 horas en la zona metropolitana.</p>
          </div>
        </div>
      </section>

      <section className="home-section">
        <h2 className="section-title">Productos Destacados</h2>
        <div className="destacados-grid">
          {destacados.map((p) => (
            <div key={p.id} className="destacado-card">
              <div className="destacado-img">
                <svg viewBox="0 0 24 24" fill="none" stroke="#ccc" strokeWidth="1.5">
                  <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M17 8l-5-5m0 0L7 8m5-5v12" />
                </svg>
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
          <h2>¿Listo para cuidar tu salud?</h2>
          <p>Visita nuestra tienda en línea y descubre todo lo que tenemos para ti.</p>
          <a href="/productos" className="cta-btn">Ver Productos</a>
        </div>
      </section>
    </div>
  );
}
