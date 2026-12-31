import provisionalCatalogo from './catalogo.provisional.json'

export const CATARO_META = {
  nombre: 'CATARO',
  whatsapp: '573000000000',
  heroImage: '/images/cataro-hero-editorial.jpg',
  logoArana: '/images/logo-arana-cataro.svg',
  lookbookCirculos: [
    '/images/lookbook-circulo-1.jpg',
    '/images/lookbook-circulo-2.jpg',
    '/images/lookbook-circulo-3.jpg',
  ],
  seccionesCanva: [
    { id: 'Prendas Superiores', labelTop: 'PRENDAS', labelScript: 'Superiores' },
    { id: 'Prendas Inferiores', labelTop: 'PRENDAS', labelScript: 'Inferiores' },
    { id: 'Bolsos y Accesorios', labelTop: 'BOLSOS', labelScript: 'y Accesorios' },
    { id: 'Enterizos', labelTop: '', labelScript: 'Enterizos' },
  ],
  manifiestoMano: {
    tituloTop: 'ACERCA',
    tituloScript: 'De la Marca',
    parrafos: [
      'CATARO nace de la necesidad de explorar. De transformar ideas en piezas, experimentar con materiales, formas y herrajes, y construir universos que evolucionan con cada colección.',
      'No nos interesa encajar en una sola categoría. Nos movemos entre la indumentaria y el objeto, entre lo funcional y lo experimental, entre lo que se viste y lo que se lleva.',
      'Cada pieza es una forma de materializar una idea, construir una identidad y vestir aquello que imaginamos.',
    ],
    cierre: 'CATARO ES EL RESULTADO DE VESTIR LO QUE IMAGINAMOS.',
    pie: 'PRENDAS CONSTRUIDAS ARTESANALMENTE A PARTIR DE LA EXPLORACIÓN DE MATERIALES, FORMAS Y HERRAJES.',
  },
}

const IMAGE_MAP = {
  'blusa-asimetrica-negro': '/images/blusa-asimetrica-negro.jpg',
  'blusa-asimetrica-blanco': '/images/blusa-asimetrica-blanco.jpg',
  'blusa-asimetrica-vino': '/images/blusa-asimetrica-vino.jpg',
  'jacket-puas-gris': '/images/jacket-puas-gris.jpg',
  'jacket-puas-blanco': '/images/jacket-puas-blanco.jpg',
  'jacket-puas-negro': '/images/jacket-puas-negro.jpg',
  'abrigo-de-pelo-rojo': '/images/abrigo-de-pelo-rojo.jpg',
  'esqueleto-silver': '/images/esqueleto-silver.jpg',
  'jacket-cuerina-negro': '/images/jacket-cuerina-negro.jpg',
  'pant-cargo-drill': '/images/pant-cargo-drill.jpg',
  'pant-black-pana': '/images/pant-black-pana.jpg',
  'pant-bondage-pana': '/images/pant-bondage-pana.jpg',
  'falda-bondage-negro': '/images/falda-bondage-negro.jpg',
  'falda-bondage-blanco': '/images/falda-bondage-blanco.jpg',
  'falda-bondage-vino': '/images/falda-bondage-vino.jpg',
  'pant-cuerina-negro': '/images/pant-cuerina-negro.jpg',
  'bolso-onyx-negro': '/images/bolso-onyx-negro.jpg',
  'bolso-onyx-silver': '/images/bolso-onyx-silver.jpg',
  'bolso-onyx-vino': '/images/bolso-onyx-vino.jpg',
  'bolso-reptil-negro': '/images/bolso-reptil-negro.jpg',
  'bolso-reptil-plateado': '/images/bolso-reptil-plateado.jpg',
  'bolso-reptil-blanco': '/images/bolso-reptil-blanco.jpg',
  'bolso-reptil-negro-con-peluche': '/images/bolso-reptil-negro-con-peluche.jpg',
  'bolso-reptil-vino': '/images/bolso-reptil-vino.jpg',
  'bolso-reptil-vino-con-peluche': '/images/bolso-reptil-vino-con-peluche.jpg',
  'bolso-reptil-blanco-con-peluche': '/images/bolso-reptil-blanco-con-peluche.jpg',
  'bolso-cow-en-cuero-negro-y-de-pelo': '/images/bolso-cow-cuero-negro-pelo.jpg',
  'sobre-cow-cuero-100': '/images/sobre-cow-cuero-100.jpg',
  'bolso-mini-onyx-negro': '/images/bolso-mini-onyx-negro.jpg',
  'bolso-mini-onyx-plateado': '/images/bolso-mini-onyx-plateado.jpg',
  'bolso-mini-onyx-vino-tinto': '/images/bolso-mini-onyx-vino-tinto.jpg',
  'bolso-star-negro': '/images/bolso-star-negro.jpg',
  'nix-negro': '/images/nix-negro.jpg',
  'nix-pelo-de-vaca': '/images/nix-pelo-de-vaca.jpg',
  'nix-negro-2': '/images/nix-negro-2.jpg',
  'nix-dorado': '/images/nix-dorado.jpg',
  'nix-verde-oscuro': '/images/nix-verde-oscuro.jpg',
  'nix-pelo-de-vaca-2': '/images/nix-pelo-de-vaca-2.jpg',
  'nix-vino-tinto': '/images/nix-vino-tinto.jpg',
  'nix-hueso': '/images/nix-hueso.jpg',
  'enterizo-con-escote-en-espalda-vino': '/images/enterizo-escote-espalda-vino.jpg',
  'enterizo-con-escote-en-espalda-blanco': '/images/enterizo-escote-espalda-blanco.jpg',
  'enterizo-con-escote-en-espalda-negro': '/images/enterizo-escote-espalda-negro.jpg',
}

