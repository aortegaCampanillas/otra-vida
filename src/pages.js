// Contenido de todas las páginas del sitio.

import { CATEGORIES, CONDITIONS, PROVINCES, SLOGAN, UNITS } from '../public/js/lib/catalog.js';
import { EXAMPLES } from '../public/js/lib/examples.js';
import { html } from '../public/js/lib/html.js';
import { MAX_PHOTOS, TOPICS } from '../public/js/lib/validation.js';
import { listingCard, listingDetail, TRUST_NOTICE } from '../public/js/lib/views.js';
import { layout, pageHeader } from './layout.js';

const ADVANTAGES = [
  ['Ahorro', 'Encuentra materiales reutilizados a precios potencialmente más económicos que los nuevos.'],
  ['Recupera tu inversión', 'Vende tus sobrantes y recupera parte del dinero invertido.'],
  ['Comodidad', 'Compradores y vendedores reunidos en un mismo espacio especializado.'],
  ['Variedad', 'Materiales de todo tipo procedentes de obras y reformas.'],
  ['Menos residuos', 'Reutilizar aprovecha mejor los recursos y reduce los residuos de construcción.'],
];

const STEPS = [
  ['Publica', 'El vendedor crea un anuncio y añade fotografías e información del material.'],
  ['Aparece en el catálogo', 'El anuncio queda visible para que otros usuarios puedan encontrarlo.'],
  ['Contacta', 'El comprador consulta los detalles y contacta directamente con el vendedor.'],
  ['Acordad las condiciones', 'Ambas partes acuerdan el precio final, la forma de pago y la recogida o el transporte.'],
  ['Cierra el anuncio', 'Cuando el producto ya no está disponible, el vendedor lo marca como vendido o lo retira.'],
];

const AUDIENCE = [
  'Empresas constructoras y de reformas que acumulan materiales sobrantes.',
  'Albañiles y otros profesionales del sector.',
  'Empresas de rehabilitación y demolición que recuperan materiales aprovechables.',
  'Almacenes de construcción con excedentes.',
  'Particulares que reforman su vivienda y necesitan vender o comprar materiales.',
];

const stepList = () => html`
  <ol class="steps">
    ${STEPS.map(([title, text]) => html`<li><h3>${title}</h3><p>${text}</p></li>`)}
  </ol>`;

const mainActions = () => html`
  <div class="actions">
    <a class="button" href="/catalogo/">Buscar materiales</a>
    <a class="button button-accent" href="/vender/">Publicar anuncio</a>
  </div>`;

const homePage = () =>
  layout({
    active: 'inicio',
    body: html`
      <section class="hero">
        <div class="wrap">
          <div>
            <p class="eyebrow">${SLOGAN}</p>
            <h1>Los materiales tienen más de una vida</h1>
            <p class="lead">Compra y vende materiales de construcción reutilizados. Encuentra lo que necesitas para tu próxima obra o dale una nueva oportunidad a los materiales que te han sobrado.</p>
            ${mainActions()}
          </div>
          <img class="hero-logo" src="/img/logo.png" alt="Logotipo de Otra Vida Construyendo" width="640" height="626">
        </div>
      </section>

      <section class="section">
        <div class="wrap">
          <div class="section-title">
            <h2>Materiales de ejemplo</h2>
            <a href="/catalogo/">Ver todo el catálogo →</a>
          </div>
          <ul class="grid">${EXAMPLES.slice(0, 4).map(listingCard)}</ul>
        </div>
      </section>

      <section class="section section-tint">
        <div class="wrap">
          <h2>Ventajas de dar otra vida a los materiales</h2>
          <ul class="features">
            ${ADVANTAGES.map(([title, text]) => html`<li><h3>${title}</h3><p>${text}</p></li>`)}
          </ul>
        </div>
      </section>

      <section class="section">
        <div class="wrap">
          <h2>Cómo funciona</h2>
          ${stepList()}
          <p><a href="/como-funciona/">Consejos de confianza y seguridad →</a></p>
        </div>
      </section>`,
  });

