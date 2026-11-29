import { IlustracionCategoria } from './Iconos'
import { urlFoto } from '../utils'

// Muestra la foto del artículo o, si no tiene, un recuadro neutro con la ilustración de la categoría
export default function Imagen({ articulo, indice = 0, className = '' }) {
  const src = articulo.imagenes?.[indice]
  if (src) {
    return (
      <img
        className={`imagen ${className}`}
        src={urlFoto(src, 800)}
        alt={articulo.titulo}
        loading="lazy"
      />
    )
  }
  return (
    <div className={`imagen imagen--vacia ${className}`} role="img" aria-label={articulo.titulo}>
      <IlustracionCategoria categoria={articulo.categoria} />
    </div>
  )
}
