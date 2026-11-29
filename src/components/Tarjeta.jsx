import Imagen from './Imagen'
import { formatearPrecio, ETIQUETA_ESTADO } from '../utils'
import { CATEGORIAS } from '../data/articulos'
import { IconoUbicacion } from './Iconos'

export default function Tarjeta({ articulo, onAbrir }) {
  const categoria = CATEGORIAS.find((c) => c.id === articulo.categoria)?.nombre
  const detalles = Object.values(articulo.detalles || {}).slice(0, 3)

  return (
    <article className={`tarjeta ${articulo.estado === 'vendido' ? 'tarjeta--vendido' : ''}`}>
      <button className="tarjeta__boton" onClick={() => onAbrir(articulo)} aria-label={`Ver ${articulo.titulo}`}>
        <div className="tarjeta__media">
          <Imagen articulo={articulo} />
          {articulo.estado !== 'disponible' && (
            <span className={`estado estado--${articulo.estado}`}>{ETIQUETA_ESTADO[articulo.estado]}</span>
          )}
        </div>
        <div className="tarjeta__cuerpo">
          <div className="tarjeta__meta">
            <p className="tarjeta__categoria">{categoria}</p>
            {articulo.ubicacion && (
              <span className="ubicacion"><IconoUbicacion /> {articulo.ubicacion}</span>
            )}
          </div>
          <h3 className="tarjeta__titulo">{articulo.titulo}</h3>
          {detalles.length > 0 && <p className="tarjeta__detalles">{detalles.join(' · ')}</p>}
          <div className="tarjeta__pie">
            <span className="precio">{formatearPrecio(articulo.precio, articulo.moneda)}</span>
            <span className="tarjeta__ver">Ver detalle</span>
          </div>
        </div>
      </button>
    </article>
  )
}
