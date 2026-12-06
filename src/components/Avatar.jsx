/**
 * AVATAR SVG — identidad de personajes.
 *
 * Dibujado íntegramente con geometría SVG: ni una imagen de terceros, así que
 * no hay nada que atribuir. Cada rol tiene su paleta y su silueta; la expresión
 * (neutral · urgente · enojado · aliviado) cambia cejas, ojos y boca.
 */

const ROLES = {
  ceo: {
    piel: '#d8a77c',
    cabello: '#2b2118',
    ropa: '#1e3a5f',
    detalle: '#b91c1c', // corbata
    anillo: '#f59e0b',
    peinado: 'formal',
    accesorio: 'corbata',
  },
  qa: {
    piel: '#c98f63',
    cabello: '#3d2b1f',
    ropa: '#0f766e',
    detalle: '#14b8a6',
    anillo: '#2dd4bf',
    peinado: 'corto',
    accesorio: 'diadema',
  },
  dev: {
    piel: '#e0b089',
    cabello: '#4c1d95',
    ropa: '#4c1d95',
    detalle: '#a78bfa',
    anillo: '#a78bfa',
    peinado: 'chongo',
    accesorio: null,
  },
  abogado: {
    piel: '#b57c52',
    cabello: '#1c1917',
    ropa: '#292524',
    detalle: '#94a3b8',
    anillo: '#94a3b8',
    peinado: 'formal',
    accesorio: 'lentes',
  },
  auditor: {
    piel: '#cfa077',
    cabello: '#64748b',
    ropa: '#475569',
    detalle: '#cbd5e1',
    anillo: '#38bdf8',
    peinado: 'entradas',
    accesorio: 'lentes',
  },
  rh: {
    piel: '#dba87f',
    cabello: '#7c2d12',
    ropa: '#9f1239',
    detalle: '#fb7185',
    anillo: '#fb7185',
    peinado: 'media',
    accesorio: null,
  },
  default: {
    piel: '#cb9a70',
    cabello: '#334155',
    ropa: '#334155',
    detalle: '#94a3b8',
    anillo: '#64748b',
    peinado: 'corto',
    accesorio: null,
  },
}

function Peinado({ tipo, color }) {
  switch (tipo) {
    case 'formal':
      return <path d="M19 26c0-8 6-13 13-13s13 5 13 13c0-5-5-7-13-7s-13 2-13 7z" fill={color} />
    case 'chongo':
      return (
        <>
          <path d="M19 27c0-9 6-14 13-14s13 5 13 14c0-6-4-9-13-9s-13 3-13 9z" fill={color} />
          <circle cx="32" cy="10" r="5" fill={color} />
        </>
      )
    case 'media':
      return (
        <path
          d="M18 28c0-9 6-15 14-15s14 6 14 15c0-6-3-8-5-8l-2 5-4-6c-3 2-9 2-12 1-3 1-5 3-5 8z"
          fill={color}
        />
      )
    case 'entradas':
      return <path d="M20 25c2-7 7-10 12-10s10 3 12 10c-3-3-7-4-12-4s-9 1-12 4z" fill={color} />
    default:
      return <path d="M19 27c0-9 6-14 13-14s13 5 13 14c-2-6-6-8-13-8s-11 2-13 8z" fill={color} />
  }
}

function Ojos({ expresion }) {
  const blanco = '#f8fafc'
  const pupila = '#1e293b'

  if (expresion === 'aliviado') {
    return (
      <g stroke={pupila} strokeWidth="2" strokeLinecap="round" fill="none">
        <path d="M23 33c1.6-2.2 4.4-2.2 6 0" />
        <path d="M35 33c1.6-2.2 4.4-2.2 6 0" />
      </g>
    )
  }

  if (expresion === 'enojado') {
    return (
      <g>
        <ellipse cx="26" cy="33" rx="3.4" ry="2.2" fill={blanco} />
        <ellipse cx="38" cy="33" rx="3.4" ry="2.2" fill={blanco} />
        <circle cx="26.6" cy="33.3" r="1.5" fill={pupila} />
        <circle cx="37.4" cy="33.3" r="1.5" fill={pupila} />
      </g>
    )
  }

  const r = expresion === 'urgente' ? 3.9 : 3.3
  const rp = expresion === 'urgente' ? 2 : 1.7
  return (
    <g>
      <circle cx="26" cy="33" r={r} fill={blanco} />
      <circle cx="38" cy="33" r={r} fill={blanco} />
      <circle cx="26" cy="33.2" r={rp} fill={pupila} />
      <circle cx="38" cy="33.2" r={rp} fill={pupila} />
      <circle cx="26.9" cy="32.3" r="0.7" fill="#fff" />
      <circle cx="38.9" cy="32.3" r="0.7" fill="#fff" />
    </g>
  )
}

