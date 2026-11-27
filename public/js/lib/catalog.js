// Valores fijos del catálogo y funciones de formato.

export const SITE_NAME = 'Otra Vida Construyendo';
export const SLOGAN = 'Cada material merece una segunda oportunidad';

export const CATEGORIES = {
  ladrillos: 'Ladrillos y bloques',
  azulejos: 'Azulejos y pavimentos',
  madera: 'Madera',
  'puertas-ventanas': 'Puertas y ventanas',
  bano: 'Baño y sanitarios',
  cemento: 'Cemento y áridos',
  instalaciones: 'Fontanería y electricidad',
  otros: 'Otros materiales',
};

export const CONDITIONS = {
  nuevo: 'Sobrante sin usar',
  'como-nuevo': 'Como nuevo',
  bueno: 'Buen estado',
  desperfectos: 'Con desperfectos',
};

export const UNITS = {
  unidad: 'unidad',
  saco: 'saco',
  m2: 'm²',
  lote: 'lote',
};

const UNIT_PLURALS = { unidad: 'unidades', saco: 'sacos', m2: 'm²', lote: 'lotes' };

export const PROVINCES = [
  'A Coruña', 'Álava', 'Albacete', 'Alicante', 'Almería', 'Asturias', 'Ávila', 'Badajoz',
  'Barcelona', 'Bizkaia', 'Burgos', 'Cáceres', 'Cádiz', 'Cantabria', 'Castellón', 'Ceuta',
  'Ciudad Real', 'Córdoba', 'Cuenca', 'Gipuzkoa', 'Girona', 'Granada', 'Guadalajara', 'Huelva',
  'Huesca', 'Illes Balears', 'Jaén', 'La Rioja', 'Las Palmas', 'León', 'Lleida', 'Lugo',
  'Madrid', 'Málaga', 'Melilla', 'Murcia', 'Navarra', 'Ourense', 'Palencia', 'Pontevedra',
  'Salamanca', 'Santa Cruz de Tenerife', 'Segovia', 'Sevilla', 'Soria', 'Tarragona', 'Teruel',
  'Toledo', 'Valencia', 'Valladolid', 'Zamora', 'Zaragoza',
];

const money = new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR' });
const number = new Intl.NumberFormat('es-ES', { maximumFractionDigits: 2 });
const date = new Intl.DateTimeFormat('es-ES', { dateStyle: 'long', timeZone: 'Europe/Madrid' });

export function formatPrice(cents, unit) {
  if (cents === 0) return 'Gratis';
  return `${money.format(cents / 100)} / ${UNITS[unit]}`;
}

export function formatQuantity(quantity, unit) {
  return `${number.format(quantity)} ${quantity === 1 ? UNITS[unit] : UNIT_PLURALS[unit]}`;
}

export const formatDate = (value) => date.format(new Date(value));

// Minúsculas y sin tildes, para que «ceramico» encuentre «cerámico».
export const normalize = (text) => text.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '');
