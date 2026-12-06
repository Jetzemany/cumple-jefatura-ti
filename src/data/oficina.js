/**
 * OFICINA — plano táctico del piso de Sigma Soluciones Digitales.
 *
 * Geometría pura (sin React) para el mapa interactivo del Escritorio:
 * zonas, puertas, áreas caminables, estaciones donde esperan los casos y el
 * enrutamiento por puertas que usa el «clic para caminar».
 *
 * Unidades: coordenadas del `viewBox` del SVG (1000 × 600).
 */

export const PLANO = { ancho: 1000, alto: 600 }

/** Pasillo central que conecta las cinco zonas. */
export const PASILLO = { x: 20, y: 262, w: 960, h: 76 }

/**
 * Las cinco zonas. `puerta.x` es el centro del vano sobre el muro que da al
 * pasillo; `lado` indica si la zona queda arriba o abajo del pasillo.
 */
export const ZONAS = {
  servidores: {
    nombre: 'Cuarto de Servidores',
    corto: 'Servidores',
    x: 20, y: 20, w: 290, h: 232, lado: 'arriba', puerta: { x: 165 },
    piso: '#E4E9EF',
  },
  desarrollo: {
    nombre: 'Área de Desarrollo y Soporte',
    corto: 'Desarrollo',
    x: 320, y: 20, w: 350, h: 232, lado: 'arriba', puerta: { x: 495 },
    piso: '#EFEADF',
  },
  direccion: {
    nombre: 'Sala de Juntas / Dirección',
    corto: 'Dirección',
    x: 680, y: 20, w: 300, h: 232, lado: 'arriba', puerta: { x: 830 },
    piso: '#EDE4D3',
  },
  rhlegal: {
    nombre: 'Recursos Humanos y Legal',
    corto: 'RH y Legal',
    x: 20, y: 348, w: 470, h: 232, lado: 'abajo', puerta: { x: 255 },
    piso: '#F1EADC',
  },
  clientes: {
    nombre: 'Atención a Clientes',
    corto: 'Clientes',
    x: 500, y: 348, w: 480, h: 232, lado: 'abajo', puerta: { x: 740 },
    piso: '#E8EEE6',
  },
}

export const ANCHO_PUERTA = 74
export const RADIO_JUGADOR = 13
export const DISTANCIA_INTERACCION = 46

/** Estante físico del Expediente Legal, dentro de RH y Legal. */
export const ESTANTE = { x: 40, y: 372, w: 96, h: 34, acceso: { x: 88, y: 432 } }

/** Posición inicial de quien juega: el pasillo, frente a Desarrollo. */
export const INICIO = { x: 495, y: 300 }

// ─────────────────────────── Áreas caminables ───────────────────────────
// Rectángulos donde puede estar el CENTRO del avatar (ya descuentan su radio).
const M = RADIO_JUGADOR + 8

const interior = (z) => ({ x1: z.x + M, y1: z.y + M, x2: z.x + z.w - M, y2: z.y + z.h - M })

const vano = (z) => {
  const x1 = z.puerta.x - ANCHO_PUERTA / 2 + RADIO_JUGADOR
  const x2 = z.puerta.x + ANCHO_PUERTA / 2 - RADIO_JUGADOR
  return z.lado === 'arriba'
    ? { x1, x2, y1: z.y + z.h - 30, y2: PASILLO.y + 30 }
    : { x1, x2, y1: PASILLO.y + PASILLO.h - 30, y2: z.y + 30 }
}

export const CAMINABLE = [
  { x1: PASILLO.x + M, y1: PASILLO.y + M - 4, x2: PASILLO.x + PASILLO.w - M, y2: PASILLO.y + PASILLO.h - M + 4 },
  ...Object.values(ZONAS).map(interior),
  ...Object.values(ZONAS).map(vano),
]

const dentro = (r, p) => p.x >= r.x1 && p.x <= r.x2 && p.y >= r.y1 && p.y <= r.y2

export const esCaminable = (p) => CAMINABLE.some((r) => dentro(r, p))

/** El punto caminable más cercano a `p` (para clics sobre muros o muebles). */
export function ajustarACaminable(p) {
  if (esCaminable(p)) return p
  let mejor = INICIO
  let dMejor = Infinity
  for (const r of CAMINABLE) {
    const q = { x: Math.min(r.x2, Math.max(r.x1, p.x)), y: Math.min(r.y2, Math.max(r.y1, p.y)) }
    const d = Math.hypot(q.x - p.x, q.y - p.y)
    if (d < dMejor) [mejor, dMejor] = [q, d]
  }
  return mejor
}

