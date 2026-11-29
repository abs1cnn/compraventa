import { VENDEDOR, linkWhatsApp, linkInstagram } from '../config'
import { IconoWhatsApp, IconoInstagram } from './Iconos'

const PASOS = [
  { titulo: 'Contame qué tenés', texto: 'Mandame fotos, año, estado y el precio que tenés en mente.' },
  { titulo: 'Te doy una respuesta', texto: 'Lo evalúo y te paso una propuesta concreta, sin vueltas.' },
  { titulo: 'Cerramos el trato', texto: 'Compra directa o publicación en este catálogo. Vos elegís.' },
]

const RUBROS = ['Autos', 'Motos', 'Propiedades', 'Celulares']

export default function Vender() {
  const mensaje = 'Hola, tengo algo para vender. Te cuento: '

  return (
    <section className="vender" id="vender">
      <div className="contenedor vender__fila">
        <div className="vender__texto">
          <p className="portada__antetitulo">Compro y publico</p>
          <h2 className="vender__titulo">¿Tenés algo para vender? Hablemos.</h2>
          <p className="vender__bajada">
            Si querés vender tu vehículo, propiedad o celular, escribime. Respondo personalmente y el trato es directo.
          </p>
          <ul className="vender__rubros">
            {RUBROS.map((r) => <li key={r}>{r}</li>)}
          </ul>
          <div className="vender__acciones">
            <a className="btn btn--whatsapp" href={linkWhatsApp(mensaje)} target="_blank" rel="noopener noreferrer">
              <IconoWhatsApp /> Escribime por WhatsApp
            </a>
            <a className="btn btn--secundario" href={linkInstagram()} target="_blank" rel="noopener noreferrer">
              <IconoInstagram /> @{VENDEDOR.instagram}
            </a>
          </div>
        </div>

        <ol className="vender__pasos">
          {PASOS.map((p, i) => (
            <li key={p.titulo}>
              <span className="vender__numero">{String(i + 1).padStart(2, '0')}</span>
              <div>
                <h3>{p.titulo}</h3>
                <p>{p.texto}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
