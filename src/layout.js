import { SITE_NAME, SLOGAN } from '../public/js/lib/catalog.js';
import { html } from '../public/js/lib/html.js';
import { TRUST_NOTICE } from '../public/js/lib/views.js';

const NAV = [
  ['inicio', '/', 'Inicio'],
  ['catalogo', '/catalogo/', 'Comprar'],
  ['vender', '/vender/', 'Vender materiales'],
  ['como', '/como-funciona/', 'Cómo funciona'],
  ['nosotros', '/sobre-nosotros/', 'Sobre nosotros'],
  ['contacto', '/contacto/', 'Contacto / Ayuda'],
];

export function layout({ title, active = '', script = '', noindex = false, body }) {
  return html`<!doctype html>
<html lang="es">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${title ? `${title} · ${SITE_NAME}` : `${SITE_NAME} · ${SLOGAN}`}</title>
  <meta name="description" content="Compra y vende materiales de construcción reutilizados. ${SLOGAN}.">
  <meta name="theme-color" content="#2b2a2a">
  ${noindex && html`<meta name="robots" content="noindex">`}
  <link rel="icon" href="/img/favicon.png" type="image/png">
  <link rel="apple-touch-icon" href="/img/apple-touch-icon.png">
  <link rel="stylesheet" href="/css/styles.css">
  ${script && html`<script src="/js/${script}.js" type="module"></script>`}
</head>
<body>
  <a class="skip" href="#contenido">Saltar al contenido</a>
  <header class="site-header">
    <div class="wrap">
      <a class="brand" href="/">
        <img src="/img/logo-marca.png" alt="" width="56" height="56">
        <span>Otra Vida <strong>Construyendo</strong></span>
      </a>
      <nav aria-label="Principal">
        ${NAV.map(
          ([id, href, label]) =>
            html`<a href="${href}"${id === active && html` aria-current="page"`}>${label}</a>`,
        )}
      </nav>
    </div>
  </header>
  <main id="contenido">${body}</main>
  <footer class="site-footer">
    <div class="wrap">
      <div>
        <p class="footer-brand">${SITE_NAME}</p>
        <p>«${SLOGAN}»</p>
      </div>
      <div>
        <p><a href="/catalogo/">Buscar materiales</a></p>
        <p><a href="/vender/">Publicar anuncio</a></p>
        <p><a href="/contacto/">Contacto / Ayuda</a></p>
      </div>
      <p class="footer-note">Prototipo académico de demostración: los anuncios de ejemplo son ficticios, con precios orientativos, y los que publiques se guardan solo en tu navegador. ${TRUST_NOTICE}</p>
    </div>
  </footer>
</body>
</html>`;
}

export const pageHeader = (title, intro) => html`
  <div class="page-header">
    <div class="wrap">
      <h1>${title}</h1>
      ${intro && html`<p>${intro}</p>`}
    </div>
  </div>`;