export const MODELOS_3D_BOLSOS = [
  {
    id: 'bolso-onyx',
    nombre: 'BOLSO ONYX',
    modelo_glb: '/models/bolso-mvp.glb',
    medidas: '24 x 16 x 8 cm',
    precio_base: 140000,
    permite_color_cuerina: true,
    permite_peluche: false,
    nota: 'Cuerina editable en vivo · No admite correa con peluche.',
  },
  {
    id: 'bolso-reptil-puas',
    nombre: 'BOLSO REPTIL · PÚAS',
    modelo_glb: '/models/bolso-reptil.glb',
    medidas: 'Hobo con púas y ojalillos',
    precio_base: 130000,
    permite_color_cuerina: true,
    permite_peluche: true,
    nota: 'Textura procedural de escamas de reptil + opción de correa con peluche.',
  },
  {
    id: 'bolso-cow',
    nombre: 'BOLSO COW',
    modelo_glb: '/models/bolso-cow.glb',
    medidas: 'Cuero y pelo de vaca',
    precio_base: 160000,
    permite_color_cuerina: true,
    permite_peluche: true,
    nota: 'Solo la cuerina cambia de color; el pelo de vaca conserva su textura natural.',
  },
  {
    id: 'sobre-cow',
    nombre: 'SOBRE COW',
    modelo_glb: '/models/sobre-cow.glb',
    medidas: 'Cuero 100% pelo de vaca',
    precio_base: 120000,
    permite_color_cuerina: false,
    permite_peluche: true,
    nota: '100% pelo de vaca natural (color fijo) · Herrajes y extra personalizables.',
  },
]

export const PERSONALIZACION_3D = {
  cuerinas: [
    { id: 'negro', nombre: 'Negro', hex: '#141414', roughness: 0.48, metalness: 0.12, extra: 0 },
    { id: 'vino', nombre: 'Vino', hex: '#4A1220', roughness: 0.45, metalness: 0.15, extra: 0 },
    { id: 'silver', nombre: 'Plata Metalizado', hex: '#B8BDC4', roughness: 0.22, metalness: 0.88, extra: 0 },
    { id: 'blanco', nombre: 'Blanco', hex: '#F4F3EF', roughness: 0.58, metalness: 0.05, extra: 0 },
  ],
  herrajes: [
    { id: 'plata', nombre: 'Plata', hex: '#D8DCE3', metalness: 0.94, roughness: 0.18, extra: 0 },
    { id: 'dorado', nombre: 'Dorado', hex: '#D4AF37', metalness: 0.94, roughness: 0.2, extra: 12000 },
  ],
  taches: [
    { id: 'sin-extra', nombre: 'Sin peluche', visible: false, extra: 0 },
    { id: 'peluche', nombre: 'Correa con peluche', visible: true, extra: 10000 },
  ],
}

export function getCatalogoNormalizado() {
  const rawList = Array.isArray(provisionalCatalogo)
    ? provisionalCatalogo
    : provisionalCatalogo?.productos || provisionalCatalogo?.items || []

  if (!Array.isArray(rawList)) {
    return []
  }

  return rawList
    .filter((item) => item && typeof item.id === 'string' && typeof item.nombre === 'string')
    .map((item) => {
      const id = item.id
      const esBolsoOnyx = id.startsWith('bolso-onyx')
      const esBolsoReptil = id.startsWith('bolso-reptil')
      const esBolsoCow = id.startsWith('bolso-cow')
      const esSobreCow = id.startsWith('sobre-cow')
      const esBolsoCon3D = esBolsoOnyx || esBolsoReptil || esBolsoCow || esSobreCow

      let modeloGlb = null
      let modelo3dId = null

      if (esBolsoOnyx) {
        modeloGlb = '/models/bolso-mvp.glb'
        modelo3dId = 'bolso-onyx'
      } else if (esBolsoReptil) {
        modeloGlb = '/models/bolso-reptil.glb'
        modelo3dId = 'bolso-reptil-puas'
      } else if (esBolsoCow) {
        modeloGlb = '/models/bolso-cow.glb'
        modelo3dId = 'bolso-cow'
      } else if (esSobreCow) {
        modeloGlb = '/models/sobre-cow.glb'
        modelo3dId = 'sobre-cow'
      }

      return {
        ...item,
        moneda: item.moneda || 'COP',
        imagen: item.imagen || IMAGE_MAP[id] || null,
        tiene_3d: esBolsoCon3D,
        modelo_glb: modeloGlb,
        modelo3dId,
      }
    })
}

export function formatCOP(valor) {
  return `$ ${Number(valor || 0).toLocaleString('es-CO')}`
}

export function buildWhatsAppUrl(item, extraConfig = null) {
  const precioFinal = (item?.precio || 0) + (extraConfig?.extraTotal || 0)
  const lineas = [
    `Hola CATARO, quiero cotizar: ${item?.nombre || 'Producto'}`,
    item?.tipo ? `Tipo: ${item.tipo}` : null,
    item?.color ? `Color: ${item.color}` : null,
    item?.material ? `Material: ${item.material}` : null,
    item?.talla ? `Talla: ${item.talla}` : null,
    extraConfig?.cuerina ? `3D Cuerina: ${extraConfig.cuerina}` : null,
    extraConfig?.herraje ? `3D Herraje: ${extraConfig.herraje}` : null,
    extraConfig?.tache ? `3D Extra: ${extraConfig.tache}` : null,
    `Precio: ${formatCOP(precioFinal)}`,
  ].filter(Boolean)

  return `https://wa.me/${CATARO_META.whatsapp}?text=${encodeURIComponent(lineas.join('\n'))}`
}