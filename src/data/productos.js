export const categorias = [
  { id: 'medicamentos', nombre: 'Medicamentos', subcategorias: ['Analgésicos', 'Antiinflamatorios', 'Antialérgicos', 'Antibióticos', 'Digestivos'] },
  { id: 'cuidado-personal', nombre: 'Cuidado Personal', subcategorias: ['Higiene Bucal', 'Cuidado Capilar', 'Cuidado de la Piel', 'Desodorantes', 'Jabonería'] },
  { id: 'vitaminas', nombre: 'Vitaminas y Suplementos', subcategorias: ['Multivitamínicos', 'Vitamina C', 'Complejo B', 'Calcio y Minerales', 'Suplementos Deportivos'] },
  { id: 'dermocosmetica', nombre: 'Dermocosmética', subcategorias: ['Rostro', 'Corporal', 'Solar', 'Antiedad', 'Labios'] },
  { id: 'bebes', nombre: 'Bebés y Mamás', subcategorias: ['Pañales', 'Alimentación', 'Cuidado del Bebé', 'Mamás', 'Juguetes'] },
  { id: 'primeros-auxilios', nombre: 'Primeros Auxilios', subcategorias: ['Vendas y Gasas', 'Antisépticos', 'Cicatrización', 'Instrumentos'] },
];

