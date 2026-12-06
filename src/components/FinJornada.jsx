import { useEffect } from 'react'
import { useJuego } from '../engine/GameContext.jsx'
import { ACTOS } from '../data/config.js'
import { calificarPartida, progresoExpediente } from '../engine/selectores.js'
import { sfx } from '../engine/sonido.js'
import Medidores from './Medidores.jsx'
import Boton from './ui/Boton.jsx'

export default function FinJornada() {
  const { estado, despachar } = useJuego()
  const { partida } = estado
  const acto = ACTOS[partida.acto]
  const siguiente = ACTOS[partida.acto + 1]
  const calificacion = calificarPartida(partida)
  const progreso = progresoExpediente(partida.fichasDesbloqueadas)
  const omisiones = partida.omisionesUltimaJornada ?? []

  useEffect(() => {
    const t = setTimeout(() => sfx.victoria(), 260)
    return () => clearTimeout(t)
  }, [])

  return (
    <div className="min-h-screen overflow-y-auto bg-slate-950">
      <div className="mx-auto max-w-3xl px-6 py-14">
        <header className="animar-entrada mb-8">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-cyan-400/80">
            Fin de la jornada
          </p>
          <h1 className="mt-1 text-3xl font-bold tracking-tight text-white">
            Acto {partida.acto} — {acto?.titulo}
          </h1>
        </header>

        <div className="animar-entrada grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl bg-slate-900/60 ring-1 ring-white/10">
            <h2 className="border-b border-white/10 px-4 py-2.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-400">
              Estado del área
            </h2>
            <Medidores valores={partida.medidores} />
          </div>

          <div className="rounded-xl bg-slate-900/60 p-5 ring-1 ring-white/10">
            <h2 className="mb-3 text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-400">
              Desempeño ético-jurídico
            </h2>
            <p className="text-4xl font-bold tracking-tight text-white">
              {calificacion.promedio}
              <span className="text-lg font-normal text-slate-500">/100</span>
            </p>
            <p className="mt-1 text-sm font-medium text-cyan-300">{calificacion.nivel}</p>

            <div className="mt-3 flex items-center gap-2 border-y border-white/10 py-2">
              <span className="text-[10px] uppercase tracking-wider text-slate-500">Puntos</span>
              <span className="font-mono text-lg font-bold tabular-nums text-amber-300">
                {(partida.puntos ?? 0).toLocaleString('es-MX')}
              </span>
              {(partida.mejorRacha ?? 0) >= 2 && (
                <span className="ml-auto rounded bg-amber-500/15 px-2 py-0.5 text-[11px] font-bold text-amber-300 ring-1 ring-amber-500/30">
                  Mejor racha ×{partida.mejorRacha}
                </span>
              )}
            </div>

            <dl className="mt-3 space-y-1 text-xs text-slate-400">
              <Fila etiqueta="Decisiones correctas" valor={calificacion.conteo.correcta ?? 0} />
              <Fila etiqueta="Insuficientes" valor={calificacion.conteo.insuficiente ?? 0} />
              <Fila etiqueta="Incorrectas" valor={calificacion.conteo.incorrecta ?? 0} />
              <Fila etiqueta="No atendidas" valor={calificacion.conteo.omision ?? 0} />
              <Fila
                etiqueta="Fichas del Expediente"
                valor={`${progreso.desbloqueadas}/${progreso.total}`}
              />
            </dl>
          </div>
        </div>

        {omisiones.length > 0 && (
          <section className="animar-entrada mt-4 rounded-xl border border-amber-500/20 bg-amber-500/5 p-5">
            <h2 className="mb-3 text-[11px] font-semibold uppercase tracking-[0.12em] text-amber-300">
              Lo que no atendiste
            </h2>
            <div className="space-y-3">
              {omisiones.map((o) => (
                <div key={o.artefactoId} className="border-l-2 border-amber-500/40 pl-3">
                  <p className="text-xs font-medium text-amber-200">{o.asunto}</p>
                  <p className="mt-0.5 text-[13px] leading-relaxed text-slate-300">
                    {o.consecuencia}
                  </p>
                </div>
              ))}
            </div>
            <p className="mt-3 text-[11px] text-slate-500">
              No decidir es decidir. La omisión también produce consecuencias y también queda
              registrada.
            </p>
          </section>
        )}

        <div className="animar-entrada mt-6 flex flex-wrap gap-3">
          {siguiente ? (
            <Boton variante="primario" tamano="lg" onClick={() => despachar({ tipo: 'AVANZAR_ACTO' })}>
              Continuar al Acto {partida.acto + 1} — {siguiente.titulo}
            </Boton>
          ) : (
            <Boton variante="primario" tamano="lg" onClick={() => despachar({ tipo: 'IR_A', vista: 'constancia' })}>
              Emitir Constancia de Auditoría
            </Boton>
          )}
          <Boton tamano="lg" onClick={() => despachar({ tipo: 'IR_A', vista: 'compendio' })}>
            Revisar el Compendio
          </Boton>
          <Boton variante="fantasma" tamano="lg" onClick={() => despachar({ tipo: 'IR_A', vista: 'menu' })}>
            Menú principal
          </Boton>
        </div>
      </div>
    </div>
  )
}

function Fila({ etiqueta, valor }) {
  return (
    <div className="flex items-baseline justify-between gap-2">
      <dt>{etiqueta}</dt>
      <dd className="font-mono text-slate-300">{valor}</dd>
    </div>
  )
}
