// Filtros del catálogo a partir de los parámetros de la dirección.

import { CATEGORIES, normalize } from './catalog.js';
import { parseDecimal } from './validation.js';

export function parseFilters(params) {
  const get = (name) => (params.get(name) ?? '').trim().slice(0, 100);
  const cents = (name) => {
    const amount = parseDecimal(get(name));
    return amount === null ? null : Math.round(amount * 100);
  };

  return {
    q: get('q'),
    category: get('categoria'),
    province: get('provincia'),
    min: get('min'),
    max: get('max'),
    minCents: cents('min'),
    maxCents: cents('max'),
    order: get('orden'),
  };
}

// La lista de entrada debe venir ordenada de más reciente a más antiguo.
export function filterListings(listings, filters) {
  const words = normalize(filters.q);
  const found = listings.filter((listing) => {
    const searchable = normalize(
      [listing.title, listing.description, listing.specs, CATEGORIES[listing.category], listing.town].join(' '),
    );
    return (
      listing.status === 'disponible' &&
      searchable.includes(words) &&
      (!filters.category || listing.category === filters.category) &&
      (!filters.province || listing.province === filters.province) &&
      (filters.minCents === null || listing.priceCents >= filters.minCents) &&
      (filters.maxCents === null || listing.priceCents <= filters.maxCents)
    );
  });

  if (filters.order === 'precio-asc') found.sort((a, b) => a.priceCents - b.priceCents);
  if (filters.order === 'precio-desc') found.sort((a, b) => b.priceCents - a.priceCents);
  return found;
}
