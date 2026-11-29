import { useEffect, useState } from 'react'
import { IconoLink, IconoCheck, IconoWhatsApp, IconoFacebook, IconoX, IconoCompartir } from './Iconos'
import { formatearPrecio } from '../utils'

// Link directo al artículo: https://sitio/#id-del-articulo
const linkArticulo = (id) => `${window.location.origin}${window.location.pathname}#${id}`

const copiar = async (texto) => {
  try {
    await navigator.clipboard.writeText(texto)
    return true
  } catch {
    // Navegadores viejos o sin permiso de portapapeles
    const area = document.createElement('textarea')
    area.value = texto
    area.setAttribute('readonly', '')
    area.style.cssText = 'position:fixed;opacity:0'
    document.body.appendChild(area)
    area.select()
    let ok = false
    try { ok = document.execCommand('copy') } catch { ok = false }
    area.remove()
    return ok
  }
}

export default function Compartir({ articulo }) {
  const [copiado, setCopiado] = useState(false)
  const url = linkArticulo(articulo.id)
  const texto = `${articulo.titulo} — ${formatearPrecio(articulo.precio, articulo.moneda)}`
  const puedeCompartirNativo = typeof navigator !== 'undefined' && typeof navigator.share === 'function'

  useEffect(() => setCopiado(false), [articulo.id])

  const alCopiar = async () => {
    if (await copiar(url)) {
      setCopiado(true)
      setTimeout(() => setCopiado(false), 2200)
    }
  }

  const alCompartirNativo = () => {
    navigator.share({ title: articulo.titulo, text: texto, url }).catch(() => {})
  }

  const redes = [
    { nombre: 'WhatsApp', icono: <IconoWhatsApp />, href: `https://wa.me/?text=${encodeURIComponent(`${texto}\n${url}`)}` },
    { nombre: 'Facebook', icono: <IconoFacebook />, href: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}` },
    { nombre: 'X', icono: <IconoX />, href: `https://twitter.com/intent/tweet?text=${encodeURIComponent(texto)}&url=${encodeURIComponent(url)}` },
  ]

  return (
    <div className="compartir">
      <h4>Compartir esta publicación</h4>
      <div className="compartir__botones">
        <button type="button" className={`compartir__copiar ${copiado ? 'compartir__copiar--ok' : ''}`} onClick={alCopiar}>
          {copiado ? <IconoCheck /> : <IconoLink />}
          <span aria-live="polite">{copiado ? '¡Link copiado!' : 'Copiar link'}</span>
        </button>
        {redes.map((r) => (
          <a key={r.nombre} className="compartir__red" href={r.href} target="_blank" rel="noopener noreferrer" aria-label={`Compartir en ${r.nombre}`} title={r.nombre}>
            {r.icono}
          </a>
        ))}
        {puedeCompartirNativo && (
          <button type="button" className="compartir__red" onClick={alCompartirNativo} aria-label="Más opciones para compartir" title="Más opciones">
            <IconoCompartir />
          </button>
        )}
      </div>
    </div>
  )
}
