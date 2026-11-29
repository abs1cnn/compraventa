import { useEffect, useRef, useState } from 'react'
import Imagen from './Imagen'
import { IconoFlecha } from './Iconos'
import { urlFoto } from '../utils'

// Carrusel de fotos del modal: flechas, deslizar con el dedo, teclado y miniaturas.
// Con una sola foto no muestra controles; sin fotos muestra el recuadro de la categoría.
export default function Carrusel({ articulo }) {
  const fotos = articulo.imagenes || []
  const total = fotos.length
  const [actual, setActual] = useState(0)
  const [arrastre, setArrastre] = useState(0)
  const inicio = useRef(null)
  const miniaturas = useRef(null)

  const ir = (i) => setActual(((i % total) + total) % total)

  // Flechas del teclado
  useEffect(() => {
    if (total < 2) return
    const alPresionar = (e) => {
      if (e.key === 'ArrowRight') setActual((a) => (a + 1) % total)
      if (e.key === 'ArrowLeft') setActual((a) => (a - 1 + total) % total)
    }
    document.addEventListener('keydown', alPresionar)
    return () => document.removeEventListener('keydown', alPresionar)
  }, [total])

  // Mantiene visible la miniatura activa
  useEffect(() => {
    miniaturas.current?.children[actual]?.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' })
  }, [actual])

  if (total === 0) {
    return (
      <div className="carrusel">
        <div className="carrusel__visor"><Imagen articulo={articulo} /></div>
      </div>
    )
  }

  // Deslizar con el dedo o arrastrar con el mouse
  const alBajar = (e) => {
    if (total < 2 || e.target.closest('button')) return
    inicio.current = e.clientX
    e.currentTarget.setPointerCapture(e.pointerId)
  }
  const alMover = (e) => {
    if (inicio.current !== null) setArrastre(e.clientX - inicio.current)
  }
  const alSoltar = (e) => {
    if (inicio.current === null) return
    const ancho = e.currentTarget.offsetWidth
    if (Math.abs(arrastre) > Math.min(60, ancho * 0.15)) ir(actual + (arrastre < 0 ? 1 : -1))
    inicio.current = null
    setArrastre(0)
  }

  return (
    <div className="carrusel">
      <div
        className="carrusel__visor"
        onPointerDown={alBajar}
        onPointerMove={alMover}
        onPointerUp={alSoltar}
        onPointerCancel={alSoltar}
      >
        <div
          className={`carrusel__pista ${arrastre ? 'carrusel__pista--arrastrando' : ''}`}
          style={{ transform: `translateX(calc(${-actual * 100}% + ${arrastre}px))` }}
        >
          {fotos.map((src, i) => (
            <div className="carrusel__foto" key={src + i} aria-hidden={i !== actual}>
              <img src={urlFoto(src, 1400)} alt={`${articulo.titulo} — foto ${i + 1} de ${total}`} draggable="false" loading={i === 0 ? 'eager' : 'lazy'} />
            </div>
          ))}
        </div>

        {total > 1 && (
          <>
            <button className="carrusel__flecha carrusel__flecha--izq" onClick={() => ir(actual - 1)} aria-label="Foto anterior">
              <IconoFlecha dir="izq" />
            </button>
            <button className="carrusel__flecha carrusel__flecha--der" onClick={() => ir(actual + 1)} aria-label="Foto siguiente">
              <IconoFlecha dir="der" />
            </button>
            <span className="carrusel__contador">{actual + 1} / {total}</span>
            <div className="carrusel__puntos">
              {fotos.map((_, i) => (
                <button key={i} className={i === actual ? 'activo' : ''} onClick={() => ir(i)} aria-label={`Ir a la foto ${i + 1}`} />
              ))}
            </div>
          </>
        )}
      </div>

      {total > 1 && (
        <div className="carrusel__miniaturas" ref={miniaturas}>
          {fotos.map((src, i) => (
            <button key={src + i} className={i === actual ? 'activa' : ''} onClick={() => ir(i)} aria-label={`Ver foto ${i + 1}`}>
              <img src={urlFoto(src, 200)} alt="" loading="lazy" draggable="false" />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
