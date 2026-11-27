// Fragmentos HTML de los anuncios, usados al generar el sitio y en el navegador.

import { CATEGORIES, CONDITIONS, formatDate, formatPrice, formatQuantity } from './catalog.js';
import { html } from './html.js';

export const TRUST_NOTICE =
  'La reutilización depende de que cada material sea adecuado para el uso previsto y cumpla los requisitos aplicables. Siempre que sea posible, comprueba el material antes de cerrar la compra.';

export const listingUrl = (listing) =>
  listing.isExample ? `/anuncio/${listing.id}/` : `/mi-anuncio/?id=${encodeURIComponent(listing.id)}`;

const tags = (listing) => html`
  <p class="tags">
    <span class="tag">${CATEGORIES[listing.category]}</span>
    <span class="tag tag-example">${listing.isExample ? 'Ejemplo' : 'Solo en tu navegador'}</span>
    ${listing.status === 'vendido' && html`<span class="tag tag-sold">Vendido</span>`}
  </p>`;

export const listingCard = (listing) => html`
  <li class="card">
    <img src="${listing.photos[0]}" alt="" loading="lazy" width="400" height="300">
    <div class="card-body">
      ${tags(listing)}
      <h3><a href="${listingUrl(listing)}">${listing.title}</a></h3>
      <p class="price">${formatPrice(listing.priceCents, listing.unit)}</p>
      <p class="meta">${formatQuantity(listing.quantity, listing.unit)} · ${CONDITIONS[listing.condition]}</p>
      <p class="meta">${listing.town} (${listing.province})</p>
    </div>
  </li>`;

function contactBox(listing) {
  if (listing.status === 'vendido') return html`<p class="notice">Este material ya se ha vendido.</p>`;
  if (listing.isExample) {
    return html`<p class="notice">Anuncio de ejemplo del prototipo: no tiene un vendedor real con quien contactar.</p>`;
  }
  const subject = encodeURIComponent(`Interesado en «${listing.title}»`);
  return html`<details>
    <summary>Ver datos de contacto</summary>
    <dl class="contact">
      ${listing.contactEmail &&
      html`<dt>Correo</dt>
        <dd><a href="mailto:${listing.contactEmail}?subject=${subject}">${listing.contactEmail}</a></dd>`}
      ${listing.contactPhone &&
      html`<dt>Teléfono</dt>
        <dd><a href="tel:${listing.contactPhone.replaceAll(' ', '')}">${listing.contactPhone}</a></dd>`}
    </dl>
  </details>`;
}

export const listingDetail = (listing) => html`
  <div class="detail">
    <div class="gallery">
      ${listing.photos.map(
        (src, i) =>
          html`<img src="${src}" alt="${listing.isExample ? 'Imagen ilustrativa' : `Fotografía ${i + 1}`} de ${listing.title}">`,
      )}
      ${listing.isExample && html`<p class="meta">Imagen ilustrativa.</p>`}
    </div>
    <div>
      ${tags(listing)}
      <h1>${listing.title}</h1>
      <p class="price price-large">${formatPrice(listing.priceCents, listing.unit)}
        ${listing.negotiable && html`<span class="meta">· Negociable</span>`}</p>
      <dl class="facts">
        <dt>Cantidad disponible</dt><dd>${formatQuantity(listing.quantity, listing.unit)}</dd>
        <dt>Estado</dt><dd>${CONDITIONS[listing.condition]}</dd>
        <dt>Ubicación aproximada</dt><dd>${listing.town} (${listing.province})</dd>
        <dt>Transporte</dt><dd>${listing.transport ? 'Se puede organizar' : 'No incluido: consultar'}</dd>
        ${listing.createdAt && html`<dt>Publicado</dt><dd>${formatDate(listing.createdAt)}</dd>`}
      </dl>
      <h2>Descripción</h2>
      <p class="text">${listing.description}</p>
      ${listing.specs && html`<h2>Medidas y características</h2><p class="text">${listing.specs}</p>`}
      <h2>Posibles defectos</h2>
      <p class="text">${listing.defects}</p>
      <h2>Recogida</h2>
      <p class="text">${listing.pickup}</p>

      <section class="seller">
        <h2>Contactar con el vendedor</h2>
        <p>${listing.sellerName}</p>
        ${contactBox(listing)}
      </section>
      <p class="notice">${TRUST_NOTICE}</p>
      <p class="meta"><a href="/contacto/?motivo=incidencia">Comunicar una incidencia</a></p>
    </div>
  </div>`;
