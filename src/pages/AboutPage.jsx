import './Pages.css';

const equipo = [
  {
    iniciales: 'MG',
    color: '#2a9d8f',
    nombre: 'Dra. Maria Garcia',
    cargo: 'Directora General',
    desc: 'Farmaceutica con mas de 20 anos de experiencia en la industria.',
  },
  {
    iniciales: 'RM',
    color: '#457b9d',
    nombre: 'Dr. Roberto Martinez',
    cargo: 'Jefe de Farmacia',
    desc: 'Especialista en atencion farmaceutica y medicamentos controlados.',
  },
  {
    iniciales: 'AL',
    color: '#e76f51',
    nombre: 'Lic. Ana Lopez',
    cargo: 'Coordinadora de Calidad',
    desc: 'Encargada de garantizar la autenticidad y calidad de todos nuestros productos.',
  },
];

export default function AboutPage() {
  return (
    <div className="page about-page">
      <div className="page-hero">
        <h1>Quienes Somos</h1>
        <p>Conoce mas sobre Farmacia SaludPlus y nuestro compromiso con tu bienestar</p>
      </div>

      <section className="about-section">
        <div className="about-grid">
          <div className="about-text">
            <h2>Nuestra Historia</h2>
            <p>
              Farmacia SaludPlus nacio en 2010 con la vision de transformar la experiencia farmaceutica tradicional.
              Lo que comenzo como una pequena farmacia de barrio se ha convertido en una red de tiendas comprometidas
              con la salud y el bienestar de nuestra comunidad.
            </p>
            <p>
              A lo largo de mas de 15 anos, hemos atendido a miles de clientes, siempre con el mismo compromiso:
              ofrecer productos de calidad, atencion personalizada y precios justos.
            </p>
          </div>
          <div className="about-stats">
            <div className="stat-card">
              <span className="stat-number">15+</span>
              <span className="stat-label">Anos de experiencia</span>
            </div>
            <div className="stat-card">
              <span className="stat-number">12</span>
              <span className="stat-label">Sucursales</span>
            </div>
            <div className="stat-card">
              <span className="stat-number">50K+</span>
              <span className="stat-label">Clientes satisfechos</span>
            </div>
            <div className="stat-card">
              <span className="stat-number">500+</span>
              <span className="stat-label">Productos disponibles</span>
            </div>
          </div>
        </div>
      </section>

      <section className="about-section about-mision-vision">
        <div className="mv-card">
          <div className="mv-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#2a9d8f" strokeWidth="2">
              <path d="M12 2L2 7l10 5 10-5-10-5z" />
              <path d="M2 17l10 5 10-5" />
              <path d="M2 12l10 5 10-5" />
            </svg>
          </div>
          <h3>Mision</h3>
          <p>
            Proporcionar productos farmaceuticos y de cuidado personal de la mas alta calidad,
            con un servicio excepcional y asesoria profesional, contribuyendo al bienestar y
            calidad de vida de nuestra comunidad.
          </p>
        </div>
        <div className="mv-card">
          <div className="mv-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#2a9d8f" strokeWidth="2">
              <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
              <circle cx="12" cy="12" r="3" />
            </svg>
          </div>
          <h3>Vision</h3>
          <p>
            Ser la farmacia de referencia en el pais, reconocida por nuestra excelencia en el
            servicio, innovacion constante y compromiso genuino con la salud de nuestros clientes.
          </p>
        </div>
        <div className="mv-card">
          <div className="mv-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#2a9d8f" strokeWidth="2">
              <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" />
            </svg>
          </div>
          <h3>Valores</h3>
          <ul>
            <li><strong>Compromiso:</strong> con la salud y bienestar de nuestros clientes</li>
            <li><strong>Integridad:</strong> en cada producto y servicio que ofrecemos</li>
            <li><strong>Calidez:</strong> en la atencion y el servicio al cliente</li>
            <li><strong>Innovacion:</strong> para mejorar constantemente nuestra experiencia</li>
          </ul>
        </div>
      </section>

      <section className="about-section about-equipo">
        <h2>Nuestro Equipo</h2>
        <div className="equipo-grid">
          {equipo.map((m, i) => (
            <div key={i} className="equipo-card">
              <div className="equipo-avatar" style={{ backgroundColor: m.color }}>
                {m.iniciales}
              </div>
              <h3>{m.nombre}</h3>
              <span className="equipo-cargo">{m.cargo}</span>
              <p>{m.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
