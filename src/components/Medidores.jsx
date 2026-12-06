import { useEffect, useRef, useState } from 'react'
import { MEDIDORES } from '../data/config.js'
import { saludMedidor } from '../engine/selectores.js'

const COLORES = {
  bien: 'bg-emerald-400',
  alerta: 'bg-amber-400',
  critico: 'bg-rose-500',
}

const TEXTO = {
  bien: 'text-emerald-300',
  alerta: 'text-amber-300',
  critico: 'text-rose-300',
}

const ICONOS = {
  reputacion: (
    <path d="M8 1.6l1.9 4 4.4.6-3.2 3.1.8 4.4L8 11.6l-3.9 2.1.8-4.4L1.7 6.2l4.4-.6z" />
  ),
  riesgoLegal: (
    <path d="M8 1.4l6.4 3v4.2c0 3.2-2.7 5.6-6.4 6.9-3.7-1.3-6.4-3.7-6.4-6.9V4.4zM7.2 4.8v4.4h1.6V4.8zm0 5.6v1.6h1.6v-1.6z" />
  ),
  finanzas: <path d="M2 3.2h12v9.6H2zm2 2v5.6h8V5.2zM8 6.1a1.9 1.9 0 100 3.8 1.9 1.9 0 000-3.8z" />,
  equipo: (
    <path d="M5.4 7.2a2.3 2.3 0 100-4.6 2.3 2.3 0 000 4.6zm5.2 0a2.3 2.3 0 100-4.6 2.3 2.3 0 000 4.6zM1.4 13.4c0-2.2 1.8-3.6 4-3.6s4 1.4 4 3.6zm8.6 0c0-1.3-.4-2.4-1.1-3.2.6-.3 1.3-.4 2.1-.4 2.2 0 3.6 1.4 3.6 3.6z" />
  ),
}

/** Un medidor individual: sacude y destella cuando recibe un golpe fuerte. */
function Barra({ clave, cfg, valor }) {
  const [golpe, setGolpe] = useState(null)
  const previo = useRef(valor)

  useEffect(() => {
    const delta = valor - previo.current
    previo.current = valor
    if (delta === 0) return
    // «Malo» considera medidores invertidos: subir Riesgo Legal es malo.
    const malo = (cfg.invertido ? -delta : delta) < 0
    if (Math.abs(delta) >= 5) {
      setGolpe(malo ? 'malo' : 'bueno')
      const t = setTimeout(() => setGolpe(null), 620)
      return () => clearTimeout(t)
    }
  }, [valor, cfg.invertido])

  const salud = saludMedidor(clave, valor)
  const efectivo = cfg.invertido ? 100 - valor : valor
  const peligro = efectivo < 25

  return (
    <div
      className={`rounded-md px-1.5 py-1 transition-colors ${
        golpe === 'malo' ? 'animar-sacudida animar-destello-rojo bg-rose-500/10' : ''
      } ${golpe === 'bueno' ? 'bg-emerald-500/10' : ''}`}
    >
      <div className="mb-1.5 flex items-baseline justify-between gap-2">
        <span className={`flex items-center gap-1.5 text-xs ${peligro ? TEXTO.critico : 'text-slate-400'}`}>
          <svg
            viewBox="0 0 16 16"
            className={`h-3.5 w-3.5 fill-current ${peligro ? 'pulso-peligro' : 'opacity-50'}`}
            aria-hidden="true"
          >
            {ICONOS[clave]}
          </svg>
          {cfg.etiqueta}
        </span>
        <span className="flex items-baseline gap-1">
          {peligro && (
            <span className="pulso-peligro text-[9px] font-black uppercase tracking-wider text-rose-400">
              ⚠ crítico
            </span>
          )}
          <span className={`font-mono text-xs font-semibold tabular-nums ${TEXTO[salud]}`}>
            {valor}
          </span>
        </span>
      </div>

      <div
        className={`h-2 overflow-hidden rounded-full bg-slate-800 ring-1 ring-inset ring-white/5 ${
          peligro ? 'pulso-brillo' : ''
        }`}
      >
        <div
          className={`h-full rounded-full transition-all duration-700 ease-out ${COLORES[salud]}`}
          style={{ width: `${valor}%` }}
        />
      </div>
    </div>
  )
}

export default function Medidores({ valores }) {
  return (
    <div className="space-y-2 p-3">
      {Object.entries(MEDIDORES).map(([clave, cfg]) => (
        <Barra key={clave} clave={clave} cfg={cfg} valor={valores[clave]} />
      ))}
    </div>
  )
}
