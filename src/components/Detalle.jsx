import { useEffect, useRef } from 'react'
import Carrusel from './Carrusel'
import Compartir from './Compartir'
import Relacionados from './Relacionados'
import { IconoCerrar, IconoWhatsApp, IconoUbicacion } from './Iconos'
import { formatearPrecio, ETIQUETA_ESTADO } from '../utils'
import { CATEGORIAS } from '../data/articulos'
import { linkWhatsApp } from '../config'

export default function Detalle({ articulo, relacionados = [], onAbrir, onCerrar }) {
  const panel = useRef(null)

  // Al pasar a un artículo relacionado, vuelve arriba del detalle
  useEffect(() => { panel.current?.scrollTo({ top: 0 }) }, [articulo.id])

  useEffect(() => {
    const alPresionar = (e) => { if (e.key === 'Escape') onCerrar() }
    document.addEventListener('keydown', alPresionar)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', alPresionar)
      document.body.style.overflow = ''
    }
  }, [onCerrar])

  const categoria = CATEGORIAS.find((c) => c.id === articulo.categoria)?.nombre
  const precio = formatearPrecio(articulo.precio, articulo.moneda)
  const mensaje = `Hola, me interesa "${articulo.titulo}"${articulo.ubicacion ? ` (${articulo.ubicacion})` : ''} publicado a ${precio}. ¿Sigue disponible?`
  const vendido = articulo.estado === 'vendido'

  return (
    <div className="modal" onClick={onCerrar} role="dialog" aria-modal="true" aria-labelledby="detalle-titulo">
      <div className="modal__panel" ref={panel} onClick={(e) => e.stopPropagation()}>
        <button className="modal__cerrar" onClick={onCerrar} aria-label="Cerrar">
          <IconoCerrar />
        </button>

        <div className="detalle__galeria">
          <Carrusel key={articulo.id} articulo={articulo} />
        </div>

        <div className="detalle__info">
          <p className="tarjeta__categoria">
            {categoria}
            {articulo.estado !== 'disponible' && (
              <span className={`estado estado--${articulo.estado} estado--en-linea`}>{ETIQUETA_ESTADO[articulo.estado]}</span>
            )}
          </p>
          <h2 id="detalle-titulo" className="detalle__titulo">{articulo.titulo}</h2>
          <p className="detalle__precio">{precio}</p>
          {articulo.ubicacion && (
            <p className="ubicacion ubicacion--detalle"><IconoUbicacion size={16} /> {articulo.ubicacion}</p>
          )}

          <p className="detalle__descripcion">{articulo.descripcion}</p>

          {articulo.detalles && (
            <dl className="ficha">
              {Object.entries(articulo.detalles).map(([clave, valor]) => (
                <div key={clave} className="ficha__fila">
                  <dt>{clave}</dt>
                  <dd>{valor}</dd>
                </div>
              ))}
            </dl>
          )}

          {articulo.formasPago?.length > 0 && (
            <div className="pagos">
              <h4>Formas de pago</h4>
              <ul>
                {articulo.formasPago.map((f) => <li key={f}>{f}</li>)}
              </ul>
            </div>
          )}

          <div className="detalle__acciones">
            {!vendido && (
              <a className="btn btn--whatsapp" href={linkWhatsApp(mensaje)} target="_blank" rel="noopener noreferrer">
                <IconoWhatsApp /> Consultar por WhatsApp
              </a>
            )}
          </div>

          <Compartir articulo={articulo} />
        </div>

        <Relacionados articulo={articulo} lista={relacionados} onAbrir={onAbrir} />
      </div>
    </div>
  )
}
