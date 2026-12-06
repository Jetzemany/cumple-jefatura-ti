import { ARTEFACTOS_POR_ID } from '../data/artefactos.js'
import { VEREDICTOS } from '../data/config.js'
import Avatar from './Avatar.jsx'

export const ICONO_TIPO = {
  correo: '✉',
  chat: '💬',
  ticket: '🎫',
  pr: '🔀',
  contrato: '📄',
}

const PUNTO_VEREDICTO = {
  correcta: 'bg-emerald-400',
  insuficiente: 'bg-amber-400',
  incorrecta: 'bg-rose-500',
  omision: 'bg-slate-600',
}

export default function Bandeja({ pendientes, resueltos, abierto, onAbrir }) {
  const idsResueltos = Object.keys(resueltos)

  return (
    <div className="divide-y divide-white/5">
      {pendientes.map((id, i) => {
        const a = ARTEFACTOS_POR_ID[id]
        if (!a) return null
        const activo = abierto === id
        return (
          <button
            key={id}
            onClick={() => onAbrir(id)}
            style={{ animationDelay: `${i * 70}ms` }}
            className={`animar-subir flex w-full items-start gap-3 px-3 py-3 text-left transition-colors ${
              activo
                ? 'bg-cyan-500/10 ring-1 ring-inset ring-cyan-500/30'
                : 'hover:bg-white/5'
            }`}
          >
            <Avatar
              rol={a.remitente.rol}
              expresion={a.remitente.expresion}
              nombre={a.remitente.nombre}
              tamano={38}
              destacado
            />

            <span className="min-w-0 flex-1">
              <span className="flex items-baseline justify-between gap-2">
                <span className="truncate text-xs font-semibold text-slate-100">
                  {a.remitente.nombre}
                </span>
                <span className="shrink-0 text-[11px] opacity-70">{ICONO_TIPO[a.tipo] ?? '•'}</span>
              </span>
              <span className="mt-0.5 block truncate text-xs text-slate-400">{a.asunto}</span>
              <span className="mt-0.5 block truncate text-[11px] text-slate-600">
                {a.remitente.puesto}
              </span>
            </span>

            <span
              className="pulso-peligro mt-1 h-2 w-2 shrink-0 rounded-full bg-cyan-400"
              aria-label="sin atender"
            />
          </button>
        )
      })}

      {idsResueltos.length > 0 && (
        <div className="px-4 pb-2 pt-4">
          <span className="text-[10px] font-semibold uppercase tracking-[0.12em] text-slate-600">
            Atendidos
          </span>
        </div>
      )}

      {idsResueltos.map((id) => {
        const a = ARTEFACTOS_POR_ID[id]
        if (!a) return null
        const r = resueltos[id]
        return (
          <div key={id} className="flex items-center gap-3 px-3 py-2.5 opacity-45">
            <Avatar
              rol={a.remitente.rol}
              expresion={r.veredicto === 'correcta' ? 'aliviado' : 'neutral'}
              nombre={a.remitente.nombre}
              tamano={26}
            />
            <span className="min-w-0 flex-1">
              <span className="block truncate text-xs text-slate-400">{a.asunto}</span>
              <span className="block text-[11px] text-slate-600">
                {VEREDICTOS[r.veredicto]?.etiqueta}
              </span>
            </span>
            <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${PUNTO_VEREDICTO[r.veredicto]}`} />
          </div>
        )
      })}

      {pendientes.length === 0 && idsResueltos.length === 0 && (
        <p className="px-4 py-8 text-center text-xs text-slate-600">Bandeja vacía.</p>
      )}
    </div>
  )
}