/** Zona que contiene el punto, o 'pasillo'. Los vanos cuentan como pasillo. */
export function zonaDe(p) {
  for (const [clave, z] of Object.entries(ZONAS)) {
    if (dentro(interior(z), p)) return clave
  }
  return 'pasillo'
}

/**
 * Ruta por puertas: dentro de una misma zona se camina en línea recta; entre
 * zonas se sale por la puerta propia, se recorre el pasillo y se entra por la
 * puerta destino. Todas las zonas son rectángulos convexos, así que basta.
 */
export function ruta(desde, hacia) {
  const destino = ajustarACaminable(hacia)
  const zA = zonaDe(desde)
  const zB = zonaDe(destino)
  if (zA === zB) return [destino]

  const yPasillo = PASILLO.y + PASILLO.h / 2
  const puntos = []
  const umbral = (z) => ({
    x: z.puerta.x,
    y: z.lado === 'arriba' ? z.y + z.h - M - 2 : z.y + M + 2,
  })

  if (zA !== 'pasillo') {
    puntos.push(umbral(ZONAS[zA]), { x: ZONAS[zA].puerta.x, y: yPasillo })
  }
  if (zB !== 'pasillo') {
    puntos.push({ x: ZONAS[zB].puerta.x, y: yPasillo }, umbral(ZONAS[zB]))
  }
  puntos.push(destino)
  return puntos
}

// ─────────────────────────── Estaciones de casos ───────────────────────────
/**
 * Puestos donde se para cada remitente. Seis por zona, lejos de la puerta y
 * del mobiliario dibujado en `OficinaMapa`.
 */
export const PUESTOS = {
  servidores: [
    [70, 190], [130, 190], [250, 190], [250, 120], [70, 120], [190, 120],
  ],
  desarrollo: [
    [380, 120], [450, 120], [540, 120], [610, 120], [380, 200], [610, 200],
  ],
  direccion: [
    [720, 110], [930, 110], [720, 200], [930, 200], [880, 200], [770, 200],
  ],
  rhlegal: [
    [190, 420], [330, 420], [420, 470], [330, 530], [190, 530], [90, 520],
  ],
  clientes: [
    [560, 420], [640, 470], [850, 470], [920, 420], [920, 530], [560, 530],
  ],
}

/** Si una zona se llena, el caso se acomoda en la vecina más cercana. */
const VECINAS = {
  servidores: ['desarrollo', 'rhlegal', 'direccion', 'clientes'],
  desarrollo: ['servidores', 'direccion', 'clientes', 'rhlegal'],
  direccion: ['desarrollo', 'clientes', 'servidores', 'rhlegal'],
  rhlegal: ['clientes', 'servidores', 'desarrollo', 'direccion'],
  clientes: ['rhlegal', 'direccion', 'desarrollo', 'servidores'],
}

const TEMAS_SERVIDORES = new Set([
  'seguridad', 'vulneracion', 'ransomware', 'raee', 'responsabilidad-ambiental',
  'medios-de-pago', 'acceso-ilicito',
])
const TEMAS_CLIENTES = new Set([
  'derechos-arco', 'comercio-electronico', 'proteccion-consumidor', 'redes-sociales',
  'derecho-peticion', 'publicidad', 'desinformacion', 'phishing', 'fraude',
  'libertad-expresion', 'derecho-informacion', 'investigacion-en-linea',
])

/** Zona natural de un caso: por el tema que trata y por quién lo envía. */
export function zonaDelCaso(artefacto) {
  const { temas = [], remitente = {} } = artefacto
  if (temas.some((t) => TEMAS_SERVIDORES.has(t))) return 'servidores'
  if (remitente.rol === 'ceo') return 'direccion'
  if (temas.some((t) => TEMAS_CLIENTES.has(t)) || remitente.rol === 'default') return 'clientes'
  if (remitente.rol === 'rh' || remitente.rol === 'abogado') return 'rhlegal'
  return 'desarrollo'
}

/**
 * Asigna a cada artefacto del acto un puesto fijo. Es determinista: el mismo
 * caso aparece siempre en el mismo sitio, resuelto o no.
 */
export function distribuirCasos(artefactos) {
  const ocupados = Object.fromEntries(Object.keys(ZONAS).map((z) => [z, 0]))
  const resultado = {}
  for (const a of [...artefactos].sort((p, q) => p.id.localeCompare(q.id))) {
    const natural = zonaDelCaso(a)
    const zona = [natural, ...VECINAS[natural]].find((z) => ocupados[z] < PUESTOS[z].length)
    if (!zona) continue
    const [x, y] = PUESTOS[zona][ocupados[zona]++]
    resultado[a.id] = { zona, x, y }
  }
  return resultado
}