function Cejas({ expresion, color }) {
  const comun = { stroke: color, strokeWidth: 2, strokeLinecap: 'round', fill: 'none' }
  switch (expresion) {
    case 'urgente':
      return (
        <g {...comun}>
          <path d="M22 26.5c1.8-2 5-2 7-0.6" />
          <path d="M35 25.9c2-1.4 5.2-1.4 7 0.6" />
        </g>
      )
    case 'enojado':
      return (
        <g {...comun}>
          <path d="M22 26.6l7 2.4" />
          <path d="M42 26.6l-7 2.4" />
        </g>
      )
    case 'aliviado':
      return (
        <g {...comun}>
          <path d="M22.5 27.6c2-1.6 4.6-1.6 6.5-0.4" />
          <path d="M35 27.2c1.9-1.2 4.5-1.2 6.5 0.4" />
        </g>
      )
    default:
      return (
        <g {...comun}>
          <path d="M22.5 28h6.5" />
          <path d="M35 28h6.5" />
        </g>
      )
  }
}

function Boca({ expresion }) {
  const trazo = { stroke: '#7f1d1d', strokeWidth: 2, strokeLinecap: 'round', fill: 'none' }
  switch (expresion) {
    case 'urgente':
      return <ellipse cx="32" cy="42.5" rx="2.8" ry="3.4" fill="#7f1d1d" opacity="0.85" />
    case 'enojado':
      return <path d="M27.5 44.5c2.8-3 6.2-3 9 0" {...trazo} />
    case 'aliviado':
      return <path d="M27 41.5c2.6 3.4 7.4 3.4 10 0" {...trazo} />
    default:
      return <path d="M28.5 42.8h7" {...trazo} />
  }
}

function Accesorio({ tipo, cfg }) {
  if (tipo === 'lentes')
    return (
      <g stroke={cfg.detalle} strokeWidth="1.6" fill="none" opacity="0.9">
        <circle cx="26" cy="33" r="5.4" />
        <circle cx="38" cy="33" r="5.4" />
        <path d="M31.4 33h1.2" />
        <path d="M20.6 32l-2.4-1.4M43.4 32l2.4-1.4" />
      </g>
    )
  if (tipo === 'diadema')
    return (
      <g stroke={cfg.detalle} strokeWidth="2" fill="none" strokeLinecap="round">
        <path d="M18 31c0-9 6-15 14-15s14 6 14 15" />
        <rect x="15.5" y="30" width="4.5" height="7" rx="2" fill={cfg.detalle} stroke="none" />
        <path d="M18 37c0 4 4 6 7 6" />
      </g>
    )
  return null
}

export const colorDeRol = (rol) => (ROLES[rol] ?? ROLES.default).anillo

/**
 * El retrato en sí, como grupo SVG de 64 × 64. Se exporta aparte para que el
 * mapa de la oficina pueda incrustarlo dentro de su propio SVG.
 */
export function FiguraAvatar({ rol = 'default', expresion = 'neutral' }) {
  const cfg = ROLES[rol] ?? ROLES.default
  const urgente = expresion === 'urgente' || expresion === 'enojado'

  return (
    <g>
        <rect width="64" height="64" fill="#E9E2D3" />
        <circle cx="32" cy="30" r="27" fill={`${cfg.anillo}24`} />

        {/* Torso y ropa */}
        <path d="M10 64c0-11 10-17 22-17s22 6 22 17z" fill={cfg.ropa} />
        <path d="M26 48l6 8 6-8-6-3z" fill="#f8fafc" opacity="0.18" />
        {cfg.accesorio === 'corbata' && (
          <path d="M32 47l3 3-2 10h-2l-2-10z" fill={cfg.detalle} />
        )}

        {/* Cuello y cabeza */}
        <path d="M27 40h10v9h-10z" fill={cfg.piel} opacity="0.85" />
        <ellipse cx="32" cy="33" rx="14" ry="15.5" fill={cfg.piel} />

        <Peinado tipo={cfg.peinado} color={cfg.cabello} />
        <Cejas expresion={expresion} color={cfg.cabello} />
        <Ojos expresion={expresion} />
        <Boca expresion={expresion} />
        <Accesorio tipo={cfg.accesorio} cfg={cfg} />

        {/* Rubor de tensión */}
        {urgente && (
          <g fill="#ef4444" opacity="0.16">
            <ellipse cx="21" cy="38" rx="3.4" ry="2.2" />
            <ellipse cx="43" cy="38" rx="3.4" ry="2.2" />
          </g>
        )}
    </g>
  )
}

export default function Avatar({
  rol = 'default',
  expresion = 'neutral',
  nombre = '',
  tamano = 40,
  destacado = false,
  className = '',
}) {
  const cfg = ROLES[rol] ?? ROLES.default
  const urgente = expresion === 'urgente' || expresion === 'enojado'

  return (
    <span
      className={`relative inline-flex shrink-0 ${className}`}
      style={{ width: tamano, height: tamano }}
      title={nombre}
    >
      {destacado && urgente && (
        <span
          className="pulso-peligro absolute inset-0 rounded-full ring-2"
          style={{ boxShadow: `0 0 0 2px ${cfg.anillo}55` }}
        />
      )}
      <svg
        viewBox="0 0 64 64"
        width={tamano}
        height={tamano}
        role="img"
        aria-label={`Avatar de ${nombre || rol}, expresión ${expresion}`}
        className="overflow-hidden rounded-full"
        style={{ boxShadow: `inset 0 0 0 1.5px ${cfg.anillo}66` }}
      >
        <FiguraAvatar rol={rol} expresion={expresion} />
      </svg>
    </span>
  )
}
