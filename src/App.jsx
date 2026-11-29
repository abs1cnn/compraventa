import { useMemo, useState, useCallback, useEffect } from 'react'
import Vender from './components/Vender'
import QuienSomos from './components/QuienSomos'
import { CATEGORIAS } from './data/articulos'
import useArticulos from './data/useArticulos'
import { VENDEDOR, linkWhatsApp, linkInstagram } from './config'
import Tarjeta from './components/Tarjeta'
import Detalle from './components/Detalle'
import { buscarRelacionados } from './components/Relacionados'
import { IconoWhatsApp, IconoInstagram, IconoBuscar, IconoLuna, IconoSol } from './components/Iconos'
import { urlFoto } from './utils'

const ORDEN_ESTADO = { disponible: 0, reservado: 1, vendido: 2 }

export default function App() {
  const { articulos, cargando, error } = useArticulos()
  const [categoria, setCategoria] = useState('todos')
  const [busqueda, setBusqueda] = useState('')
  const [orden, setOrden] = useState('destacados')
  const [lugar, setLugar] = useState('todas')
  const [abierto, setAbierto] = useState(null)

  // Modo noche: recuerda la elección; si no hay, usa la del sistema
  const [tema, setTema] = useState(() => {
    try {
      const guardado = localStorage.getItem('tema')
      if (guardado) return guardado
    } catch { /* sin almacenamiento */ }
    return window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'oscuro' : 'claro'
  })
  useEffect(() => {
    document.documentElement.dataset.tema = tema
    try { localStorage.setItem('tema', tema) } catch { /* sin almacenamiento */ }
  }, [tema])
  const cambiarTema = () => setTema((t) => (t === 'oscuro' ? 'claro' : 'oscuro'))

  const irA = (id) => (e) => {
    e.preventDefault()
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  // Permite compartir el link de un artículo puntual: .../#toyota-hilux-2019
  useEffect(() => {
    const desdeHash = () => {
      const id = decodeURIComponent(window.location.hash.slice(1))
      setAbierto(articulos.find((a) => a.id === id) || null)
    }
    desdeHash()
    window.addEventListener('hashchange', desdeHash)
    return () => window.removeEventListener('hashchange', desdeHash)
  }, [articulos])

  const abrir = useCallback((a) => { window.location.hash = a.id }, [])
  const cerrar = useCallback(() => {
    history.replaceState(null, '', window.location.pathname + window.location.search)
    setAbierto(null)
  }, [])

  const conteo = useMemo(() => {
    const c = { todos: articulos.length }
    articulos.forEach((a) => { c[a.categoria] = (c[a.categoria] || 0) + 1 })
    return c
  }, [articulos])

  const ubicaciones = useMemo(
    () => [...new Set(articulos.map((a) => a.ubicacion).filter(Boolean))].sort((a, b) => a.localeCompare(b, 'es')),
    [articulos],
  )

  const visibles = useMemo(() => {
    const texto = busqueda.trim().toLowerCase()
    const lista = articulos.filter((a) =>
      (categoria === 'todos' || a.categoria === categoria) &&
      (lugar === 'todas' || a.ubicacion === lugar) &&
      (!texto || `${a.titulo} ${a.descripcion} ${a.ubicacion || ''}`.toLowerCase().includes(texto)),
    )
    return lista.sort((a, b) => {
      const porEstado = ORDEN_ESTADO[a.estado] - ORDEN_ESTADO[b.estado]
      if (porEstado !== 0) return porEstado
      // Para ordenar por precio solo se comparan artículos de la misma moneda; USD primero
      if (orden === 'menor' || orden === 'mayor') {
        if (a.moneda !== b.moneda) return a.moneda === 'USD' ? -1 : 1
        return orden === 'menor' ? a.precio - b.precio : b.precio - a.precio
      }
      return Number(b.destacado) - Number(a.destacado)
    })
  }, [articulos, categoria, busqueda, orden, lugar])

  return (
    <>
      <header className="encabezado">
        <div className="contenedor encabezado__fila">
          <a href="#" className="marca" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }) }}>
            {VENDEDOR.sigla && <span className="marca__sigla">{VENDEDOR.sigla}</span>}
            <span className="marca__nombre">{VENDEDOR.nombre}</span>
          </a>
          <nav className="encabezado__redes">
            <a href="#catalogo" className="encabezado__link encabezado__link--secundario" onClick={irA('catalogo')}>
              Catálogo
            </a>
            <a href="#quien-somos" className="encabezado__link encabezado__link--secundario" onClick={irA('quien-somos')}>
              Quién somos
            </a>
            <a href="#vender" className="encabezado__link" onClick={irA('vender')}>
              Quiero vender
            </a>
            <a href={linkInstagram()} target="_blank" rel="noopener noreferrer" aria-label="Instagram"><IconoInstagram /></a>
            <button type="button" className="tema" onClick={cambiarTema} aria-label={tema === 'oscuro' ? 'Pasar a modo día' : 'Pasar a modo noche'} title={tema === 'oscuro' ? 'Modo día' : 'Modo noche'}>
              {tema === 'oscuro' ? <IconoSol /> : <IconoLuna />}
            </button>
            <a className="btn btn--whatsapp btn--chico" href={linkWhatsApp('Hola, vi tu página y quería hacer una consulta.')} target="_blank" rel="noopener noreferrer">
              <IconoWhatsApp size={16} /> <span>Contacto</span>
            </a>
          </nav>
        </div>
      </header>

      <section className="portada">
        {VENDEDOR.fotoPortada && (
          <img className="portada__fondo" src={urlFoto(VENDEDOR.fotoPortada, 2000)} alt="" aria-hidden="true" fetchpriority="high" />
        )}
        <div className="contenedor portada__contenido">
          <p className="portada__antetitulo">{VENDEDOR.ubicacion}</p>
          <h1 className="portada__titulo">Compra y venta de vehículos, propiedades y tecnología.</h1>
          <p className="portada__lema">{VENDEDOR.lema}</p>
          <a href="#catalogo" className="btn btn--dorado" onClick={irA('catalogo')}>
            Ver catálogo
          </a>
          {VENDEDOR.responsable && (
            <div className="portada__firma">
              {VENDEDOR.sigla && <span className="portada__firma-sigla" aria-hidden="true">{VENDEDOR.sigla}</span>}
              <div>
                <span className="portada__firma-nombre">{VENDEDOR.responsable}</span>
                <span className="portada__firma-rol">Responsable · Atención personalizada</span>
              </div>
            </div>
          )}
        </div>
      </section>

      <main id="catalogo" className="contenedor catalogo">
        <div className="filtros">
          <div className="categorias" role="tablist" aria-label="Categorías">
            {CATEGORIAS.map((c) => (
              <button
                key={c.id}
                role="tab"
                aria-selected={categoria === c.id}
                className={`categoria ${categoria === c.id ? 'categoria--activa' : ''}`}
                onClick={() => setCategoria(c.id)}
              >
                {c.nombre} <span className="categoria__conteo">{conteo[c.id] || 0}</span>
              </button>
            ))}
          </div>
          <div className="filtros__derecha">
            <label className="buscador">
              <IconoBuscar />
              <input type="search" placeholder="Buscar…" value={busqueda} onChange={(e) => setBusqueda(e.target.value)} aria-label="Buscar artículos" />
            </label>
            {ubicaciones.length > 1 && (
              <select value={lugar} onChange={(e) => setLugar(e.target.value)} aria-label="Ubicación">
                <option value="todas">Todas las ubicaciones</option>
                {ubicaciones.map((u) => <option key={u} value={u}>{u}</option>)}
              </select>
            )}
            <select value={orden} onChange={(e) => setOrden(e.target.value)} aria-label="Ordenar">
              <option value="destacados">Destacados</option>
              <option value="menor">Menor precio</option>
              <option value="mayor">Mayor precio</option>
            </select>
          </div>
        </div>

        {cargando ? (
          <div className="grilla" aria-busy="true" aria-label="Cargando catálogo">
            {Array.from({ length: 4 }, (_, i) => <div key={i} className="tarjeta tarjeta--cargando" />)}
          </div>
        ) : error ? (
          <div className="vacio">
            <p>No pudimos cargar el catálogo en este momento.</p>
            <a className="btn btn--whatsapp" href={linkWhatsApp('Hola, quería consultar qué tenés disponible.')} target="_blank" rel="noopener noreferrer">
              <IconoWhatsApp /> Consultá por WhatsApp
            </a>
          </div>
        ) : visibles.length > 0 ? (
          <div className="grilla">
            {visibles.map((a) => <Tarjeta key={a.id} articulo={a} onAbrir={abrir} />)}
          </div>
        ) : (
          <p className="vacio">{articulos.length ? 'No hay artículos que coincidan con la búsqueda.' : 'Pronto vamos a publicar nuevos artículos.'}</p>
        )}
      </main>

      <QuienSomos />

      <Vender />

      <section className="contacto">
        <div className="contenedor contacto__fila">
          <div>
            <h2>¿Buscás algo que no está publicado?</h2>
            <p>Escribime y te aviso cuando ingrese. También recibo vehículos como parte de pago.</p>
          </div>
          <div className="contacto__acciones">
            <a className="btn btn--whatsapp" href={linkWhatsApp('Hola, estoy buscando...')} target="_blank" rel="noopener noreferrer">
              <IconoWhatsApp /> WhatsApp
            </a>
            <a className="btn btn--claro" href={linkInstagram()} target="_blank" rel="noopener noreferrer">
              <IconoInstagram /> @{VENDEDOR.instagram}
            </a>
          </div>
        </div>
      </section>

      <footer className="pie">
        <div className="contenedor pie__fila">
          <span>© {new Date().getFullYear()} {[VENDEDOR.sigla, VENDEDOR.nombre].filter(Boolean).join(' ')}</span>
          <span>Los precios pueden modificarse sin previo aviso.</span>
        </div>
      </footer>

      <a className="flotante" href={linkWhatsApp('Hola, quería hacer una consulta.')} target="_blank" rel="noopener noreferrer" aria-label="Escribir por WhatsApp">
        <IconoWhatsApp size={28} />
      </a>

      {abierto && (
        <Detalle articulo={abierto} relacionados={buscarRelacionados(abierto, articulos)} onAbrir={abrir} onCerrar={cerrar} />
      )}
    </>
  )
}