export const productos = [
  // Medicamentos - Analgésicos
  { id: 1, nombre: 'Paracetamol 500mg', descripcion: 'Analgésico y antipirético para el alivio del dolor leve a moderado.', precio: 45.00, imagen: '', laboratorio: 'Genfar', categoria: 'medicamentos', subcategoria: 'Analgésicos', requiereReceta: false, destacado: true },
  { id: 2, nombre: 'Ibuprofeno 400mg', descripcion: 'Antiinflamatorio no esteroideo para dolores musculares y fiebre.', precio: 52.00, imagen: '', laboratorio: 'MK', categoria: 'medicamentos', subcategoria: 'Analgésicos', requiereReceta: false, destacado: true },
  { id: 3, nombre: 'Naproxeno Sódico 550mg', descripcion: 'Antiinflamatorio para dolores articulares y musculares intensos.', precio: 89.00, imagen: '', laboratorio: 'Bago', categoria: 'medicamentos', subcategoria: 'Analgésicos', requiereReceta: false, destacado: false },

  // Medicamentos - Antiinflamatorios
  { id: 4, nombre: 'Diclofenaco 100mg', descripcion: 'Antiinflamatorio para artritis y dolores reumáticos.', precio: 38.00, imagen: '', laboratorio: 'Teva', categoria: 'medicamentos', subcategoria: 'Antiinflamatorios', requiereReceta: true, destacado: false },
  { id: 5, nombre: 'Ketorolaco 10mg', descripcion: 'Antiinflamatorio potente para dolor agudo.', precio: 65.00, imagen: '', laboratorio: 'Armstrong', categoria: 'medicamentos', subcategoria: 'Antiinflamatorios', requiereReceta: true, destacado: false },

  // Medicamentos - Antialérgicos
  { id: 6, nombre: 'Loratadina 10mg', descripcion: 'Antihistamínico para alergias estacionales y rinitis.', precio: 42.00, imagen: '', laboratorio: 'Bayer', categoria: 'medicamentos', subcategoria: 'Antialérgicos', requiereReceta: false, destacado: true },
  { id: 7, nombre: 'Cetirizina 10mg', descripcion: 'Antialérgico de acción rápida para síntomas alérgicos.', precio: 39.00, imagen: '', laboratorio: 'GSK', categoria: 'medicamentos', subcategoria: 'Antialérgicos', requiereReceta: false, destacado: false },

  // Medicamentos - Digestivos
  { id: 8, nombre: 'Omeprazol 20mg', descripcion: 'Protector gástrico para acidez y reflujo.', precio: 55.00, imagen: '', laboratorio: 'Genfar', categoria: 'medicamentos', subcategoria: 'Digestivos', requiereReceta: false, destacado: true },
  { id: 9, nombre: 'Ranitidina 150mg', descripcion: 'Antiulceroso para el tratamiento de úlceras gástricas.', precio: 48.00, imagen: '', laboratorio: 'MK', categoria: 'medicamentos', subcategoria: 'Digestivos', requiereReceta: false, destacado: false },

  // Cuidado Personal - Higiene Bucal
  { id: 10, nombre: 'Pasta Dental Colgate Total 12', descripcion: 'Protección completa contra caries, placa y sarro.', precio: 35.00, imagen: '', laboratorio: 'Colgate', categoria: 'cuidado-personal', subcategoria: 'Higiene Bucal', requiereReceta: false, destacado: true },
  { id: 11, nombre: 'Enjuague Bucal Listerine Fresh Burst', descripcion: 'Antiséptico bucal que elimina gérmenes y bacterias.', precio: 42.00, imagen: '', laboratorio: 'Listerine', categoria: 'cuidado-personal', subcategoria: 'Higiene Bucal', requiereReceta: false, destacado: false },
  { id: 12, nombre: 'Cepillo Dental Oral-B', descripcion: 'Cepillo de cerdas suaves para limpieza profunda.', precio: 28.00, imagen: '', laboratorio: 'Oral-B', categoria: 'cuidado-personal', subcategoria: 'Higiene Bucal', requiereReceta: false, destacado: false },

  // Cuidado Personal - Cuidado Capilar
  { id: 13, nombre: 'Shampoo Pantene Pro-V', descripcion: 'Shampoo reparador para cabello dañado.', precio: 65.00, imagen: '', laboratorio: 'Pantene', categoria: 'cuidado-personal', subcategoria: 'Cuidado Capilar', requiereReceta: false, destacado: false },
  { id: 14, nombre: 'Acondicionador Head & Shoulders', descripcion: 'Acondicionador anticaspa con cuidado suave.', precio: 68.00, imagen: '', laboratorio: 'Head & Shoulders', categoria: 'cuidado-personal', subcategoria: 'Cuidado Capilar', requiereReceta: false, destacado: false },

  // Vitaminas y Suplementos
  { id: 15, nombre: 'Vitamina C 1000mg Efervescente', descripcion: 'Refuerza el sistema inmunológico y combate el cansancio.', precio: 78.00, imagen: '', laboratorio: 'Redoxon', categoria: 'vitaminas', subcategoria: 'Vitamina C', requiereReceta: false, destacado: true },
  { id: 16, nombre: 'Complejo B Centrum', descripcion: 'Suplemento con todas las vitaminas del complejo B.', precio: 95.00, imagen: '', laboratorio: 'Centrum', categoria: 'vitaminas', subcategoria: 'Complejo B', requiereReceta: false, destacado: true },
  { id: 17, nombre: 'Multivitamínico Pharmaton', descripcion: 'Multivitamínico con minerales para energía diaria.', precio: 120.00, imagen: '', laboratorio: 'Pharmaton', categoria: 'vitaminas', subcategoria: 'Multivitamínicos', requiereReceta: false, destacado: false },
  { id: 18, nombre: 'Calcio + Vitamina D', descripcion: 'Suplemento de calcio con vitamina D para huesos fuertes.', precio: 88.00, imagen: '', laboratorio: 'Caltrate', categoria: 'vitaminas', subcategoria: 'Calcio y Minerales', requiereReceta: false, destacado: false },
  { id: 19, nombre: 'Whey Protein Isopure', descripcion: 'Proteína de suero para recuperación muscular.', precio: 450.00, imagen: '', laboratorio: 'Isopure', categoria: 'vitaminas', subcategoria: 'Suplementos Deportivos', requiereReceta: false, destacado: false },

  // Dermocosmética
  { id: 20, nombre: 'Crema Hidratante Cerave', descripcion: 'Crema facial hidratante con ácido hialurónico.', precio: 185.00, imagen: '', laboratorio: 'Cerave', categoria: 'dermocosmetica', subcategoria: 'Rostro', requiereReceta: false, destacado: true },
  { id: 21, nombre: 'Protector Solar Eucerin SPF50', descripcion: 'Protección solar alta para piel sensible.', precio: 220.00, imagen: '', laboratorio: 'Eucerin', categoria: 'dermocosmetica', subcategoria: 'Solar', requiereReceta: false, destacado: true },
  { id: 22, nombre: 'Crema Antiedad La Roche-Posay', descripcion: 'Crema reductora de arrugas con retinol.', precio: 350.00, imagen: '', laboratorio: 'La Roche-Posay', categoria: 'dermocosmetica', subcategoria: 'Antiedad', requiereReceta: false, destacado: false },
  { id: 23, nombre: 'Bálsamo Labial Carmex', descripcion: 'Protección y reparación para labios agrietados.', precio: 25.00, imagen: '', laboratorio: 'Carmex', categoria: 'dermocosmetica', subcategoria: 'Labios', requiereReceta: false, destacado: false },

  // Bebés y Mamás
  { id: 24, nombre: 'Pañales Huggies Supreme', descripcion: 'Pañales ultraabsorbentes para recién nacidos.', precio: 185.00, imagen: '', laboratorio: 'Huggies', categoria: 'bebes', subcategoria: 'Pañales', requiereReceta: false, destacado: true },
  { id: 25, nombre: 'Fórmula Enfamil Premium', descripcion: 'Leche de fórmula para bebés de 0 a 6 meses.', precio: 320.00, imagen: '', laboratorio: 'Enfamil', categoria: 'bebes', subcategoria: 'Alimentación', requiereReceta: false, destacado: true },
  { id: 26, nombre: 'Toallitas Húmedas Johnson\'s', descripcion: 'Toallitas suaves para la limpieza del bebé.', precio: 42.00, imagen: '', laboratorio: 'Johnson\'s', categoria: 'bebes', subcategoria: 'Cuidado del Bebé', requiereReceta: false, destacado: false },
  { id: 27, nombre: 'Crema Anti-estrías', descripcion: 'Crema preventiva de estrías para embarazadas.', precio: 165.00, imagen: '', laboratorio: 'Mustela', categoria: 'bebes', subcategoria: 'Mamás', requiereReceta: false, destacado: false },

  // Primeros Auxilios
  { id: 28, nombre: 'Venda Elástica 5cm', descripcion: 'Venda de sujeción para lesiones y esguinces.', precio: 18.00, imagen: '', laboratorio: 'Botica', categoria: 'primeros-auxilios', subcategoria: 'Vendas y Gasas', requiereReceta: false, destacado: false },
  { id: 29, nombre: 'Gasas Estériles 10x10', descripcion: 'Gasas estériles para curación de heridas.', precio: 15.00, imagen: '', laboratorio: 'Botica', categoria: 'primeros-auxilios', subcategoria: 'Vendas y Gasas', requiereReceta: false, destacado: true },
  { id: 30, nombre: 'Alcohol Isopropílico 500ml', descripcion: 'Antiséptico para limpieza y desinfección.', precio: 32.00, imagen: '', laboratorio: 'Botica', categoria: 'primeros-auxilios', subcategoria: 'Antisépticos', requiereReceta: false, destacado: false },
  { id: 31, nombre: 'Curitas Caja 50 pzs', descripcion: 'Apósitos adhesivos para protección de heridas pequeñas.', precio: 25.00, imagen: '', laboratorio: 'Nexcare', categoria: 'primeros-auxilios', subcategoria: 'Cicatrización', requiereReceta: false, destacado: false },
  { id: 32, nombre: 'Termómetro Digital', descripcion: 'Termómetro digital de punta flexible para toda la familia.', precio: 95.00, imagen: '', laboratorio: 'Omron', categoria: 'primeros-auxilios', subcategoria: 'Instrumentos', requiereReceta: false, destacado: false },
];
