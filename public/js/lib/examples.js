// Catálogo inicial (apartado 4 de las especificaciones).
// Los precios son los del documento; cantidades y ubicaciones son ficticias.

const DATA = [
  ['ladrillos', 'Ladrillos macizos reutilizados', 'ladrillos', 35, 'unidad', 500, 'Madrid', 'Getafe', 'bueno',
    'Ladrillos recuperados de una obra, en buen estado y aptos para volver a utilizarse.'],
  ['azulejos', 'Azulejos cerámicos', 'azulejos', 500, 'm2', 18, 'Valencia', 'Torrent', 'nuevo',
    'Azulejos sobrantes de una reforma. El anuncio incluye fotografías, medidas, modelo, cantidad y estado.'],
  ['madera', 'Tablas de madera', 'madera', 300, 'unidad', 40, 'Bizkaia', 'Barakaldo', 'bueno',
    'Tablas procedentes de excedentes de construcción, aprovechables para trabajos de carpintería u otros proyectos.'],
  ['puertas', 'Puertas interiores', 'puertas-ventanas', 3500, 'unidad', 4, 'Sevilla', 'Dos Hermanas', 'bueno',
    'Puertas retiradas durante una reforma. Se muestran sus medidas, fotografías y estado de conservación.'],
  ['ventanas', 'Ventanas de PVC', 'puertas-ventanas', 4500, 'unidad', 3, 'Barcelona', 'Sabadell', 'bueno',
    'Ventanas recuperadas. Se indican dimensiones, características y estado para comprobar si se adaptan a la obra.'],
  ['lavabos', 'Lavabos de baño', 'bano', 2000, 'unidad', 2, 'Zaragoza', 'Zaragoza', 'bueno',
    'Lavabos reutilizados, con información sobre medidas y posibles accesorios incluidos.'],
  ['cemento', 'Sacos de cemento sin abrir', 'cemento', 300, 'saco', 25, 'Málaga', 'Mijas', 'nuevo',
    'Sacos sobrantes, cerrados y almacenados correctamente. Se indica la fecha y la información necesaria para valorar su idoneidad.'],
  ['inodoros', 'Inodoros de cerámica', 'bano', 3000, 'unidad', 2, 'Murcia', 'Lorca', 'bueno',
    'Sanitarios recuperados, sin daños visibles. El anuncio detalla medidas, estado y accesorios disponibles.'],
];

export const EXAMPLES = DATA.map(
  ([id, title, category, priceCents, unit, quantity, province, town, condition, description]) => ({
    id,
    title,
    category,
    priceCents,
    unit,
    quantity,
    province,
    town,
    condition,
    description,
    specs: '',
    defects: 'Anuncio de ejemplo: aquí el vendedor describe los defectos conocidos.',
    negotiable: true,
    sellerName: 'Vendedor de ejemplo',
    contactEmail: '',
    contactPhone: '',
    pickup: 'Recogida a acordar con el vendedor.',
    transport: false,
    photos: [`/img/ejemplos/${id}.svg`],
    isExample: true,
    status: 'disponible',
  }),
);
