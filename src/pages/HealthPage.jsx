import './Pages.css';

const articulos = [
  {
    id: 1,
    fecha: '15 de Mayo, 2026',
    categoria: 'Cuidado General',
    titulo: '5 Consejos para Fortalecer tu Sistema Inmunológico',
    resumen: 'Descubre hábitos sencillos que puedes incorporar a tu rutina diaria para mantener tus defensas altas durante todo el año.',
    contenido: 'Mantener un sistema inmunológico fuerte es fundamental para prevenir enfermedades. Una dieta equilibrada rica en frutas y verduras, ejercicio regular, sueño adecuado de 7-8 horas, manejo del estrés y la suplementación con vitamina C y zinc son pilares clave para unas defensas óptimas.',
  },
  {
    id: 2,
    fecha: '8 de Mayo, 2026',
    categoria: 'Medicamentos',
    titulo: '¿Cuál es la Diferencia entre Medicamento Genérico y de Marca?',
    resumen: 'Te explicamos las diferencias clave, mitos y realidades sobre los medicamentos genéricos y de patente.',
    contenido: 'Los medicamentos genéricos contienen el mismo principio activo que los de marca y pasan por los mismos controles de calidad. La principal diferencia radica en el precio y en los excipientes. Ambos son igual de efectivos cuando cumplen con los estándares regulatorios.',
  },
  {
    id: 3,
    fecha: '1 de Mayo, 2026',
    categoria: 'Cuidado Personal',
    titulo: 'Rutina de Cuidado Facial para Principiantes',
    resumen: 'Aprende los pasos esenciales para mantener tu piel saludable y radiante con productos básicos de farmacia.',
    contenido: 'Una rutina facial básica consta de tres pasos: limpieza con un jabón suave, hidratación con una crema adecuada a tu tipo de piel, y protección solar diaria. Incorporar estos hábitos mejora visiblemente la salud de tu piel a corto y largo plazo.',
  },
  {
    id: 4,
    fecha: '24 de Abril, 2026',
    categoria: 'Bebés',
    titulo: 'Cuidados Esenciales para el Recién Nacido',
    resumen: 'Guía básica para padres primerizos sobre los cuidados fundamentales del bebé en sus primeros meses de vida.',
    contenido: 'Los primeros meses de un bebé requieren atención especial en áreas como la alimentación (leche materna o fórmula), la higiene (baño, cambio de pañal), el sueño seguro (boca arriba, sin objetos blandos) y las visitas regulares al pediatra para vacunación y control de crecimiento.',
  },
  {
    id: 5,
    fecha: '17 de Abril, 2026',
    categoria: 'Vitaminas',
    titulo: 'Guía Completa de Vitaminas y Minerales Esenciales',
    resumen: 'Conoce para qué sirve cada vitamina, en qué alimentos encontrarla y cuándo considerar un suplemento.',
    contenido: 'Las vitaminas A, C, D, E, K y las del complejo B, junto con minerales como hierro, calcio, zinc y magnesio, son esenciales para el funcionamiento del organismo. Una alimentación variada suele cubrir los requerimientos, pero ciertas etapas de la vida pueden requerir suplementación.',
  },
  {
    id: 6,
    fecha: '10 de Abril, 2026',
    categoria: 'Primeros Auxilios',
    titulo: 'Botiquín de Primeros Auxilios: ¿Qué Debe Contener?',
    resumen: 'Te decimos los elementos indispensables que debe tener tu botiquín casero para emergencias menores.',
    contenido: 'Todo botiquín debe incluir: vendas y gasas estériles, antisépticos (alcohol, yodo), curitas de diferentes tamaños, tijeras, pinzas, termómetro, analgésicos básicos, antihistamínicos, y un manual de primeros auxilios. Revisa las fechas de caducidad cada 6 meses.',
  },
];

export default function HealthPage() {
  return (
    <div className="page health-page">
      <div className="page-hero">
        <h1>Consejos de Salud</h1>
        <p>Artículos y recomendaciones para cuidar tu bienestar y el de tu familia</p>
      </div>

      <div className="articulos-grid">
        {articulos.map((a) => (
          <article key={a.id} className="articulo-card">
            <div className="articulo-meta">
              <span className="articulo-fecha">{a.fecha}</span>
              <span className="articulo-categoria">{a.categoria}</span>
            </div>
            <h2 className="articulo-titulo">{a.titulo}</h2>
            <p className="articulo-resumen">{a.resumen}</p>
            <details className="articulo-detalle">
              <summary>Leer más</summary>
              <p>{a.contenido}</p>
            </details>
          </article>
        ))}
      </div>
    </div>
  );
}
