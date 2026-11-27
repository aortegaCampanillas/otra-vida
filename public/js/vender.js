// Formulario de publicación: reduce las fotos y guarda el anuncio en este navegador.

import { showError, showErrors } from './lib/forms.js';
import { store } from './lib/store.js';
import { MAX_PHOTOS, validateListing } from './lib/validation.js';

// El navegador ofrece pocos megas de almacenamiento, así que las fotos se reducen bastante.
const MAX_CHARS = 200_000;

const form = document.querySelector('#publish');
const input = document.querySelector('#photos');
const previews = document.querySelector('#previews');
const formError = document.querySelector('#form-error');

let photos = Promise.resolve([]);

async function compress(file) {
  const bitmap = await createImageBitmap(file, { imageOrientation: 'from-image' });
  for (let side = 960; side >= 240; side = Math.round(side * 0.75)) {
    const scale = Math.min(1, side / Math.max(bitmap.width, bitmap.height));
    const canvas = document.createElement('canvas');
    canvas.width = Math.max(1, Math.round(bitmap.width * scale));
    canvas.height = Math.max(1, Math.round(bitmap.height * scale));
    const context = canvas.getContext('2d');
    context.fillStyle = '#fff';
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    const url = canvas.toDataURL('image/jpeg', 0.78);
    if (url.length <= MAX_CHARS) return url;
  }
  throw new Error('No se ha podido reducir la imagen.');
}

function reset(message) {
  showError(form, 'photos', message);
  input.value = '';
  photos = Promise.resolve([]);
}

input.addEventListener('change', () => {
  previews.replaceChildren();
  showError(form, 'photos');
  if (input.files.length > MAX_PHOTOS) {
    reset(`Elige como máximo ${MAX_PHOTOS} fotografías.`);
    return;
  }

  const selection = Promise.all([...input.files].map(compress));
  photos = selection;
  selection.then(
    (urls) => {
      if (photos !== selection) return;
      previews.replaceChildren(
        ...urls.map((url, i) => {
          const item = document.createElement('li');
          const image = new Image();
          image.src = url;
          image.alt = `Vista previa ${i + 1}`;
          item.append(image);
          return item;
        }),
      );
    },
    () => {
      if (photos !== selection) return;
      reset('No se ha podido leer alguna imagen. Usa fotos JPG, PNG o WebP.');
    },
  );
});

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  formError.textContent = '';

  const ready = await photos.catch(() => []);
  const { valid, data, errors } = validateListing(Object.fromEntries(new FormData(form)), ready);
  showErrors(form, errors);
  if (!valid) {
    formError.textContent = 'Revisa los campos marcados.';
    return;
  }

  try {
    const listing = store.add(data);
    location.assign(`/mi-anuncio/?id=${encodeURIComponent(listing.id)}&publicado=1`);
  } catch {
    formError.textContent =
      'Tu navegador no permite guardar el anuncio. Usa menos fotos, retira anuncios anteriores o revisa si el almacenamiento está bloqueado.';
  }
});

form.querySelector('button[type="submit"]').disabled = false;
