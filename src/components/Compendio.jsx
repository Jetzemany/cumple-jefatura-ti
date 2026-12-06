import { useState } from 'react'
import { useJuego } from '../engine/GameContext.jsx'
import { UNIDADES, VEREDICTOS, TOTAL_META } from '../data/config.js'
import { PROYECTO } from '../data/proyecto.js'
import { FICHAS, obtenerFicha } from '../data/fichas.js'
import { coberturaPorUnidad, casosDeUnidad } from '../engine/selectores.js'
import { ARTEFACTOS } from '../data/artefactos.js'
import FichaLegal, { clasificar } from './FichaLegal.jsx'
import Boton from './ui/Boton.jsx'

/**
 * Leyenda de la bóveda: enseña a leer las insignias de jerarquía normativa.
 * Se genera desde las fichas existentes, así que nunca miente sobre el catálogo.
 */
function LeyendaRareza() {
  const rangos = new Map()
  for (const f of FICHAS) {
    const r = clasificar(f.naturaleza)
    rangos.set(r.etiqueta, { ...r, total: (rangos.get(r.etiqueta)?.total ?? 0) + 1 })
  }
  const lista = [...rangos.values()].sort((a, b) => b.estrellas - a.estrellas)

  return (
    <div className="no-imprimir mb-5 rounded-xl bg-slate-900/60 p-4 ring-1 ring-white/10">
      <h3 className="mb-3 text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-400">
        Bóveda del Expediente · jerarquía normativa
      </h3>
      <div className="flex flex-wrap gap-2">
        {lista.map((r) => (
          <span
            key={r.etiqueta}
            className="flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-[11px] ring-1"
            style={{
              color: r.color,
              background: `${r.color}0f`,
              borderColor: `${r.color}30`,
              boxShadow: `inset 0 0 0 1px ${r.color}26`,
            }}
          >
            <span className="leading-none">{r.glifo}</span>
            <span className="font-semibold">{r.etiqueta}</span>
            <span className="opacity-60">
              {'◆'.repeat(r.estrellas)}
              <span className="text-slate-700">{'◆'.repeat(4 - r.estrellas)}</span>
            </span>
            <span className="rounded bg-slate-950/50 px-1 font-mono text-[10px]">{r.total}</span>
          </span>
        ))}
      </div>
      <p className="mt-2.5 text-[11px] text-slate-500">
        Los rombos indican jerarquía jurídica, no dificultad: una norma constitucional vincula más
        que un código deontológico, aunque ambos obliguen éticamente.
      </p>
    </div>
  )
}

/**
 * COMPENDIO — vista de verificación académica.
 *
 * Se construye desde el JSON de contenido, NO desde el progreso de la partida:
 * la docente puede auditar los 48 casos y las fichas aunque sólo haya jugado el
 * modo demo. El «Modo evaluación docente» revela decisión correcta y fundamento.
 */
