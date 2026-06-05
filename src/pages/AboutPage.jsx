import './Pages.css';

export default function AboutPage() {
  return (
    <div className="page about-page">
      <div className="page-hero">
        <h1>Quiénes Somos</h1>
        <p>Conoce más sobre Farmacia SaludPlus y nuestro compromiso con tu bienestar</p>
      </div>

      <section className="about-section">
        <div className="about-grid">
          <div className="about-text">
            <h2>Nuestra Historia</h2>
            <p>
              Farmacia SaludPlus nació en 2010 con la visión de transformar la experiencia farmacéutica tradicional.
              Lo que comenzó como una pequeña farmacia de barrio se ha convertido en una red de tiendas comprometidas
              con la salud y el bienestar de nuestra comunidad.
            </p>
            <p>
              A lo largo de más de 15 años, hemos atendido a miles de clientes, siempre con el mismo compromiso:
              ofrecer productos de calidad, atención personalizada y precios justos.
            </p>
          </div>
          <div className="about-stats">
            <div className="stat-card">
              <span className="stat-number">15+</span>
              <span className="stat-label">Años de experiencia</span>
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
          <h3>Misión</h3>
          <p>
            Proporcionar productos farmacéuticos y de cuidado personal de la más alta calidad,
            con un servicio excepcional y asesoría profesional, contribuyendo al bienestar y
            calidad de vida de nuestra comunidad.
          </p>
        </div>
        <div className="mv-card">
          <h3>Visión</h3>
          <p>
            Ser la farmacia de referencia en el país, reconocida por nuestra excelencia en el
            servicio, innovación constante y compromiso genuino con la salud de nuestros clientes.
          </p>
        </div>
        <div className="mv-card">
          <h3>Valores</h3>
          <ul>
            <li><strong>Compromiso:</strong> con la salud y bienestar de nuestros clientes</li>
            <li><strong>Integridad:</strong> en cada producto y servicio que ofrecemos</li>
            <li><strong>Calidez:</strong> en la atención y el servicio al cliente</li>
            <li><strong>Innovación:</strong> para mejorar constantemente nuestra experiencia</li>
          </ul>
        </div>
      </section>

      <section className="about-section about-equipo">
        <h2>Nuestro Equipo</h2>
        <div className="equipo-grid">
          <div className="equipo-card">
            <div className="equipo-avatar">👩‍⚕️</div>
            <h3>Dra. María García</h3>
            <span>Directora General</span>
            <p>Farmacéutica con más de 20 años de experiencia en la industria.</p>
          </div>
          <div className="equipo-card">
            <div className="equipo-avatar">👨‍⚕️</div>
            <h3>Dr. Roberto Martínez</h3>
            <span>Jefe de Farmacia</span>
            <p>Especialista en atención farmacéutica y medicamentos controlados.</p>
          </div>
          <div className="equipo-card">
            <div className="equipo-avatar">👩‍🔬</div>
            <h3>Lic. Ana López</h3>
            <span>Coordinadora de Calidad</span>
            <p>Encargada de garantizar la autenticidad y calidad de todos nuestros productos.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
