// =============================================================
//  ARTÍCULOS — para publicar uno nuevo, copiá un bloque { ... }
//  y cambiá los datos.
//
//  categoria:   'autos' | 'motos' | 'casas' | 'celulares'
//  ubicacion:   ciudad o localidad donde está el artículo (p. ej. 'Cosquín')
//  moneda:      'USD' | 'ARS'
//  estado:      'disponible' | 'reservado' | 'vendido'
//  imagenes:    una o varias fotos. Pueden ser rutas dentro de /public
//               (p. ej. 'img/hilux-1.jpg') o links de internet.
//               La primera es la portada. Si la lista está vacía se
//               muestra un recuadro neutro.
//               ⚠ Las fotos actuales son DE EJEMPLO (Unsplash):
//               reemplazalas por las reales de cada artículo.
//  instagram:   link a la publicación puntual (opcional).
//               Si se deja vacío, se usa el perfil de config.js
// =============================================================

export const CATEGORIAS = [
  { id: 'todos', nombre: 'Todo' },
  { id: 'autos', nombre: 'Autos' },
  { id: 'motos', nombre: 'Motos' },
  { id: 'casas', nombre: 'Propiedades' },
  { id: 'celulares', nombre: 'Celulares' },
]

export const ARTICULOS = [
  {
    id: 'toyota-hilux-2019',
    categoria: 'autos',
    titulo: 'Toyota Hilux SRV 2.8 4x4',
    ubicacion: 'Córdoba',
    precio: 32500,
    moneda: 'USD',
    estado: 'disponible',
    destacado: true,
    descripcion:
      'Único dueño, service oficial al día en concesionario. Cubiertas nuevas, cobertor de caja y enganche. Sin choques ni detalles de chapa. Se entrega con VTV vigente y papeles listos para transferir.',
    detalles: { Año: '2019', Kilómetros: '98.000 km', Combustible: 'Diésel', Caja: 'Automática' },
    formasPago: ['Efectivo (USD o ARS)', 'Transferencia bancaria', 'Recibo vehículo de menor valor'],
    imagenes: [
      'https://images.unsplash.com/photo-1714213624189-9a9fc8a0736a',
      'https://images.unsplash.com/photo-1759213281196-6c5e463b3021',
      'https://images.unsplash.com/photo-1631377875413-b1e3e660bfa2',
    ],
    instagram: '',
  },
  {
    id: 'vw-amarok-2017',
    categoria: 'autos',
    titulo: 'Volkswagen Amarok Highline V6',
    ubicacion: 'Cosquín',
    precio: 27900,
    moneda: 'USD',
    estado: 'reservado',
    destacado: false,
    descripcion:
      'Motor V6 3.0, muy cuidada. Interior de cuero sin desgaste, cámara de retroceso y pantalla multimedia. Ideal campo o ciudad.',
    detalles: { Año: '2017', Kilómetros: '124.000 km', Combustible: 'Diésel', Caja: 'Automática' },
    formasPago: ['Efectivo', 'Transferencia bancaria', 'Financiación con entrega del 50%'],
    imagenes: [
      'https://images.unsplash.com/photo-1758393640666-47f8f86c53f0',
      'https://images.unsplash.com/photo-1629807390858-2d19718c41d3',
      'https://images.unsplash.com/photo-1642392322281-4f173361551e',
    ],
    instagram: '',
  },
  {
    id: 'honda-xr250-2022',
    categoria: 'motos',
    titulo: 'Honda XR 250 Tornado',
    ubicacion: 'Villa Carlos Paz',
    precio: 6200,
    moneda: 'USD',
    estado: 'disponible',
    destacado: true,
    descripcion:
      'Impecable, siempre guardada bajo techo. Cubiertas mixtas al 80%, kit de arrastre nuevo. Papeles al día, lista para transferir.',
    detalles: { Año: '2022', Kilómetros: '8.500 km', Cilindrada: '250 cc' },
    formasPago: ['Efectivo', 'Transferencia bancaria'],
    imagenes: [
      'https://images.unsplash.com/photo-1743952861380-8378f1b1f97f',
      'https://images.unsplash.com/photo-1743952860709-c61627c0e710',
      'https://images.unsplash.com/photo-1743952860860-92db0bc5d2f5',
    ],
    instagram: '',
  },
  {
    id: 'yamaha-fz25-2021',
    categoria: 'motos',
    titulo: 'Yamaha FZ 25',
    ubicacion: 'Córdoba',
    precio: 5400000,
    moneda: 'ARS',
    estado: 'disponible',
    destacado: false,
    descripcion:
      'Excelente estado general, service hecho hace 500 km. Se entrega con casco y baúl trasero.',
    detalles: { Año: '2021', Kilómetros: '15.200 km', Cilindrada: '250 cc' },
    formasPago: ['Efectivo', 'Transferencia bancaria', 'Mercado Pago'],
    imagenes: [
      'https://images.unsplash.com/photo-1772057593713-13637183e1ba',
      'https://images.unsplash.com/photo-1792178607072-bb8ef7276cf5',
      'https://images.unsplash.com/photo-1759770384302-8bc811e29acb',
    ],
    instagram: '',
  },
  {
    id: 'casa-villa-allende',
    categoria: 'casas',
    titulo: 'Casa 3 dormitorios — Villa Allende',
    ubicacion: 'Villa Allende',
    precio: 145000,
    moneda: 'USD',
    estado: 'disponible',
    destacado: true,
    descripcion:
      'Casa en barrio tranquilo, lote de 600 m². Living-comedor con hogar, cocina independiente, galería con asador y pileta. Cochera para dos vehículos. Escritura al día.',
    detalles: { Superficie: '180 m² cubiertos', Lote: '600 m²', Dormitorios: '3', Baños: '2' },
    formasPago: ['Efectivo (USD)', 'Transferencia bancaria', 'Apto crédito hipotecario'],
    imagenes: [
      'https://images.unsplash.com/photo-1781578724586-55ed76e1757f',
      'https://images.unsplash.com/photo-1635108201418-0996823f4cc3',
      'https://images.unsplash.com/photo-1635108201275-f2858f087bd9',
      'https://images.unsplash.com/photo-1762545078318-8443881c2d83',
    ],
    instagram: '',
  },
  {
    id: 'depto-nueva-cordoba',
    categoria: 'casas',
    titulo: 'Departamento 1 dormitorio — Nueva Córdoba',
    ubicacion: 'Córdoba',
    precio: 68000,
    moneda: 'USD',
    estado: 'vendido',
    destacado: false,
    descripcion:
      'A estrenar, piso 6 con balcón al frente. Edificio con amenities: SUM, terraza y gimnasio.',
    detalles: { Superficie: '42 m²', Dormitorios: '1', Baños: '1', Piso: '6°' },
    formasPago: ['Efectivo (USD)', 'Transferencia bancaria'],
    imagenes: [
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688',
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267',
      'https://images.unsplash.com/photo-1560448075-cbc16bb4af8e',
    ],
    instagram: '',
  },
  {
    id: 'iphone-15-pro',
    categoria: 'celulares',
    titulo: 'iPhone 15 Pro 256 GB',
    ubicacion: 'Córdoba',
    precio: 1050,
    moneda: 'USD',
    estado: 'disponible',
    destacado: false,
    descripcion:
      'Color titanio natural. Batería al 94%, sin marcas ni golpes. Se entrega en caja con cable original y funda.',
    detalles: { Almacenamiento: '256 GB', Batería: '94%', Estado: 'Como nuevo' },
    formasPago: ['Efectivo', 'Transferencia bancaria', 'Mercado Pago (con recargo)'],
    imagenes: [
      'https://images.unsplash.com/photo-1613727798351-6873d1836998',
      'https://images.unsplash.com/photo-1677155699495-bca80823ba03',
      'https://images.unsplash.com/photo-1596018653491-d65730d20e2b',
    ],
    instagram: '',
  },
  {
    id: 'samsung-s24-ultra',
    categoria: 'celulares',
    titulo: 'Samsung Galaxy S24 Ultra 512 GB',
    ubicacion: 'Cosquín',
    precio: 1180000,
    moneda: 'ARS',
    estado: 'disponible',
    destacado: false,
    descripcion:
      'Liberado, con S Pen. Pantalla con film protector desde el primer día. Garantía oficial vigente.',
    detalles: { Almacenamiento: '512 GB', Batería: '98%', Estado: 'Excelente' },
    formasPago: ['Efectivo', 'Transferencia bancaria', 'Tarjeta de crédito (cuotas con recargo)'],
    imagenes: [
      'https://images.unsplash.com/photo-1772182088219-f9a2db8e0aac',
      'https://images.unsplash.com/photo-1738830223726-151adcd58131',
      'https://images.unsplash.com/photo-1581508473167-1c80505e5e8b',
    ],
    instagram: '',
  },
]
