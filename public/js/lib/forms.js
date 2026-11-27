// Muestra los errores de validación junto a cada campo.

export function showError(form, name, message = '') {
  const box = form.querySelector(`[data-field="${name}"]`);
  if (!box) return;
  box.classList.toggle('invalid', Boolean(message));
  box.querySelector('.error').textContent = message;
  const control = box.querySelector('input, select, textarea');
  control.setAttribute('aria-invalid', String(Boolean(message)));
  control.setAttribute('aria-describedby', `${name}-error`);
}

export function showErrors(form, errors) {
  for (const box of form.querySelectorAll('[data-field]')) {
    showError(form, box.dataset.field, errors[box.dataset.field]);
  }
  form.querySelector('[aria-invalid="true"]')?.focus();
}
