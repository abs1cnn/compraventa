import Imagen from './Imagen'
import { formatearPrecio } from '../utils'

const TITULOS = {
  autos: 'Vehículos relacionados',
  motos: 'Vehículos relacionados',
  casas: 'Propiedades relacionadas',
  celulares: 'Celulares relacionados',
}

// Hasta 3 artículos parecidos: misma categoría (o vehículo si es auto/moto),
// primero los de la misma ciudad, sin los vendidos.
export function buscarRelacionados(articulo, todos, cantidad = 3) {
  const esVehiculo = (c) => c === 'autos' || c === 'motos'
  const parecido = (a) =>
    a.categoria === articulo.categoria || (esVehiculo(a.categoria) && esVehiculo(articulo.categoria))
  return todos
    .filter((a) => a.id !== articulo.id && a.estado !== 'vendido' && parecido(a))
    .sort((a, b) =>
      Number(b.categoria === articulo.categoria) - Number(a.categoria === articulo.categoria) ||
      Number(b.ubicacion === articulo.ubicacion) - Number(a.ubicacion === articulo.ubicacion) ||
      Number(b.destacado) - Number(a.destacado))
    .slice(0, cantidad)
}

export default function Relacionados({ articulo, lista, onAbrir }) {
  if (!lista.length) return null
  return (
    <section className="relacionados">
      <h3>{TITULOS[articulo.categoria] || 'Artículos relacionados'}</h3>
      <div className="relacionados__grilla">
        {lista.map((a) => (
          <button key={a.id} type="button" className="relacionado" onClick={() => onAbrir(a)}>
            <div className="relacionado__foto"><Imagen articulo={a} /></div>
            <div className="relacionado__texto">
              <span className="relacionado__titulo">{a.titulo}</span>
              <span className="relacionado__precio">{formatearPrecio(a.precio, a.moneda)}</span>
              {a.ubicacion && <span className="relacionado__lugar">{a.ubicacion}</span>}
            </div>
          </button>
        ))}
      </div>
    </section>
  )
}