const howItWorksPage = () =>
  layout({
    title: 'Cómo funciona',
    active: 'como',
    body: html`
      ${pageHeader('Cómo funciona', 'Busca o publica, contacta con la otra persona y acordad pago, recogida o transporte.')}
      <section class="section">
        <div class="wrap">
          ${stepList()}
          ${mainActions()}
        </div>
      </section>
      <section class="section section-tint">
        <div class="wrap prose">
          <h2>Confianza, seguridad y calidad de la información</h2>
          <h3>Si vendes</h3>
          <ul>
            <li>Usa fotografías actuales y reales del material.</li>
            <li>Describe el material con honestidad e indica los defectos que conozcas.</li>
            <li>Detalla medidas, cantidad, precio, estado y ubicación.</li>
          </ul>
          <h3>Si compras</h3>
          <ul>
            <li>Pide al vendedor toda la información adicional que necesites.</li>
            <li>Comprueba el material antes de cerrar la compra, cuando sea posible.</li>
          </ul>
          <p class="notice">${TRUST_NOTICE}</p>
          <p>¿Algo no va bien con un anuncio? <a href="/contacto/?motivo=incidencia">Comunica la incidencia</a>.</p>
        </div>
      </section>`,
  });

const aboutPage = () =>
  layout({
    title: 'Sobre nosotros',
    active: 'nosotros',
    body: html`
      ${pageHeader('Sobre nosotros', SLOGAN)}
      <section class="section">
        <div class="wrap prose">
          <h2>Nuestra historia</h2>
          <p>En obras y reformas sobran con frecuencia materiales en buen estado que acaban almacenados o desechados, mientras otras personas los necesitan. Otra Vida Construyendo nace como punto de encuentro entre ambas partes.</p>
          <h2>Nuestro objetivo</h2>
          <ul>
            <li>Dar una segunda vida a materiales de construcción que todavía pueden utilizarse.</li>
            <li>Facilitar la compra y venta de sobrantes de obras y reformas.</li>
            <li>Ayudar a ahorrar a quien compra y a recuperar parte de la inversión a quien vende.</li>
            <li>Reunir distintos tipos de materiales en una plataforma especializada.</li>
            <li>Mostrar información clara que genere confianza.</li>
            <li>Facilitar el contacto y el acuerdo sobre la recogida o el transporte.</li>
          </ul>
          <h2>Nuestro compromiso</h2>
          <p>Fomentar la reutilización y la reducción de residuos para avanzar hacia una construcción más sostenible, con una alternativa cómoda y económica.</p>
          <h2>¿A quién nos dirigimos?</h2>
          <ul>${AUDIENCE.map((item) => html`<li>${item}</li>`)}</ul>
          ${mainActions()}
        </div>
      </section>`,
  });

const options = (entries) =>
  entries.map(([value, label]) => html`<option value="${value}">${label}</option>`);

const provinceOptions = () => options(PROVINCES.map((name) => [name, name]));

const catalogPage = () =>
  layout({
    title: 'Catálogo de materiales',
    active: 'catalogo',
    script: 'catalogo',
    body: html`
      ${pageHeader('Catálogo de materiales', 'Filtra por categoría, ubicación y precio.')}
      <section class="section">
        <div class="wrap catalog">
          <form class="filters" method="get" action="/catalogo/">
            <label>Buscar
              <input type="search" name="q" maxlength="100" placeholder="Ladrillos, puertas…">
            </label>
            <label>Categoría
              <select name="categoria">
                <option value="">Todas</option>
                ${options(Object.entries(CATEGORIES))}
              </select>
            </label>
            <label>Ubicación
              <select name="provincia">
                <option value="">Todas las provincias</option>
                ${provinceOptions()}
              </select>
            </label>
            <div class="pair">
              <label>Precio mín. (€)
                <input name="min" inputmode="decimal">
              </label>
              <label>Precio máx. (€)
                <input name="max" inputmode="decimal">
              </label>
            </div>
            <label>Ordenar por
              <select name="orden">
                ${options([
                  ['', 'Más recientes'],
                  ['precio-asc', 'Precio: de menor a mayor'],
                  ['precio-desc', 'Precio: de mayor a menor'],
                ])}
              </select>
            </label>
            <button class="button" type="submit">Buscar materiales</button>
            <a href="/catalogo/">Quitar filtros</a>
          </form>

          <div>
            <noscript><p class="notice">Activa JavaScript para usar los filtros.</p></noscript>
            <p class="results" id="results" role="status">${EXAMPLES.length} anuncios disponibles</p>
            <ul class="grid" id="listings">${EXAMPLES.map(listingCard)}</ul>
            <div class="empty" id="empty" hidden>
              <p>No hay materiales que coincidan con tu búsqueda.</p>
              <p><a href="/catalogo/">Ver todo el catálogo</a> o <a href="/vender/">publicar un anuncio</a>.</p>
            </div>
          </div>
        </div>
      </section>`,
  });

