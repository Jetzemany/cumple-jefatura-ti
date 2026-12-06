import { useEffect, useState } from 'react'
import { useJuego } from '../engine/GameContext.jsx'
import { ACTOS, EMPRESA } from '../data/config.js'
import { ARTEFACTOS_POR_ID } from '../data/artefactos.js'
import { progresoExpediente } from '../engine/selectores.js'
import { sfx } from '../engine/sonido.js'
import Panel from './ui/Panel.jsx'
import Boton from './ui/Boton.jsx'
import Bandeja from './Bandeja.jsx'
import VisorArtefacto from './VisorArtefacto.jsx'
import Dictamen from './Dictamen.jsx'
import Medidores from './Medidores.jsx'
import RelojJornada from './RelojJornada.jsx'
import ExpedienteLegal from './ExpedienteLegal.jsx'
import MarcadorCombo from './MarcadorCombo.jsx'
import TickerNoticias from './TickerNoticias.jsx'

const ROMANOS = { 1: 'I', 2: 'II', 3: 'III', 4: 'IV' }

/**
 * Salto directo a cualquier acto, para evaluación.
 * Reinicia la partida, así que pide confirmación cuando hay avance que perder.
 */
function SaltoDeActo({ actoActual, onSaltar }) {
  const saltar = (n) => {
    if (n === actoActual) return
    sfx.clic()
    const aviso =
      `Saltarás al Acto ${ROMANOS[n]} — ${ACTOS[n].titulo}.\n\n` +
      'Esto inicia una partida nueva en ese acto y descarta el avance actual. ¿Continuar?'
    if (confirm(aviso)) onSaltar(n)
  }

  return (
    <div className="flex items-center gap-1.5" title="Saltar directamente a cualquier acto (modo evaluación)">
      <span className="hidden text-[10px] uppercase tracking-wider text-slate-500 sm:inline">
        Saltar a
      </span>
      <div className="flex overflow-hidden rounded-md ring-1 ring-white/10">
        {Object.keys(ACTOS).map((clave) => {
          const n = Number(clave)
          const activo = n === actoActual
          return (
            <button
              key={n}
              onClick={() => saltar(n)}
              aria-current={activo ? 'step' : undefined}
              aria-label={`Acto ${ROMANOS[n]} — ${ACTOS[n].titulo}`}
              className={`px-2 py-1 font-mono text-[11px] font-bold transition-colors ${
                activo
                  ? 'bg-cyan-500/20 text-cyan-300'
                  : 'bg-slate-800/60 text-slate-400 hover:bg-slate-700 hover:text-slate-100'
              }`}
            >
              {ROMANOS[n]}
            </button>
          )
        })}
      </div>
    </div>
  )
}

