// =============================================================
//  DATOS DEL VENDEDOR — cambiá estos valores y listo.
// =============================================================
export const VENDEDOR = {
  // Nombre que aparece en el encabezado y en el pie
  nombre: 'Compra & Venta',
  // Sigla que aparece como logo al lado del nombre
  sigla: 'MVF',
  // Frase corta debajo del título principal
  lema: 'Vehículos, propiedades y tecnología. Trato directo con el dueño.',
  // Número de WhatsApp en formato internacional, SIN "+", espacios ni guiones.
  // Ejemplo Argentina (Córdoba): 549351XXXXXXX
  whatsapp: '5493510000000',
  // Usuario de Instagram, sin "@"
  instagram: 'usuario',
  // Responsable (sección "Quién somos")
  responsable: 'Maicol Villodre Fraiman',
  // Foto del responsable: ruta dentro de /public (p. ej. 'img/maicol.jpg').
  // Si queda vacío se muestran sus iniciales.
  fotoResponsable: '',
  // Foto de fondo de la portada (link de internet o ruta en /public, p. ej. 'img/portada.jpg').
  // Si queda vacío, la portada es lisa.
  fotoPortada: 'https://images.unsplash.com/photo-1582771642862-80ab355f12ca',
  // Ciudad / zona
  ubicacion: 'Córdoba, Argentina',
}

// =============================================================
//  PLANILLA DE GOOGLE SHEETS
//  Pegá acá el link de la planilla publicada (Archivo → Compartir →
//  Publicar en la web → CSV). Si queda vacío, se muestran los
//  artículos de ejemplo de src/data/articulos.js.
// =============================================================
export const PLANILLA = ''

export const linkWhatsApp = (mensaje = '') =>
  `https://wa.me/${VENDEDOR.whatsapp}${mensaje ? `?text=${encodeURIComponent(mensaje)}` : ''}`

export const linkInstagram = () => `https://instagram.com/${VENDEDOR.instagram}`
