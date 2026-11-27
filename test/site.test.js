import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { mkdtemp, readdir, readFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { after, before, describe, test } from 'node:test';

import { EXAMPLES } from '../public/js/lib/examples.js';
import { filterListings, parseFilters } from '../public/js/lib/filters.js';
import { createStore } from '../public/js/lib/store.js';
import { validateListing, validateMessage } from '../public/js/lib/validation.js';
import { listingCard, listingDetail } from '../public/js/lib/views.js';
import { build } from '../src/build.js';

const form = (changes = {}) => ({
  title: 'Tejas árabes recuperadas',
  category: 'otros',
  description: 'Tejas cerámicas recuperadas de un tejado antiguo.',
  specs: '',
  condition: 'bueno',
  defects: 'Algunas con musgo',
  price: '0,80',
  unit: 'unidad',
  quantity: '120',
  province: 'Toledo',
  town: 'Illescas',
  sellerName: 'Reformas Prueba',
  contactEmail: 'ventas@example.com',
  contactPhone: '',
  pickup: 'Recogida por las tardes.',
  ...changes,
});

const memoryStorage = () => {
  const values = new Map();
  return {
    getItem: (key) => values.get(key) ?? null,
    setItem: (key, value) => values.set(key, value),
  };
};

describe('sitio generado', () => {
  let out;
  let pages;

  before(async () => {
    out = await mkdtemp(path.join(tmpdir(), 'otra-vida-'));
    await build(out);
    const files = (await readdir(out, { recursive: true })).filter((file) => file.endsWith('.html'));
    pages = new Map(
      await Promise.all(files.map(async (file) => [file, await readFile(path.join(out, file), 'utf8')])),
    );
  });

  after(() => rm(out, { recursive: true, force: true }));

  test('genera las secciones y una ficha por ejemplo', () => {
    const expected = ['index.html', '404.html', 'catalogo/index.html', 'vender/index.html', 'como-funciona/index.html', 'sobre-nosotros/index.html', 'contacto/index.html', 'mi-anuncio/index.html'];
    for (const example of EXAMPLES) expected.push(`anuncio/${example.id}/index.html`);
    for (const file of expected) assert.ok(pages.has(file), file);
  });

  test('no hay enlaces ni recursos rotos', () => {
    for (const [file, content] of pages) {
      for (const [, url] of content.matchAll(/(?:href|src|action)="(\/[^"?#]*)/g)) {
        const target = path.join(out, url, url.endsWith('/') ? 'index.html' : '');
        assert.ok(existsSync(target), `${file} → ${url}`);
      }
    }
  });

  test('las importaciones de los scripts existen', async () => {
    const files = (await readdir(path.join(out, 'js'), { recursive: true })).filter((f) => f.endsWith('.js'));
    for (const file of files) {
      const source = await readFile(path.join(out, 'js', file), 'utf8');
      for (const [, specifier] of source.matchAll(/from '([^']+)'/g)) {
        assert.ok(existsSync(path.join(out, 'js', path.dirname(file), specifier)), `${file} → ${specifier}`);
      }
    }
  });

  test('la portada y el catálogo recogen el documento', () => {
    assert.match(pages.get('index.html'), /Los materiales tienen más de una vida/);
    for (const example of EXAMPLES) {
      assert.ok(pages.get('catalogo/index.html').includes(example.title), example.title);
    }
    assert.match(pages.get('catalogo/index.html'), /0,35\s€ \/ unidad/);
  });

  test('no usa estilos ni scripts en línea (los bloquearía la política de seguridad)', () => {
    for (const [file, content] of pages) {
      assert.doesNotMatch(content, /<style|\sstyle="|\son[a-z]+="|<script>(?!<)/, file);
    }
  });
});

describe('filtros', () => {
  const find = (query) => filterListings([...EXAMPLES], parseFilters(new URLSearchParams(query)));

  test('texto sin tildes, categoría, provincia y precio', () => {
    assert.equal(find('q=ceramicos').length, 1);
    assert.equal(find('categoria=bano').length, 2);
    assert.equal(find('provincia=Madrid').length, 1);
    assert.equal(find('min=30&max=40').length, 2);
    assert.equal(find('q=zzz').length, 0);
    assert.equal(find('').length, EXAMPLES.length);
  });

  test('ordena por precio sin alterar el catálogo', () => {
    assert.equal(find('orden=precio-asc')[0].id, 'ladrillos');
    assert.equal(find('orden=precio-desc')[0].id, 'ventanas');
    assert.equal(find('orden=constructor')[0].id, EXAMPLES[0].id);
  });
});

describe('formularios', () => {
  test('acepta un anuncio completo', () => {
    const { valid, data } = validateListing(form(), ['data:image/jpeg;base64,AA==']);
    assert.ok(valid);
    assert.equal(data.priceCents, 80);
    assert.equal(data.quantity, 120);
  });

  test('exige los datos del documento', () => {
    const { errors } = validateListing(
      form({ title: '', price: 'gratis', quantity: '0', contactEmail: '', category: 'toString' }),
    );
    for (const field of ['title', 'price', 'quantity', 'contactEmail', 'category', 'photos']) {
      assert.ok(errors[field], field);
    }
  });

  test('valida el contacto', () => {
    assert.ok(!validateMessage({ name: 'A', email: 'x', body: 'corto' }).valid);
    assert.ok(validateMessage({ name: 'Ana', email: 'ana@example.com', body: 'Tengo una duda sobre un anuncio.' }).valid);
  });
});

describe('anuncios del navegador', () => {
  const data = () => validateListing(form(), ['data:image/jpeg;base64,AA==']).data;

  test('publicar, vender y retirar', () => {
    const storage = memoryStorage();
    const store = createStore(() => storage);
    const { id } = store.add(data());
    const visible = () => filterListings(store.all(), parseFilters(new URLSearchParams())).length;

    assert.equal(visible(), 1);
    store.setStatus(id, 'vendido');
    assert.equal(visible(), 0);
    assert.doesNotMatch(String(listingDetail(store.find(id))), /ventas@example\.com/);
    store.remove(id);
    assert.deepEqual(store.all(), []);
  });

  test('un almacenamiento dañado o bloqueado no rompe la web', () => {
    const storage = memoryStorage();
    storage.setItem('otra-vida:anuncios', '{mal');
    assert.deepEqual(createStore(() => storage).all(), []);
    const blocked = createStore(() => {
      throw new Error('bloqueado');
    });
    assert.deepEqual(blocked.all(), []);
    assert.throws(() => blocked.add(data()));
  });

  test('el texto del usuario se escapa', () => {
    const listing = { ...data(), id: 'm-1', title: '<img src=x onerror=alert(1)>', status: 'disponible' };
    for (const view of [listingCard(listing), listingDetail(listing)]) {
      assert.doesNotMatch(String(view), /<img src=x/);
    }
  });
});
