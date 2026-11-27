// Anuncios de la demostración: se guardan solo en este navegador (localStorage).

const KEY = 'otra-vida:anuncios';

export function createStore(getStorage = () => globalThis.localStorage) {
  // Si el almacenamiento está bloqueado o dañado, la web sigue funcionando sin anuncios propios.
  const all = () => {
    try {
      const saved = JSON.parse(getStorage().getItem(KEY) ?? '[]');
      return Array.isArray(saved) ? saved.filter((item) => item?.id && Array.isArray(item.photos)) : [];
    } catch {
      return [];
    }
  };
  // Lanza un error si el navegador no permite guardar o no queda espacio.
  const save = (listings) => getStorage().setItem(KEY, JSON.stringify(listings));

  return {
    all,
    find: (id) => all().find((listing) => listing.id === id),
    add(data) {
      const listing = {
        ...data,
        id: `m-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`,
        isExample: false,
        status: 'disponible',
        createdAt: new Date().toISOString(),
      };
      save([listing, ...all()]);
      return listing;
    },
    setStatus(id, status) {
      save(all().map((listing) => (listing.id === id ? { ...listing, status } : listing)));
    },
    remove(id) {
      save(all().filter((listing) => listing.id !== id));
    },
  };
}

export const store = createStore();