export default function Escritorio() {
  const { estado, despachar } = useJuego()
  const { partida, ui } = estado
  const [expedienteAbierto, setExpedienteAbierto] = useState(false)

  const acto = ACTOS[partida.acto]
  const artefacto = ui.artefactoAbierto ? ARTEFACTOS_POR_ID[ui.artefactoAbierto] : null
  const progreso = progresoExpediente(partida.fichasDesbloqueadas)
  const sinTiempo = partida.tiempoRestante <= 0

  // Campanilla de bienvenida: la bandeja «llega» al abrir el acto.
  useEffect(() => {
    const t = setTimeout(() => sfx.mensaje(), 420)
    return () => clearTimeout(t)
  }, [partida.acto])

  const abrirArtefacto = (id) => {
    sfx.abrir()
    despachar({ tipo: 'ABRIR_ARTEFACTO', id })
  }

  const consultarFicha = (id) => {
    sfx.abrir()
    despachar({ tipo: 'CONSULTAR_FICHA', id })
    setExpedienteAbierto(true)
  }

  const cerrarExpediente = () => {
    setExpedienteAbierto(false)
    despachar({ tipo: 'CERRAR_FICHA' })
  }

  return (
    <div className="fondo-rejilla flex h-screen flex-col bg-slate-950">
      {/* Barra superior — HUD */}
      <header className="flex shrink-0 flex-wrap items-center gap-x-4 gap-y-2 border-b border-white/10 bg-slate-900/85 px-4 py-2 backdrop-blur">
        <button
          onClick={() => {
            sfx.clic()
            despachar({ tipo: 'IR_A', vista: 'menu' })
          }}
          className="text-sm font-black tracking-tight text-white transition-colors hover:text-cyan-300"
        >
          CUMPLE
        </button>
        <span className="hidden text-xs text-slate-500 lg:inline">{EMPRESA.nombre}</span>

        <span className="rounded bg-white/5 px-2 py-0.5 text-[11px] text-slate-300 ring-1 ring-white/10">
          Acto {partida.acto} · {acto?.titulo}
        </span>

        <SaltoDeActo
          actoActual={partida.acto}
          onSaltar={(n) => despachar({ tipo: 'NUEVA_PARTIDA', acto: n })}
        />

        <div className="ml-auto flex items-center gap-4">
          <MarcadorCombo puntos={partida.puntos ?? 0} racha={partida.racha ?? 0} />

          <span className="h-6 w-px bg-white/10" />

          <RelojJornada restante={partida.tiempoRestante} total={acto?.tiempoJornada ?? 6} />

          <Boton tamano="sm" onClick={() => setExpedienteAbierto(true)}>
            ◆ Expediente
            <span className="font-mono text-[10px] opacity-60">
              {progreso.desbloqueadas}/{progreso.total}
            </span>
          </Boton>

          <button
            onClick={() => {
              if (ui.silencio) sfx.setSilencio(false)
              sfx.clic()
              despachar({ tipo: 'TOGGLE_SILENCIO' })
            }}
            title={ui.silencio ? 'Activar sonido' : 'Silenciar'}
            aria-pressed={ui.silencio}
            className={`rounded-lg px-2 py-1.5 text-sm ring-1 transition-colors ${
              ui.silencio
                ? 'bg-rose-500/10 text-rose-300 ring-rose-500/25'
                : 'bg-slate-800 text-slate-300 ring-white/10 hover:bg-slate-700'
            }`}
          >
            {ui.silencio ? '🔇' : '🔊'}
          </button>
        </div>
      </header>

      {sinTiempo && partida.pendientes.length > 0 && (
        <div className="flex shrink-0 flex-wrap items-center gap-3 border-b border-amber-500/20 bg-amber-500/10 px-5 py-2 text-xs text-amber-200">
          <span className="pulso-peligro font-bold">⏱</span>
          <span>
            Se acabó la jornada. Quedan {partida.pendientes.length} asuntos sin atender; cerrar el día
            aplicará sus consecuencias.
          </span>
          <Boton
            tamano="sm"
            variante="secundario"
            className="ml-auto"
            onClick={() => despachar({ tipo: 'TERMINAR_JORNADA' })}
          >
            Cerrar la jornada
          </Boton>
        </div>
      )}

      <main className="grid min-h-0 flex-1 gap-3 p-3 lg:grid-cols-[310px_1fr_250px]">
        <Panel titulo={`Bandeja · ${partida.pendientes.length} sin atender`} className="min-h-0">
          <Bandeja
            pendientes={partida.pendientes}
            resueltos={partida.resueltos}
            abierto={ui.artefactoAbierto}
            onAbrir={abrirArtefacto}
          />
        </Panel>

        <Panel className="min-h-0" cuerpoClassName="h-full">
          <VisorArtefacto
            artefacto={artefacto}
            fichasDesbloqueadas={partida.fichasDesbloqueadas}
            onConsultarFicha={consultarFicha}
            onEjecutar={(artefactoId, accionId) =>
              despachar({ tipo: 'EJECUTAR_ACCION', artefactoId, accionId })
            }
            sinTiempo={sinTiempo}
          />
        </Panel>

        <div className="hidden min-h-0 flex-col gap-3 lg:flex">
          <Panel titulo="Estado del área">
            <Medidores valores={partida.medidores} />
          </Panel>

          <Panel titulo="Registro interno" className="min-h-0">
            <div className="space-y-1.5 p-3">
              {partida.siembras.length === 0 ? (
                <p className="text-[11px] leading-relaxed text-slate-600">
                  Todavía no hay nada en tu expediente interno. Lo que decidas aquí se queda
                  registrado.
                </p>
              ) : (
                partida.siembras.map((s) => (
                  <div
                    key={s}
                    className="animar-subir rounded bg-violet-500/10 px-2 py-1 font-mono text-[10px] text-violet-300 ring-1 ring-violet-500/20"
                  >
                    {s}
                  </div>
                ))
              )}
            </div>
          </Panel>
        </div>
      </main>

      <TickerNoticias partida={partida} />

      {expedienteAbierto && (
        <ExpedienteLegal
          desbloqueadas={partida.fichasDesbloqueadas}
          fichaDestacada={ui.fichaAbierta}
          onCerrar={cerrarExpediente}
        />
      )}

      {ui.dictamenActivo && (
        <Dictamen
          accion={ui.dictamenActivo.accion}
          racha={partida.racha ?? 0}
          mitigadas={ui.dictamenActivo.mitigadas ?? []}
          onCerrar={() => despachar({ tipo: 'CERRAR_DICTAMEN' })}
        />
      )}
    </div>
  )
}
