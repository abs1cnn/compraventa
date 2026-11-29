# Compra y Venta — Frontend

Página de catálogo para compra y venta de **autos, motos, propiedades y celulares**.
Cada artículo tiene fotos, descripción, ficha técnica, precio (USD o ARS), formas de pago,
botón de WhatsApp con mensaje armado y link a Instagram.

Hecho con **React + Vite**, sin backend: los artículos se cargan en un archivo.

## Correr en la compu

```bash
npm install
npm run dev
```

## Cargar artículos desde Google Sheets (recomendado)

Los artículos se pueden manejar desde una planilla de Google, sin tocar código ni volver a publicar.

1. Abrir la planilla **Catálogo Compra y Venta** (una fila por artículo).
2. **Archivo → Compartir → Publicar en la web** → elegir la hoja y el formato
   **Valores separados por comas (.csv)** → Publicar → copiar el link.
3. Pegar ese link en `src/config.js`, en `PLANILLA`, y publicar la página una vez (`npm run deploy`).

Desde ahí, cada cambio en la planilla aparece en la página (Google tarda hasta ~5 minutos en actualizar).

### Columnas

| Columna | Qué poner |
|---|---|
| Título | Nombre del artículo (obligatorio) |
| Categoría | Autos, Motos, Propiedades o Celulares (obligatorio) |
| Ubicación | Ciudad, p. ej. Cosquín |
| Precio | Solo el número, p. ej. 32500 |
| Moneda | USD o ARS |
| Estado | Disponible, Reservado, Vendido u **Oculto** (no se muestra) |
| Destacado | Sí / No — los destacados salen primero |
| Descripción | Texto libre |
| Detalles | `Año: 2019 \| Kilómetros: 98.000 km` (separar con `\|`) |
| Formas de pago | `Efectivo \| Transferencia` (separar con `\|`) |
| Fotos | Un link por renglón (Alt+Enter dentro de la celda) o separados con `\|`. La primera es la portada |
| Instagram | Link a la publicación (opcional) |

**Fotos desde Google Drive:** subir la foto a Drive, botón derecho → Compartir → "Cualquier persona con el
enlace", copiar el link y pegarlo en la columna Fotos. La página lo convierte sola.

Si `PLANILLA` queda vacío, se usan los artículos de ejemplo de `src/data/articulos.js`.

## Qué editar

| Archivo | Para qué |
|---|---|
| `src/config.js` | Nombre, WhatsApp, Instagram, ciudad, responsable y link de la planilla |
| `src/data/articulos.js` | Artículos de ejemplo (solo si no se usa la planilla) |
| `public/img/` | Fotos de los artículos |
| `src/styles.css` | Colores y tipografías (variables al principio) |

Estados de un artículo: `disponible`, `reservado` (muestra etiqueta) o `vendido`
(queda al final, tachado y sin botón de WhatsApp).

Cada artículo tiene su propio link para compartir: `https://tusitio/#id-del-articulo`.

## Despliegue en GitHub Pages

1. Crear el repositorio en GitHub y subir el proyecto (rama `main`).
2. Publicar con:
   ```bash
   npm run deploy
   ```
   Esto compila y sube el resultado a la rama `gh-pages`.
3. La primera vez, en el repo: **Settings → Pages → Source: Deploy from a branch → `gh-pages` / root**.
   Queda en `https://<usuario>.github.io/<repo>/`.

Cada vez que cambies artículos o fotos, volvé a correr `npm run deploy`.

**Dominio propio (como fortica.com.ar):** en **Settings → Pages → Custom domain** cargar el
dominio, y en el proveedor del dominio apuntar los registros DNS a GitHub Pages.
Conviene además crear `public/CNAME` con el dominio adentro (una sola línea), para que no se
borre en cada deploy. `vite.config.js` usa `base: './'`, que sirve para los dos casos.
