// Aplica los filtros e incluye los anuncios guardados en este navegador.

import { EXAMPLES } from './lib/examples.js';
import { filterListings, parseFilters } from './lib/filters.js';
import { store } from './lib/store.js';
import { listingCard } from './lib/views.js';

const params = new URLSearchParams(location.search);
for (const control of document.querySelector('.filters').elements) {
  if (control.name && params.has(control.name)) control.value = params.get(control.name);
}

const found = filterListings([...store.all(), ...EXAMPLES], parseFilters(params));

document.querySelector('#results').textContent =
  `${found.length} ${found.length === 1 ? 'anuncio disponible' : 'anuncios disponibles'}`;
document.querySelector('#listings').innerHTML = found.map(listingCard).join('');
document.querySelector('#empty').hidden = found.length > 0;
