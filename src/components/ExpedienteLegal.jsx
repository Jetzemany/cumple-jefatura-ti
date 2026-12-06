import { FICHAS, obtenerFicha } from '../data/fichas.js'
import { UNIDADES } from '../data/config.js'
import { progresoExpediente } from '../engine/selectores.js'
import FichaLegal from './FichaLegal.jsx'
import Boton from './ui/Boton.jsx'

/**
 * Expediente Legal — panel lateral.
 *
 * Empieza vacío y crece jugando: cada consulta y cada Dictamen añaden una
 * ficha. Es progresión, pedagogía y evidencia a la vez.
 */
export default function ExpedienteLegal({ desbloqueadas, fichaDestacada, onCerrar }) {
  const progreso = progresoExpediente(desbloqueadas)
  const destacada = fichaDestacada ? obtenerFicha(fichaDestacada) : null

  return (
    <div className="fixed inset-0 z-40 flex justify-end bg-slate-950/70 backdrop-blur-sm">
      <aside className="animar-entrada flex h-full w-full max-w-lg flex-col bg-slate-900 ring-1 ring-white/10">
        <header className="shrink-0 border-b border-white/10 px-5 py-4">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h2 className="text-base font-semibold text-white">Expediente Legal</h2>
              <p className="mt-0.5 text-xs text-slate-500">
                {progreso.desbloqueadas} de {progreso.total} fichas reunidas
              </p>
            </div>
            <Boton variante="fantasma" tamano="sm" onClick={onCerrar}>
              Cerrar ✕
            </Boton>
          </div>
          <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-slate-800">
            <div
              className="h-full rounded-full bg-cyan-500 transition-all duration-500"
              style={{ width: `${progreso.porcentaje}%` }}
            />
          </div>
        </header>

        <div className="min-h-0 flex-1 space-y-6 overflow-y-auto p-5">
          {destacada && (
            <section>
              <h3 className="mb-2 text-[10px] font-semibold uppercase tracking-[0.12em] text-cyan-400/80">
                Consulta actual
              </h3>
              <FichaLegal ficha={destacada} />
            </section>
          )}

          {Object.entries(UNIDADES).map(([num, unidad]) => {
            const dela = FICHAS.filter((f) => f.unidad === Number(num))
            const abiertas = dela.filter((f) => desbloqueadas.includes(f.id))
            if (dela.length === 0) return null
            return (
              <section key={num}>
                <h3 className="mb-2 flex items-baseline justify-between text-[10px] font-semibold uppercase tracking-[0.12em] text-slate-500">
                  <span>
                    {unidad.clave} · {unidad.nombre}
                  </span>
                  <span className="font-mono">
                    {abiertas.length}/{dela.length}
                  </span>
                </h3>
                <div className="space-y-2">
                  {dela.map((f) => (
                    <FichaLegal key={f.id} ficha={f} bloqueada={!desbloqueadas.includes(f.id)} />
                  ))}
                </div>
              </section>
            )
          })}
        </div>
      </aside>
    </div>
  )
}
