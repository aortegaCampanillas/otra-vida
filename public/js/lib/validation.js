// Validación de los formularios.

import { CATEGORIES, CONDITIONS, PROVINCES, UNITS } from './catalog.js';

export const MAX_PHOTOS = 4;
export const TOPICS = { duda: 'Tengo una duda', incidencia: 'Comunicar una incidencia' };

const EMAIL = /^[^\s@<>()",;:]+@[^\s@<>()",;:]+\.[^\s@<>()",;:]{2,}$/;
const PHONE = /^\+?[0-9 ]{9,20}$/;

const text = (value) => (typeof value === 'string' ? value.replace(/\r\n/g, '\n').trim() : '');
const has = (object, key) => Object.hasOwn(object, key);

// Acepta coma o punto decimal. Devuelve null si no es un número válido.
export function parseDecimal(value) {
  const raw = text(value);
  if (!/^\d{1,9}([.,]\d{1,2})?$/.test(raw)) return null;
  return Number(raw.replace(',', '.'));
}

function checker(input, errors) {
  return (field, label, { min = 0, max }) => {
    const value = text(input[field]);
    if (!value && min > 0) errors[field] = `Indica ${label}.`;
    else if (value.length < min) errors[field] = `Escribe al menos ${min} caracteres.`;
    else if (value.length > max) errors[field] = `Máximo ${max} caracteres.`;
    return value;
  };
}

export function validateListing(input, photos = []) {
  const errors = {};
  const field = checker(input, errors);

  const data = {
    title: field('title', 'el nombre del producto', { min: 4, max: 90 }),
    category: text(input.category),
    description: field('description', 'la descripción', { min: 20, max: 2000 }),
    specs: field('specs', 'las medidas', { max: 500 }),
    condition: text(input.condition),
    defects: field('defects', 'los defectos conocidos (o «Ninguno»)', { min: 2, max: 600 }),
    priceCents: null,
    unit: text(input.unit),
    quantity: parseDecimal(input.quantity),
    negotiable: input.negotiable === 'on',
    province: text(input.province),
    town: field('town', 'la localidad', { min: 2, max: 80 }),
    sellerName: field('sellerName', 'tu nombre o el de tu empresa', { min: 2, max: 80 }),
    contactEmail: field('contactEmail', 'el correo', { max: 120 }),
    contactPhone: field('contactPhone', 'el teléfono', { max: 20 }),
    pickup: field('pickup', 'las condiciones de recogida', { min: 5, max: 500 }),
    transport: input.transport === 'on',
    photos,
  };

  if (!has(CATEGORIES, data.category)) errors.category = 'Elige una categoría.';
  if (!has(CONDITIONS, data.condition)) errors.condition = 'Elige el estado de conservación.';
  if (!has(UNITS, data.unit)) errors.unit = 'Elige la unidad de venta.';
  if (!PROVINCES.includes(data.province)) errors.province = 'Elige una provincia.';

  const price = parseDecimal(input.price);
  if (price === null || price > 1_000_000) errors.price = 'Indica un precio válido, p. ej. 3,50.';
  else data.priceCents = Math.round(price * 100);

  if (data.quantity === null || data.quantity <= 0) {
    errors.quantity = 'Indica una cantidad mayor que cero.';
  }
  if (!data.contactEmail && !data.contactPhone) {
    errors.contactEmail = 'Indica un correo o un teléfono de contacto.';
  }
  if (data.contactEmail && !EMAIL.test(data.contactEmail)) {
    errors.contactEmail = 'El correo no es válido.';
  }
  if (data.contactPhone && !PHONE.test(data.contactPhone)) {
    errors.contactPhone = 'El teléfono no es válido (solo cifras, espacios y +).';
  }
  if (photos.length === 0) errors.photos = 'Añade al menos una fotografía real del material.';
  if (photos.length > MAX_PHOTOS) errors.photos = `Máximo ${MAX_PHOTOS} fotografías.`;

  return { data, errors, valid: Object.keys(errors).length === 0 };
}

export function validateMessage(input) {
  const errors = {};
  const field = checker(input, errors);
  field('name', 'tu nombre', { min: 2, max: 80 });
  const email = field('email', 'tu correo', { min: 5, max: 120 });
  field('body', 'el mensaje', { min: 10, max: 2000 });
  if (!errors.email && !EMAIL.test(email)) errors.email = 'El correo no es válido.';
  return { errors, valid: Object.keys(errors).length === 0 };
}
