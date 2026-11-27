// Ficha y gestión de un anuncio guardado en este navegador.

import { store } from './lib/store.js';
import { listingDetail } from './lib/views.js';

const params = new URLSearchParams(location.search);
const id = params.get('id');
const container = document.querySelector('#listing');
const manage = document.querySelector('#manage');
const missing = document.querySelector('#missing');
const status = document.querySelector('#status');
const toggle = document.querySelector('#toggle');
const formError = document.querySelector('#form-error');

function render() {
  const listing = store.find(id);
  missing.hidden = Boolean(listing);
  manage.hidden = !listing;
  container.innerHTML = listing ? String(listingDetail(listing)) : '';
  if (!listing) return;
  document.title = `${listing.title} · Otra Vida Construyendo`;
  toggle.textContent =
    listing.status === 'vendido' ? 'Volver a ponerlo disponible' : 'Marcar como vendido';
}

function change(action, message) {
  formError.textContent = '';
  try {
    action();
    render();
    status.textContent = message;
    status.hidden = false;
  } catch {
    formError.textContent = 'Tu navegador no ha permitido guardar el cambio.';
  }
}

toggle.addEventListener('click', () => {
  const sold = store.find(id)?.status === 'vendido';
  change(
    () => store.setStatus(id, sold ? 'disponible' : 'vendido'),
    sold ? 'El anuncio vuelve a estar disponible.' : 'Marcado como vendido: ya no aparece en el catálogo.',
  );
});

document.querySelector('#remove').addEventListener('click', () => {
  if (!confirm('¿Retirar el anuncio? Se borrará definitivamente.')) return;
  change(() => store.remove(id), 'Anuncio retirado.');
  missing.hidden = true;
});

render();
if (params.has('publicado') && store.find(id)) {
  status.textContent = 'Anuncio publicado en esta demostración. Solo tú puedes verlo, en este navegador.';
  status.hidden = false;
}
