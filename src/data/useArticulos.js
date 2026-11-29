import { useEffect, useState } from 'react'
import { PLANILLA } from '../config'
import { ARTICULOS } from './articulos'
import { cargarPlanilla } from './planilla'

const CLAVE_CACHE = 'catalogo-planilla'

const leerCache = () => {
  try { return JSON.parse(localStorage.getItem(CLAVE_CACHE)) || null } catch { return null }
}
const guardarCache = (lista) => {
  try { localStorage.setItem(CLAVE_CACHE, JSON.stringify(lista)) } catch { /* sin almacenamiento */ }
}

// Devuelve los artículos: desde la planilla de Google si está configurada,
// o los de ejemplo de articulos.js si no.
export default function useArticulos() {
  const [estado, setEstado] = useState(() => {
    if (!PLANILLA) return { articulos: ARTICULOS, cargando: false, error: false }
    // Mientras carga, muestra lo último que se vio (si hay) para que aparezca al instante
    const cache = leerCache()
    return { articulos: cache || [], cargando: !cache, error: false }
  })

  useEffect(() => {
    if (!PLANILLA) return
    let vigente = true
    cargarPlanilla(PLANILLA)
      .then((lista) => {
        if (!vigente) return
        guardarCache(lista)
        setEstado({ articulos: lista, cargando: false, error: false })
      })
      .catch((e) => {
        console.error('No se pudo leer la planilla:', e)
        if (vigente) setEstado((prev) => ({ ...prev, cargando: false, error: prev.articulos.length === 0 }))
      })
    return () => { vigente = false }
  }, [])

  return estado
}
