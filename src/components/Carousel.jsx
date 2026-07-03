import { useState, useEffect, useCallback } from 'react';
import './Carousel.css';

const slides = [
  {
    id: 1,
    titulo: 'Bienvenido a Farmacia SaludPlus',
    descripcion: 'Tu salud y bienestar son nuestra prioridad. Productos de calidad al mejor precio.',
    color: '#2a9d8f',
    icono: (
      <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5">
        <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
      </svg>
    ),
  },
  {
    id: 2,
    titulo: 'Grandes Descuentos en Vitaminas',
    descripcion: 'Aprovecha nuestras promociones en vitaminas y suplementos para toda la familia.',
    color: '#e76f51',
    icono: (
      <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5">
        <circle cx="12" cy="12" r="10" />
        <path d="M12 6v6l4 2" />
      </svg>
    ),
  },
  {
    id: 3,
    titulo: 'Cuidado Personal y Dermocosmetica',
    descripcion: 'Las mejores marcas en cuidado de la piel, higiene y bienestar personal.',
    color: '#457b9d',
    icono: (
      <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5">
        <path d="M12 2a3 3 0 00-3 3v7a3 3 0 006 0V5a3 3 0 00-3-3z" />
        <path d="M19 12v2a7 7 0 01-14 0v-2" />
      </svg>
    ),
  },
  {
    id: 4,
    titulo: 'Envio a Domicilio Gratis',
    descripcion: 'Recibe tus medicamentos y productos en la puerta de tu casa sin costo adicional.',
    color: '#e9c46a',
    icono: (
      <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5">
        <rect x="1" y="3" width="15" height="13" rx="2" />
        <polygon points="16 8 20 8 23 11 23 16 16 16 16 8" />
        <circle cx="5.5" cy="18.5" r="2.5" />
        <circle cx="18.5" cy="18.5" r="2.5" />
      </svg>
    ),
  },
];

export default function Carousel() {
  const [current, setCurrent] = useState(0);

  const next = useCallback(() => {
    setCurrent((prev) => (prev + 1) % slides.length);
  }, []);

  const prev = useCallback(() => {
    setCurrent((prev) => (prev - 1 + slides.length) % slides.length);
  }, []);

  useEffect(() => {
    const timer = setInterval(next, 5000);
    return () => clearInterval(timer);
  }, [next]);

  return (
    <div className="carousel">
      <div
        className="carousel-track"
        style={{ transform: `translateX(-${current * 100}%)` }}
      >
        {slides.map((slide) => (
          <div key={slide.id} className="carousel-slide" style={{ backgroundColor: slide.color }}>
            <div className="carousel-content">
              <span className="carousel-icon">{slide.icono}</span>
              <h2 className="carousel-titulo">{slide.titulo}</h2>
              <p className="carousel-descripcion">{slide.descripcion}</p>
            </div>
          </div>
        ))}
      </div>

      <button className="carousel-btn carousel-prev" onClick={prev} aria-label="Anterior">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M15 18l-6-6 6-6" /></svg>
      </button>
      <button className="carousel-btn carousel-next" onClick={next} aria-label="Siguiente">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M9 18l6-6-6-6" /></svg>
      </button>

      <div className="carousel-indicators">
        {slides.map((_, index) => (
          <button
            key={index}
            className={`carousel-dot ${index === current ? 'active' : ''}`}
            onClick={() => setCurrent(index)}
            aria-label={`Ir a slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