export default function Compendio() {
  const { estado, despachar } = useJuego()
  const [pestana, setPestana] = useState('casos')
  const [filtroUnidad, setFiltroUnidad] = useState('todas')

  const modoDocente = estado.ui.modoDocente
  const resueltos = estado.partida?.resueltos ?? {}
  const cobertura = coberturaPorUnidad()
  const unidadesVisibles =
    filtroUnidad === 'todas' ? Object.keys(UNIDADES).map(Number) : [Number(filtroUnidad)]

  return (
    <div className="min-h-screen overflow-y-auto bg-slate-950">
      <div className="mx-auto max-w-5xl px-6 py-10">
        {/* Encabezado para impresión */}
        <div className="solo-imprimir mb-6">
          <h1 className="text-xl font-bold">
            Compendio de contenidos — {PROYECTO.nombre} v{PROYECTO.version}
          </h1>
          <p className="text-sm">
            {PROYECTO.asignatura} · {PROYECTO.autor} · {PROYECTO.docente}
          </p>
        </div>

        <header className="no-imprimir mb-6 flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-white">Compendio</h1>
            <p className="mt-1 text-sm text-slate-400">
              Verificación de cobertura del temario · {ARTEFACTOS.length} de {TOTAL_META} casos
              redactados
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Boton tamano="sm" onClick={() => window.print()}>
              🖨 Imprimir
            </Boton>
            <Boton tamano="sm" variante="fantasma" onClick={() => despachar({ tipo: 'IR_A', vista: 'menu' })}>
              Menú
            </Boton>
          </div>
        </header>

        {/* Contadores por unidad */}
        <div className="mb-5 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
          {cobertura.map((u) => (
            <div
              key={u.unidad}
              className="hoja rounded-lg bg-slate-900/60 px-4 py-3 ring-1 ring-white/10"
            >
              <div className="flex items-baseline justify-between gap-2">
                <span className="text-xs font-semibold text-slate-200">{u.clave}</span>
                <span
                  className={`font-mono text-xs font-semibold ${
                    u.completa ? 'text-emerald-300' : 'text-amber-300'
                  }`}
                >
                  {u.escritos}/{u.meta}
                </span>
              </div>
              <div className="mt-2 h-1 overflow-hidden rounded-full bg-slate-800">
                <div
                  className={`h-full rounded-full ${u.completa ? 'bg-emerald-400' : 'bg-amber-400'}`}
                  style={{ width: `${Math.min(100, u.porcentaje)}%` }}
                />
              </div>
              <p className="mt-1.5 text-[11px] leading-tight text-slate-500">{u.nombre}</p>
              <p className="mt-0.5 text-[10px] text-slate-600">{u.puntos} pts de la rúbrica</p>
            </div>
          ))}
        </div>

        {/* Controles */}
        <div className="no-imprimir mb-5 flex flex-wrap items-center gap-3 rounded-lg bg-slate-900/60 px-4 py-3 ring-1 ring-white/10">
          <div className="flex gap-1">
            {[
              ['casos', `Casos (${ARTEFACTOS.length})`],
              ['fichas', `Fichas legales (${FICHAS.length})`],
            ].map(([clave, etiqueta]) => (
              <button
                key={clave}
                onClick={() => setPestana(clave)}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                  pestana === clave
                    ? 'bg-cyan-500/15 text-cyan-300 ring-1 ring-cyan-500/30'
                    : 'text-slate-400 hover:bg-white/5 hover:text-slate-200'
                }`}
              >
                {etiqueta}
              </button>
            ))}
          </div>

          <select
            value={filtroUnidad}
            onChange={(e) => setFiltroUnidad(e.target.value)}
            className="rounded-md bg-slate-800 px-2.5 py-1.5 text-xs text-slate-200 ring-1 ring-white/10 focus:outline-none focus:ring-2 focus:ring-cyan-500/50"
          >
            <option value="todas">Todas las unidades</option>
            {Object.entries(UNIDADES).map(([num, u]) => (
              <option key={num} value={num}>
                {u.clave} — {u.nombre}
              </option>
            ))}
          </select>

          <label className="ml-auto flex cursor-pointer items-center gap-2 rounded-md bg-amber-500/10 px-3 py-1.5 text-xs text-amber-200 ring-1 ring-amber-500/20">
            <input
              type="checkbox"
              checked={modoDocente}
              onChange={() => despachar({ tipo: 'TOGGLE_DOCENTE' })}
              className="h-3.5 w-3.5 cursor-pointer rounded border-amber-600 bg-slate-800 text-amber-500 focus:ring-1 focus:ring-amber-400"
            />
            <span className="font-medium">Modo evaluación docente</span>
          </label>
        </div>

        {modoDocente && (
          <p className="no-imprimir mb-4 rounded-lg border border-amber-500/20 bg-amber-500/5 px-4 py-2.5 text-xs text-amber-200">
            Modo evaluación activo: se muestran la decisión correcta y su fundamento en todos los
            casos, se hayan jugado o no. Desactívalo para jugar sin spoilers.
          </p>
        )}

        {/* Contenido */}
        {pestana === 'casos'
          ? unidadesVisibles.map((u) => (
              <SeccionCasos
                key={u}
                unidad={u}
                resueltos={resueltos}
                modoDocente={modoDocente}
              />
            ))
          : (
            <>
              <LeyendaRareza />
              {unidadesVisibles.map((u) => {
                const dela = FICHAS.filter((f) => f.unidad === u)
                if (dela.length === 0) return null
                return (
                  <section key={u} className="mb-8">
                    <h2 className="mb-3 flex items-baseline justify-between text-sm font-semibold text-white">
                      <span>
                        {UNIDADES[u].clave} · {UNIDADES[u].nombre}
                      </span>
                      <span className="font-mono text-xs text-slate-500">{dela.length} fichas</span>
                    </h2>
                    <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                      {dela.map((f) => (
                        <FichaLegal key={f.id} ficha={f} />
                      ))}
                    </div>
                  </section>
                )
              })}
            </>
          )}
      </div>
    </div>
  )
}

function SeccionCasos({ unidad, resueltos, modoDocente }) {
  const casos = casosDeUnidad(unidad, resueltos)
  const u = UNIDADES[unidad]

  return (
    <section className="mb-8">
      <h2 className="mb-3 flex items-baseline justify-between text-sm font-semibold text-white">
        <span>
          {u.clave} · {u.nombre}
        </span>
        <span className="font-mono text-xs text-slate-500">{casos.length} casos</span>
      </h2>

      {casos.length === 0 ? (
        <p className="rounded-lg border border-dashed border-white/10 px-4 py-6 text-center text-xs text-slate-600">
          Casos en redacción (días 4 y 5 del cronograma).
        </p>
      ) : (
        <div className="space-y-2">
          {casos.map((caso) => (
            <FilaCaso key={caso.id} caso={caso} modoDocente={modoDocente} />
          ))}
        </div>
      )}
    </section>
  )
}

function FilaCaso({ caso, modoDocente }) {
  const [abierto, setAbierto] = useState(false)
  const resuelto = caso.resolucion
  const revelar = modoDocente || Boolean(resuelto)

  return (
    <article className="hoja overflow-hidden rounded-lg bg-slate-900/60 ring-1 ring-white/10">
      <button
        onClick={() => setAbierto((v) => !v)}
        className="flex w-full items-start gap-3 px-4 py-3 text-left transition-colors hover:bg-white/5"
      >
        <span className="mt-0.5 shrink-0 font-mono text-[10px] text-slate-600">{caso.id}</span>
        <span className="min-w-0 flex-1">
          <span className="block text-sm font-medium text-slate-100">{caso.asunto}</span>
          <span className="mt-0.5 block text-xs text-slate-500">
            {caso.remitente.nombre} · {caso.remitente.puesto}
          </span>
          <span className="mt-1 flex flex-wrap gap-1">
            {caso.temas.map((t) => (
              <span
                key={t}
                className="rounded bg-white/5 px-1.5 py-0.5 text-[10px] text-slate-400 ring-1 ring-white/10"
              >
                {t}
              </span>
            ))}
          </span>
        </span>
        <span className="shrink-0 text-right">
          {resuelto ? (
            <span className="text-[10px] font-medium text-slate-400">
              {VEREDICTOS[resuelto.veredicto]?.etiqueta}
            </span>
          ) : (
            <span className="text-[10px] text-slate-600">sin jugar</span>
          )}
          <span className="mt-1 block text-slate-600">{abierto ? '▾' : '▸'}</span>
        </span>
      </button>

      {abierto && (
        <div className="space-y-4 border-t border-white/10 px-4 py-4">
          <div>
            <h4 className="mb-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-slate-500">
              Enunciado del caso
            </h4>
            <p className="text-[13px] leading-relaxed text-slate-300">{caso.cuerpo}</p>
          </div>

          {revelar && caso.accionCorrecta ? (
            <>
              <div>
                <h4 className="mb-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-emerald-400/80">
                  Decisión correcta
                </h4>
                <p className="text-[13px] text-slate-200">
                  <span className="mr-2 rounded bg-slate-950/60 px-1.5 py-0.5 font-mono text-[10px] uppercase text-cyan-400/80">
                    {caso.accionCorrecta.verbo}
                  </span>
                  {caso.accionCorrecta.etiqueta}
                </p>
              </div>

              <div>
                <h4 className="mb-1.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-slate-500">
                  Fundamento
                </h4>
                <div className="space-y-2">
                  {caso.accionCorrecta.dictamen.fundamento.map((id) => (
                    <FichaLegal key={id} ficha={obtenerFicha(id)} />
                  ))}
                </div>
              </div>

              <div className="rounded-lg border-l-2 border-cyan-500/50 bg-cyan-500/5 px-3 py-2.5">
                <h4 className="mb-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-cyan-400/80">
                  Matiz
                </h4>
                <p className="text-[13px] leading-relaxed text-slate-300">
                  {caso.accionCorrecta.dictamen.matiz}
                </p>
              </div>
            </>
          ) : (
            <p className="rounded-lg border border-dashed border-white/10 px-3 py-4 text-center text-xs text-slate-600">
              Juega este caso o activa el «Modo evaluación docente» para ver la decisión correcta y su
              fundamento.
            </p>
          )}
        </div>
      )}
    </article>
  )
}
