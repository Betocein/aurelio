import './Pages.css';

const serviciosList = [
  {
    icono: (
      <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#2a9d8f" strokeWidth="2">
        <rect x="1" y="3" width="15" height="13" rx="2" />
        <polygon points="16 8 20 8 23 11 23 16 16 16 16 8" />
        <circle cx="5.5" cy="18.5" r="2.5" />
        <circle cx="18.5" cy="18.5" r="2.5" />
      </svg>
    ),
    titulo: 'Envio a Domicilio',
    descripcion: 'Entregamos tus productos en la comodidad de tu hogar. El envio es gratuito para compras mayores a $500. Realizamos entregas en un radio de 15 km de cada sucursal.',
    detalles: ['Entrega en 24-48 hrs habiles', 'Seguimiento de pedido en linea', 'Envio express disponible', 'Empaque discreto y seguro'],
  },
  {
    icono: (
      <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#e76f51" strokeWidth="2">
        <circle cx="12" cy="12" r="10" />
        <path d="M12 6v6l4 2" />
      </svg>
    ),
    titulo: 'Preparacion de Recetas',
    descripcion: 'Surtimos recetas medicas de todas las especialidades con medicamentos originales y genericos de calidad. Aceptamos recetas de instituciones publicas y privadas.',
    detalles: ['Medicamentos originales garantizados', 'Alternativas genericas disponibles', 'Revision farmaceutica incluida', 'Sistema de recordatorio de toma'],
  },
  {
    icono: (
      <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#457b9d" strokeWidth="2">
        <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
      </svg>
    ),
    titulo: 'Toma de Presion y Salud',
    descripcion: 'Ofrecemos servicios basicos de monitoreo de salud en todas nuestras sucursales, realizados por personal capacitado.',
    detalles: ['Toma de presion arterial gratuita', 'Medicion de glucosa', 'Asesoria nutricional basica', 'Control de peso y talla'],
  },
  {
    icono: (
      <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#e9c46a" strokeWidth="2">
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
      </svg>
    ),
    titulo: 'Programa de Lealtad',
    descripcion: 'Acumula puntos con cada compra y canjealos por productos, descuentos y servicios exclusivos. Entre mas compras, mas beneficios obtienes.',
    detalles: ['1 punto por cada $10 gastados', 'Descuentos exclusivos para miembros', 'Promociones especiales mensuales', 'Acceso anticipado a ofertas'],
  },
  {
    icono: (
      <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#264653" strokeWidth="2">
        <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
        <polyline points="14 2 14 8 20 8" />
        <line x1="16" y1="13" x2="8" y2="13" />
        <line x1="16" y1="17" x2="8" y2="17" />
        <polyline points="10 9 9 9 8 9" />
      </svg>
    ),
    titulo: 'Consultoria Farmaceutica',
    descripcion: 'Nuestro equipo de farmaceuticos esta disponible para resolver tus dudas sobre medicamentos, interacciones, dosis y efectos secundarios.',
    detalles: ['Consultas presenciales sin costo', 'Asesoria por WhatsApp', 'Revision de interacciones medicamentosas', 'Recomendacion de OTCs'],
  },
  {
    icono: (
      <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#6c757d" strokeWidth="2">
        <rect x="2" y="3" width="20" height="14" rx="2" />
        <line x1="8" y1="21" x2="16" y2="21" />
        <line x1="12" y1="17" x2="12" y2="21" />
      </svg>
    ),
    titulo: 'Pedidos Corporativos',
    descripcion: 'Ofrecemos servicios especiales para empresas: botiquines, convenios de descuento, pedidos al mayoreo y programas de salud ocupacional.',
    detalles: ['Descuentos por volumen', 'Facturacion corporativa', 'Botiquines empresariales', 'Programas de bienestar laboral'],
  },
];

export default function ServicesPage() {
  return (
    <div className="page services-page">
      <div className="page-hero">
        <h1>Servicios</h1>
        <p>Todo lo que ofrecemos para cuidar de ti y tu familia</p>
      </div>

      <div className="servicios-list">
        {serviciosList.map((s, i) => (
          <div key={i} className="servicio-detalle">
            <div className="servicio-detalle-header">
              <span className="servicio-detalle-icono">{s.icono}</span>
              <h2>{s.titulo}</h2>
            </div>
            <p className="servicio-detalle-desc">{s.descripcion}</p>
            <ul className="servicio-detalle-lista">
              {s.detalles.map((d, j) => (
                <li key={j}>{d}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