const field = (name, label, control, hint) => html`
  <div class="field" data-field="${name}">
    <label for="${name}">${label}</label>
    ${control}
    ${hint && html`<p class="hint">${hint}</p>`}
    <p class="error" id="${name}-error"></p>
  </div>`;

const select = (name, entries) => html`
  <select id="${name}" name="${name}" required>
    <option value="">Elige…</option>
    ${entries}
  </select>`;

const publishPage = () =>
  layout({
    title: 'Vender materiales',
    active: 'vender',
    script: 'vender',
    body: html`
      ${pageHeader('Publicar anuncio', 'Dale otra vida a tus sobrantes: añade fotos actuales y una descripción honesta.')}
      <section class="section">
        <div class="wrap narrow">
          <p class="demo"><strong>Demostración:</strong> el anuncio se guardará solo en este navegador. Nadie más podrá verlo.</p>
          <noscript><p class="notice">Para publicar un anuncio necesitas activar JavaScript.</p></noscript>

          <form id="publish" novalidate>
            <fieldset>
              <legend>El material</legend>
              ${field('title', 'Nombre del producto', html`<input id="title" name="title" required maxlength="90">`)}
              ${field('category', 'Categoría', select('category', options(Object.entries(CATEGORIES))))}
              ${field(
                'photos',
                'Fotografías reales del material',
                html`<input id="photos" type="file" accept="image/jpeg,image/png,image/webp" multiple required>
                  <ul class="previews" id="previews"></ul>`,
                `Entre 1 y ${MAX_PHOTOS}. La primera será la portada.`,
              )}
              ${field('description', 'Descripción', html`<textarea id="description" name="description" rows="5" required maxlength="2000"></textarea>`, 'Mínimo 20 caracteres.')}
              ${field('specs', 'Medidas, modelo o composición (opcional)', html`<textarea id="specs" name="specs" rows="2" maxlength="500"></textarea>`)}
              ${field('condition', 'Estado de conservación', select('condition', options(Object.entries(CONDITIONS))))}
              ${field('defects', 'Defectos conocidos', html`<textarea id="defects" name="defects" rows="2" required maxlength="600"></textarea>`, 'Si no conoces ninguno, escribe «Ninguno».')}
            </fieldset>

            <fieldset>
              <legend>Cantidad y precio</legend>
              <div class="pair">
                ${field('quantity', 'Cantidad disponible', html`<input id="quantity" name="quantity" inputmode="decimal" required>`)}
                ${field('unit', 'Unidad de venta', select('unit', options(Object.entries(UNITS))))}
              </div>
              ${field('price', 'Precio por unidad de venta (€)', html`<input id="price" name="price" inputmode="decimal" required placeholder="3,50">`, 'Pon 0 si lo regalas.')}
              <label class="check"><input type="checkbox" name="negotiable"> Precio negociable</label>
            </fieldset>

            <fieldset>
              <legend>Ubicación y recogida</legend>
              <div class="pair">
                ${field('province', 'Provincia', select('province', provinceOptions()))}
                ${field('town', 'Localidad o zona', html`<input id="town" name="town" required maxlength="80">`, 'No hace falta la dirección exacta.')}
              </div>
              ${field('pickup', 'Condiciones de recogida', html`<textarea id="pickup" name="pickup" rows="2" required maxlength="500"></textarea>`)}
              <label class="check"><input type="checkbox" name="transport"> Puedo organizar el transporte</label>
            </fieldset>

            <fieldset>
              <legend>Contacto</legend>
              ${field('sellerName', 'Tu nombre o el de tu empresa', html`<input id="sellerName" name="sellerName" required maxlength="80" autocomplete="name">`)}
              <div class="pair">
                ${field('contactEmail', 'Correo electrónico', html`<input id="contactEmail" name="contactEmail" type="email" maxlength="120" autocomplete="email">`)}
                ${field('contactPhone', 'Teléfono', html`<input id="contactPhone" name="contactPhone" type="tel" maxlength="20" autocomplete="tel">`)}
              </div>
              <p class="hint">Indica al menos uno de los dos.</p>
            </fieldset>

            <p class="form-error" id="form-error" role="alert"></p>
            <button class="button button-accent" type="submit" disabled>Publicar anuncio</button>
          </form>
        </div>
      </section>`,
  });

