// Formulario de contacto de demostración: valida los datos, pero no los envía.

import { showErrors } from './lib/forms.js';
import { validateMessage } from './lib/validation.js';

const form = document.querySelector('#contact');
const result = document.querySelector('#result');

if (new URLSearchParams(location.search).get('motivo') === 'incidencia') {
  form.elements.topic.value = 'incidencia';
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  result.hidden = true;
  const { valid, errors } = validateMessage(Object.fromEntries(new FormData(form)));
  showErrors(form, errors);
  if (!valid) return;
  form.reset();
  result.hidden = false;
  result.focus();
});

form.querySelector('button[type="submit"]').disabled = false;
