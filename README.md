# Otra Vida Construyendo

*Cada material merece una segunda oportunidad.*

Web de compraventa de materiales de construcción reutilizados, desarrollada a partir de
[especificaciones.pdf](especificaciones.pdf). Es un prototipo académico.

## Qué incluye

| Sección | Dirección | Contenido |
| --- | --- | --- |
| Inicio | `/` | Presentación, ventajas, materiales de ejemplo y pasos |
| Catálogo / Comprar | `/catalogo/` | Búsqueda y filtros por categoría, provincia y precio |
| Ficha de ejemplo | `/anuncio/<nombre>/` | Datos del material y contacto |
| Vender materiales | `/vender/` | Formulario con hasta 4 fotografías |
| Mi anuncio | `/mi-anuncio/` | Marcar como vendido o retirar un anuncio propio |
| Cómo funciona | `/como-funciona/` | Pasos y consejos de confianza y seguridad |
| Sobre nosotros | `/sobre-nosotros/` | Historia, objetivo y compromiso |
| Contacto / Ayuda | `/contacto/` | Preguntas frecuentes y formulario |

El catálogo incluye los 8 productos de ejemplo del documento. Sus precios son los del PDF;
las cantidades, ubicaciones e ilustraciones son ficticias.

## Es una demostración

La web es estática: no tiene servidor ni base de datos.

- Los anuncios publicados se guardan en el navegador de quien los crea (`localStorage`).
  Nadie más los ve, y se pierden al borrar los datos del navegador.
- El formulario de contacto valida los datos, pero **no envía ni guarda** el mensaje.

La propia web avisa de ello. Para que los anuncios y mensajes funcionen entre usuarios haría
falta un servidor con base de datos.

## Ejecutar en local

Necesitas Node.js 22 o posterior. No hay dependencias que instalar.

```bash
npm run dev     # genera el sitio y lo sirve en http://localhost:3000
npm test
```

## Estructura

| Carpeta | Contenido |
| --- | --- |
| `src/` | Plantillas de las páginas, generación del sitio y servidor de vista previa |
| `public/` | Estilos, imágenes y JavaScript del navegador |
| `public/js/lib/` | Código compartido: catálogo, filtros, validación y vistas |
| `dist/` | Sitio generado (no se guarda en Git) |

Los textos están en `src/pages.js` y los productos de ejemplo en `public/js/lib/examples.js`.

## Publicar en Render

El archivo [render.yaml](render.yaml) ya contiene la configuración. Los sitios estáticos son
gratuitos en Render, aunque su tráfico y los minutos de compilación cuentan para los límites
mensuales de la cuenta ([documentación](https://render.com/docs/static-sites)).

### Opción A: con Blueprint (recomendada)

1. Entra en <https://dashboard.render.com> y regístrate o inicia sesión (puedes usar GitHub).
2. Pulsa **New > Blueprint**.
3. Conecta tu cuenta de GitHub si Render lo pide y pulsa **Connect** junto al repositorio
   `otra-vida`.
4. Pon un nombre al Blueprint (por ejemplo, `otra-vida`) y elige la rama `main`.
5. Revisa que se vaya a crear el sitio `otra-vida-construyendo` y pulsa **Deploy Blueprint**.
6. Cuando termine el despliegue, abre la dirección que aparece en la parte superior de la
   página del sitio. Suele ser `https://otra-vida-construyendo.onrender.com` (Render añade un
   sufijo si el nombre ya está ocupado).

### Opción B: configuración manual

Pulsa **New > Static Site**, conecta el repositorio y rellena:

| Campo | Valor |
| --- | --- |
| Branch | `main` |
| Build Command | `npm run build` |
| Publish Directory | `dist` |

Con esta opción no se aplican las cabeceras de seguridad de `render.yaml`. Si las quieres,
añádelas en el apartado **Headers** del sitio.

### Comprobar que funciona

1. Recorre las secciones del menú.
2. Filtra el catálogo por categoría y precio.
3. Publica un anuncio con una foto, márcalo como vendido y retíralo.

### Actualizaciones

Cada `git push` a `main` vuelve a desplegar la web automáticamente.
