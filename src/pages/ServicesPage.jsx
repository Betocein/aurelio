import './Pages.css';

const serviciosList = [
  {
    icono: '🚚',
    titulo: 'Envío a Domicilio',
    descripcion: 'Entregamos tus productos en la comodidad de tu hogar. El envío es gratuito para compras mayores a $500. Realizamos entregas en un radio de 15 km de cada sucursal.',
    detalles: ['Entrega en 24-48 hrs hábiles', 'Seguimiento de pedido en línea', 'Envío exprés disponible', 'Empaque discreto y seguro'],
  },
  {
    icono: '💊',
    titulo: 'Preparación de Recetas',
    descripcion: 'Surtimos recetas médicas de todas las especialidades con medicamentos originales y genéricos de calidad. Aceptamos recetas de instituciones públicas y privadas.',
    detalles: ['Medicamentos originales garantizados', 'Alternativas genéricas disponibles', 'Revisión farmacéutica incluida', 'Sistema de recordatorio de toma'],
  },
  {
    icono: '🩺',
    titulo: 'Toma de Presión y Salud',
    descripcion: 'Ofrecemos servicios básicos de monitoreo de salud en todas nuestras sucursales, realizados por personal capacitado.',
    detalles: ['Toma de presión arterial gratuita', 'Medición de glucosa', 'Asesoría nutricional básica', 'Control de peso y talla'],
  },
  {
    icono: '⭐',
    titulo: 'Programa de Lealtad',
    descripcion: 'Acumula puntos con cada compra y canjéalos por productos, descuentos y servicios exclusivos. Entre más compras, más beneficios obtienes.',
    detalles: ['1 punto por cada $10 gastados', 'Descuentos exclusivos para miembros', 'Promociones especiales mensuales', 'Acceso anticipado a ofertas'],
  },
  {
    icono: '📋',
    titulo: 'Consultoría Farmacéutica',
    descripcion: 'Nuestro equipo de farmacéuticos está disponible para resolver tus dudas sobre medicamentos, interacciones, dosis y efectos secundarios.',
    detalles: ['Consultas presenciales sin costo', 'Asesoría por WhatsApp', 'Revisión de interacciones medicamentosas', 'Recomendación de OTCs'],
  },
  {
    icono: '🎁',
    titulo: 'Pedidos Corporativos',
    descripcion: 'Ofrecemos servicios especiales para empresas: botiquines, convenios de descuento, pedidos al mayoreo y programas de salud ocupacional.',
    detalles: ['Descuentos por volumen', 'Facturación corporativa', 'Botiquines empresariales', 'Programas de bienestar laboral'],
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
