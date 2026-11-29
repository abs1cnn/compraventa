// =============================================================
//  Lectura de la planilla de Google Sheets (publicada como CSV)
//  y conversión de cada fila al formato que usa la página.
// =============================================================

// Lee un CSV respetando comillas, comas y saltos de línea dentro de una celda
export function leerCSV(texto) {
  const filas = []
  let fila = []
  let celda = ''
  let entreComillas = false

  for (let i = 0; i < texto.length; i++) {
    const c = texto[i]
    if (entreComillas) {
      if (c === '"' && texto[i + 1] === '"') { celda += '"'; i++ }
      else if (c === '"') entreComillas = false
      else celda += c
    } else if (c === '"') entreComillas = true
    else if (c === ',') { fila.push(celda); celda = '' }
    else if (c === '\n' || c === '\r') {
      if (c === '\r' && texto[i + 1] === '\n') i++
      fila.push(celda); filas.push(fila); fila = []; celda = ''
    } else celda += c
  }
  if (celda !== '' || fila.length) { fila.push(celda); filas.push(fila) }
  return filas
}

// "Formas de pago" → "formasdepago", "Ubicación" → "ubicacion"
const clave = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]/g, '')

// Varios nombres posibles para cada columna
const COLUMNAS = {
  id: ['id', 'codigo'],
  categoria: ['categoria', 'rubro', 'tipo'],
  titulo: ['titulo', 'nombre', 'articulo'],
  ubicacion: ['ubicacion', 'ciudad', 'localidad', 'lugar'],
  precio: ['precio', 'valor'],
  moneda: ['moneda'],
  estado: ['estado'],
  destacado: ['destacado', 'destacar'],
  descripcion: ['descripcion'],
  detalles: ['detalles', 'ficha', 'caracteristicas', 'datos'],
  formasPago: ['formasdepago', 'formaspago', 'formadepago', 'pago', 'pagos'],
  imagenes: ['fotos', 'imagenes', 'foto', 'imagen'],
  instagram: ['instagram', 'linkinstagram'],
}

const CATEGORIAS = {
  auto: 'autos', autos: 'autos', camioneta: 'autos', camionetas: 'autos', vehiculo: 'autos',
  moto: 'motos', motos: 'motos',
  casa: 'casas', casas: 'casas', propiedad: 'casas', propiedades: 'casas', departamento: 'casas', depto: 'casas', terreno: 'casas', inmueble: 'casas',
  celular: 'celulares', celulares: 'celulares', telefono: 'celulares', telefonos: 'celulares',
}

const ESTADOS = { disponible: 'disponible', reservado: 'reservado', vendido: 'vendido', oculto: 'oculto', pausado: 'oculto' }

// Separa una celda con varios valores: por "|", ";" o saltos de línea
const lista = (s) => (s || '').split(/\s*(?:\||;|\n)\s*/).map((x) => x.trim()).filter(Boolean)

const slug = (s) =>
  s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'articulo'

// "US$ 32.500" / "32500" / "1.180.000,50" → número
const numero = (s) => {
  const limpio = String(s || '').replace(/[^\d,.]/g, '')
  const sinDecimales = limpio.replace(/[.,]\d{1,2}$/, '')
  return Number(sinDecimales.replace(/[.,]/g, '')) || 0
}

const moneda = (s, precioTexto) => {
  if (['usd', 'us', 'dolar', 'dolares', 'u'].includes(clave(s || ''))) return 'USD'
  if (/us\$|u\$s|usd|d[oó]lar/i.test(precioTexto || '')) return 'USD'
  return 'ARS'
}

// "Año: 2019 | Kilómetros: 98.000 km" → { Año: '2019', Kilómetros: '98.000 km' }
const detalles = (s) => {
  const obj = {}
  lista(s).forEach((par) => {
    const i = par.indexOf(':')
    if (i > 0) obj[par.slice(0, i).trim()] = par.slice(i + 1).trim()
  })
  return obj
}

const siNo = (s) => ['si', 'x', 'true', '1', 'yes'].includes(clave(s || ''))

// Convierte la planilla completa en la lista de artículos
export function filasAArticulos(filas) {
  if (!filas.length) return []
  const encabezados = filas[0].map(clave)
  const indice = {}
  Object.entries(COLUMNAS).forEach(([campo, nombres]) => {
    indice[campo] = encabezados.findIndex((h) => nombres.includes(h))
  })
  const valor = (fila, campo) => (indice[campo] >= 0 ? (fila[indice[campo]] || '').trim() : '')

  const usados = new Set()
  return filas.slice(1)
    .map((fila) => {
      const titulo = valor(fila, 'titulo')
      const categoria = CATEGORIAS[clave(valor(fila, 'categoria'))]
      if (!titulo || !categoria) return null

      const estado = ESTADOS[clave(valor(fila, 'estado'))] || 'disponible'
      if (estado === 'oculto') return null

      let id = valor(fila, 'id') ? slug(valor(fila, 'id')) : slug(titulo)
      while (usados.has(id)) id += '-2'
      usados.add(id)

      const precioTexto = valor(fila, 'precio')
      return {
        id,
        categoria,
        titulo,
        ubicacion: valor(fila, 'ubicacion'),
        precio: numero(precioTexto),
        moneda: moneda(valor(fila, 'moneda'), precioTexto),
        estado,
        destacado: siNo(valor(fila, 'destacado')),
        descripcion: valor(fila, 'descripcion'),
        detalles: detalles(valor(fila, 'detalles')),
        formasPago: lista(valor(fila, 'formasPago')),
        imagenes: lista(valor(fila, 'imagenes')),
        instagram: valor(fila, 'instagram'),
      }
    })
    .filter(Boolean)
}

// Acepta el link "Publicar en la web" (pub?output=csv) o el link normal de la planilla
export function urlCSV(link) {
  if (!link) return ''
  if (/output=csv|format=csv/.test(link)) return link
  const publicado = link.match(/\/spreadsheets\/d\/e\/([^/]+)/)
  if (publicado) return `https://docs.google.com/spreadsheets/d/e/${publicado[1]}/pub?output=csv`
  const normal = link.match(/\/spreadsheets\/d\/([^/]+)/)
  if (normal) {
    const gid = (link.match(/[#&?]gid=(\d+)/) || [])[1] || '0'
    // Funciona si la planilla está compartida como "cualquier persona con el link puede ver"
    return `https://docs.google.com/spreadsheets/d/${normal[1]}/gviz/tq?tqx=out:csv&gid=${gid}`
  }
  return link
}

export async function cargarPlanilla(link) {
  const respuesta = await fetch(urlCSV(link), { cache: 'no-store' })
  if (!respuesta.ok) throw new Error(`La planilla respondió ${respuesta.status}`)
  const texto = await respuesta.text()
  if (texto.trimStart().startsWith('<')) throw new Error('La planilla no está publicada como CSV')
  return filasAArticulos(leerCSV(texto))
}
