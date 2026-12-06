import { useJuego } from '../engine/GameContext.jsx'
import { ACTOS, EMPRESA } from '../data/config.js'
import { PROYECTO } from '../data/proyecto.js'
import { coberturaPorUnidad } from '../engine/selectores.js'
import { artefactosDeActo } from '../data/artefactos.js'
import { borrarTodo } from '../engine/persistencia.js'
import Boton from './ui/Boton.jsx'

export default function Menu() {
  const { estado, despachar } = useJuego()
  const hayPartida = estado.partida?.iniciada
  const cobertura = coberturaPorUnidad()
  const guardando = estado.consentimiento?.otorgado

  const borrar = () => {
    if (!confirm('Se eliminará tu partida guardada de este navegador. ¿Continuar?')) return
    borrarTodo()
    despachar({ tipo: 'REINICIAR' })
  }

  return (
    <div className="min-h-screen overflow-y-auto bg-slate-950">
      <div className="mx-auto max-w-5xl px-6 py-12">
        <header className="animar-entrada mb-10">
          <h1 className="text-4xl font-bold tracking-tight text-white">
            CUMPLE <span className="font-normal text-slate-500">— Jefatura de TI</span>
          </h1>
          <p className="mt-2 text-sm text-slate-400">
            {EMPRESA.nombre} · {EMPRESA.ciudad}
          </p>
          <div className="mt-3 inline-flex items-center gap-2 rounded-md bg-white/5 px-2.5 py-1 text-[11px] text-slate-400 ring-1 ring-white/10">
            <span className={`h-1.5 w-1.5 rounded-full ${guardando ? 'bg-emerald-400' : 'bg-amber-400'}`} />
            {guardando ? 'Tu avance se guarda en este navegador' : 'Modo sin guardado — no se escribe nada'}
          </div>
        </header>

        <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
          {/* Actos */}
          <section className="animar-entrada space-y-3">
            {hayPartida && (
              <Boton
                variante="primario"
                tamano="lg"
                className="w-full justify-between"
                onClick={() => despachar({ tipo: 'CONTINUAR_PARTIDA' })}
              >
                <span>Continuar partida</span>
                <span className="text-xs font-normal opacity-70">
                  Acto {estado.partida.acto} · {ACTOS[estado.partida.acto]?.titulo}
                </span>
              </Boton>
            )}

            <div className="rounded-xl bg-slate-900/60 ring-1 ring-white/10">
              <header className="flex items-center justify-between border-b border-white/10 px-4 py-2.5">
                <h2 className="text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-400">
                  Selector de actos
                </h2>
                <span className="text-[11px] text-slate-500">para evaluación y demostración</span>
              </header>
              <div className="divide-y divide-white/5">
                {Object.entries(ACTOS).map(([num, acto]) => {
                  const n = Number(num)
                  const disponibles = artefactosDeActo(n).length
                  const jugable = disponibles > 0
                  return (
                    <button
                      key={num}
                      disabled={!jugable}
                      onClick={() => despachar({ tipo: 'NUEVA_PARTIDA', acto: n })}
                      className="flex w-full items-center gap-4 px-4 py-3.5 text-left transition-colors hover:bg-white/5 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-transparent"
                    >
                      <span className="font-mono text-xs text-slate-600">
                        {String(n).padStart(2, '0')}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-sm font-medium text-slate-100">{acto.titulo}</span>
                        <span className="block truncate text-xs text-slate-500">{acto.intro}</span>
                      </span>
                      <span
                        className={`shrink-0 rounded px-2 py-0.5 text-[11px] font-medium ${
                          jugable
                            ? 'bg-cyan-500/10 text-cyan-300 ring-1 ring-cyan-500/20'
                            : 'bg-slate-800 text-slate-500'
                        }`}
                      >
                        {jugable ? `${disponibles} casos` : 'En redacción'}
                      </span>
                    </button>
                  )
                })}
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <Boton onClick={() => despachar({ tipo: 'IR_A', vista: 'compendio' })}>
                Compendio de contenidos
              </Boton>
              <Boton onClick={() => despachar({ tipo: 'IR_A', vista: 'legal' })}>
                Licencia y créditos
              </Boton>
              {guardando && (
                <Boton variante="fantasma" onClick={borrar}>
                  Borrar mis datos
                </Boton>
              )}
            </div>
          </section>

          {/* Cobertura */}
          <aside className="animar-entrada">
            <div className="rounded-xl bg-slate-900/60 p-5 ring-1 ring-white/10">
              <h2 className="mb-4 text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-400">
                Cobertura del temario
              </h2>
              <div className="space-y-4">
                {cobertura.map((u) => (
                  <div key={u.unidad}>
                    <div className="mb-1.5 flex items-baseline justify-between gap-2">
                      <span className="text-xs font-medium text-slate-300">
                        {u.clave} · {u.puntos} pts
                      </span>
                      <span className="font-mono text-xs text-slate-500">
                        {u.escritos}/{u.meta}
                      </span>
                    </div>
                    <div className="h-1.5 overflow-hidden rounded-full bg-slate-800">
                      <div
                        className={`h-full rounded-full transition-all ${
                          u.completa ? 'bg-emerald-400' : 'bg-cyan-500'
                        }`}
                        style={{ width: `${Math.min(100, u.porcentaje)}%` }}
                      />
                    </div>
                    <p className="mt-1 text-[11px] leading-tight text-slate-500">{u.nombre}</p>
                  </div>
                ))}
              </div>
            </div>

            <p className="mt-4 px-1 text-[11px] leading-relaxed text-slate-600">
              {PROYECTO.asignatura}
              <br />
              {PROYECTO.docente} · {PROYECTO.ciclo}
            </p>
          </aside>
        </div>
      </div>
    </div>
  )
}
