export const formatearPrecio = (precio, moneda) => {
  const numero = new Intl.NumberFormat('es-AR', { maximumFractionDigits: 0 }).format(precio)
  return moneda === 'USD' ? `US$ ${numero}` : `$ ${numero}`
}

export const ETIQUETA_ESTADO = {
  disponible: 'Disponible',
  reservado: 'Reservado',
  vendido: 'Vendido',
}

// Resuelve rutas de /public respetando el "base" de Vite (necesario en GitHub Pages)
export const rutaPublica = (ruta) => `${import.meta.env.BASE_URL}${ruta.replace(/^\//, '')}`

// Arma la URL final de una foto. A las de Unsplash les pide un tamaño adecuado.
export const urlFoto = (src, ancho = 1200) => {
  // Foto de Google Drive compartida ("cualquier persona con el link")
  const drive = src.match(/drive\.google\.com\/(?:file\/d\/|open\?id=|uc\?(?:export=\w+&)?id=)([\w-]+)/)
  if (drive) return `https://lh3.googleusercontent.com/d/${drive[1]}=w${ancho}`
  if (src.includes('images.unsplash.com')) {
    return `${src.split('?')[0]}?auto=format&fit=crop&w=${ancho}&q=75`
  }
  return src.startsWith('http') ? src : rutaPublica(src)
}