const myListingPage = () =>
  layout({
    title: 'Mi anuncio',
    active: 'catalogo',
    script: 'mi-anuncio',
    noindex: true,
    body: html`
      <section class="section">
        <div class="wrap">
          <p><a href="/catalogo/">← Volver al catálogo</a></p>
          <noscript><p class="notice">Para ver tus anuncios necesitas activar JavaScript.</p></noscript>
          <p class="success" id="status" role="status" hidden></p>
          <div id="manage" class="manage" hidden>
            <h2>Gestionar mi anuncio</h2>
            <div class="actions">
              <button class="button" type="button" id="toggle">Marcar como vendido</button>
              <button class="button button-danger" type="button" id="remove">Retirar anuncio</button>
            </div>
            <p class="form-error" id="form-error" role="alert"></p>
          </div>
          <div id="listing"></div>
          <div id="missing" class="empty" hidden>
            <p>Este anuncio no existe en este navegador. Los anuncios de la demostración solo se ven donde se crearon.</p>
            ${mainActions()}
          </div>
        </div>
      </section>`,
  });

const contactPage = () => {
  const input = (name, label, control) => field(name, label, control);

  return layout({
    title: 'Contacto / Ayuda',
    active: 'contacto',
    script: 'contacto',
    body: html`
      ${pageHeader('Contacto / Ayuda', 'Resuelve tus dudas o comunícanos una incidencia.')}
      <section class="section">
        <div class="wrap narrow">
          <h2>Preguntas frecuentes</h2>
          <details>
            <summary>¿Cómo publico un anuncio?</summary>
            <p>Entra en <a href="/vender/">Vender materiales</a> y completa el formulario. En esta demostración el anuncio se guarda solo en tu navegador.</p>
          </details>
          <details>
            <summary>¿Cómo marco un material como vendido o retiro el anuncio?</summary>
            <p>Abre tu anuncio desde el catálogo: encima de la ficha tienes los botones para gestionarlo.</p>
          </details>
          <details>
            <summary>¿La plataforma gestiona el pago o el transporte?</summary>
            <p>No. Comprador y vendedor acuerdan directamente el precio final, la forma de pago y la recogida o el transporte.</p>
          </details>

          <h2>Escríbenos</h2>
          <p class="demo"><strong>Demostración:</strong> este formulario comprueba los datos, pero no envía ni guarda el mensaje.</p>
          <noscript><p class="notice">El formulario necesita JavaScript.</p></noscript>
          <form id="contact" novalidate>
            ${input('name', 'Nombre', html`<input id="name" name="name" required maxlength="80" autocomplete="name">`)}
            ${input('email', 'Correo electrónico', html`<input id="email" name="email" type="email" required maxlength="120" autocomplete="email">`)}
            ${input('topic', 'Motivo', html`<select id="topic" name="topic">${options(Object.entries(TOPICS))}</select>`)}
            ${input('body', 'Mensaje', html`<textarea id="body" name="body" rows="6" required maxlength="2000"></textarea>`)}
            <button class="button" type="submit" disabled>Enviar mensaje</button>
          </form>
          <p class="success" id="result" role="status" tabindex="-1" hidden>Formulario correcto. Recuerda que es una demostración: el mensaje <strong>no se ha enviado</strong>.</p>
        </div>
      </section>`,
  });
};

const examplePage = (listing) =>
  layout({
    title: listing.title,
    active: 'catalogo',
    body: html`
      <article class="section">
        <div class="wrap">
          <p><a href="/catalogo/">← Volver al catálogo</a></p>
          ${listingDetail(listing)}
        </div>
      </article>`,
  });

const notFoundPage = () =>
  layout({
    title: 'Página no encontrada',
    noindex: true,
    body: html`
      ${pageHeader('Página no encontrada', 'La dirección no existe.')}
      <section class="section"><div class="wrap">${mainActions()}</div></section>`,
  });

// Ruta del archivo generado → contenido.
export const pages = () => ({
  'index.html': homePage(),
  'catalogo/index.html': catalogPage(),
  'vender/index.html': publishPage(),
  'mi-anuncio/index.html': myListingPage(),
  'como-funciona/index.html': howItWorksPage(),
  'sobre-nosotros/index.html': aboutPage(),
  'contacto/index.html': contactPage(),
  '404.html': notFoundPage(),
  ...Object.fromEntries(
    EXAMPLES.map((listing) => [`anuncio/${listing.id}/index.html`, examplePage(listing)]),
  ),
});
