import { VENDEDOR } from '../config'
import { urlFoto } from '../utils'

const VALORES = [
  { titulo: 'Trato directo', texto: 'Cada consulta la respondo yo. Sin intermediarios ni vueltas.' },
  { titulo: 'Información clara', texto: 'Precio, estado y forma de pago a la vista desde el primer mensaje.' },
  { titulo: 'Todo en regla', texto: 'Papeles al día y operaciones hechas como corresponde.' },
]

const iniciales = (nombre) =>
  nombre.split(' ').filter(Boolean).slice(0, 3).map((p) => p[0].toUpperCase()).join('')

export default function QuienSomos() {
  return (
    <section className="quien" id="quien-somos">
      <div className="contenedor quien__fila">
        <div className="quien__retrato">
          {VENDEDOR.fotoResponsable ? (
            <img src={urlFoto(VENDEDOR.fotoResponsable, 800)} alt={VENDEDOR.responsable} />
          ) : (
            <span className="quien__iniciales" aria-hidden="true">{iniciales(VENDEDOR.responsable)}</span>
          )}
        </div>

        <div>
          <p className="portada__antetitulo">Quién somos</p>
          <h2 className="quien__nombre">{VENDEDOR.responsable}</h2>
          <p className="quien__texto">
            Me dedico a la compra y venta de vehículos, propiedades y tecnología en {VENDEDOR.ubicacion.split(',')[0]}.
            Trabajo con un criterio simple: publicar solo lo que conozco, con el precio claro y toda la información
            a la vista, y atender cada consulta de forma personal.
          </p>
          <p className="quien__texto">
            Ya sea que estés buscando comprar o que tengas algo para vender, la idea es la misma: que la operación
            sea seria, transparente y conveniente para las dos partes.
          </p>
          <ul className="quien__valores">
            {VALORES.map((v) => (
              <li key={v.titulo}>
                <h3>{v.titulo}</h3>
                <p>{v.texto}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
