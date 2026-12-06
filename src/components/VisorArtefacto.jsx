import { obtenerFicha } from '../data/fichas.js'
import Avatar from './Avatar.jsx'

export const ICONO_TIPO = {
  correo: '✉',
  chat: '💬',
  ticket: '🎫',
  pr: '🔀',
  contrato: '📄',
}

/**
 * Visor del artefacto abierto. Lo importante del diseño: las opciones NO se
 * presentan como «A/B/C/D», sino como verbos de interfaz que harías clic en un
 * trabajo real. El jugador nunca ve una pregunta de examen.
 */
export default function VisorArtefacto({
  artefacto,
  fichasDesbloqueadas,
  onConsultarFicha,
  onEjecutar,
  sinTiempo,
}) {
  if (!artefacto) {
    return (
      <div className="flex h-full flex-col items-center justify-center gap-2 p-8 text-center">
        <span className="text-3xl opacity-20">✉</span>
        <p className="text-sm text-slate-500">Selecciona un asunto de la bandeja.</p>
        <p className="max-w-xs text-xs text-slate-600">
          El tiempo sólo corre cuando actúas o cuando consultas una ficha nueva del Expediente Legal.
        </p>
      </div>
    )
  }

  const { remitente } = artefacto

  return (
    <article className="animar-entrada flex h-full flex-col">
      {/* Encabezado del artefacto */}
      <header className="shrink-0 border-b border-white/10 px-5 py-3">
        <div className="mb-2 flex items-center gap-2">
          <span className="text-sm">{ICONO_TIPO[artefacto.tipo]}</span>
          <span className="rounded bg-white/5 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider text-slate-400 ring-1 ring-white/10">
            {artefacto.etiquetaTipo}
          </span>
          <span className="ml-auto font-mono text-[10px] text-slate-600">{artefacto.id}</span>
        </div>

        <h2 className="text-lg font-semibold leading-snug text-white">{artefacto.asunto}</h2>

        <div className="mt-2 flex items-center gap-3">
          <Avatar
            rol={remitente.rol}
            expresion={remitente.expresion}
            nombre={remitente.nombre}
            tamano={40}
            destacado
          />
          <span className="min-w-0">
            <span className="block truncate text-sm font-semibold text-slate-100">
              {remitente.nombre}
            </span>
            <span className="block truncate text-[11px] text-slate-500">{remitente.puesto}</span>
          </span>
        </div>
      </header>

      {/* Cuerpo */}
      <div className="min-h-0 flex-1 overflow-y-auto px-5 py-3">
        <p className="text-[14px] leading-relaxed text-slate-200">{artefacto.cuerpo}</p>

        {artefacto.adjunto && (
          <div className="mt-3 flex items-center gap-2.5 rounded-lg bg-slate-950/60 px-3 py-2 ring-1 ring-white/10">
            <span className="text-sm opacity-60">📎</span>
            <span className="min-w-0">
              <span className="block truncate font-mono text-xs text-slate-300">
                {artefacto.adjunto.etiqueta}
              </span>
              <span className="block truncate text-[11px] text-slate-500">
                {artefacto.adjunto.detalle}
              </span>
            </span>
          </div>
        )}

        {/* Consulta rápida al Expediente Legal */}
        {artefacto.fichasConsultables?.length > 0 && (
          <div className="mt-3">
            <h3 className="mb-2 text-[10px] font-semibold uppercase tracking-[0.12em] text-slate-500">
              Consulta rápida — Expediente Legal
            </h3>
            <div className="flex flex-wrap gap-2">
              {artefacto.fichasConsultables.map((id) => {
                const ficha = obtenerFicha(id)
                if (!ficha) return null
                const desbloqueada = fichasDesbloqueadas.includes(id)
                return (
                  <button
                    key={id}
                    onClick={() => onConsultarFicha(id)}
                    disabled={!desbloqueada && sinTiempo}
                    title={
                      desbloqueada
                        ? 'Ya está en tu Expediente — consultar es gratis'
                        : 'Consultar por primera vez cuesta 1 de jornada'
                    }
                    className={`group flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-[11px] transition-colors disabled:cursor-not-allowed disabled:opacity-30 ${
                      desbloqueada
                        ? 'bg-cyan-500/10 text-cyan-300 ring-1 ring-cyan-500/20 hover:bg-cyan-500/20'
                        : 'bg-slate-800 text-slate-400 ring-1 ring-white/10 hover:bg-slate-700 hover:text-slate-200'
                    }`}
                  >
                    <span className="opacity-60">{desbloqueada ? '◆' : '◇'}</span>
                    <span className="font-medium">{ficha.ordenamiento}</span>
                    <span className="opacity-60">{ficha.articulo}</span>
                    {!desbloqueada && (
                      <span className="ml-0.5 rounded bg-amber-500/20 px-1 font-mono text-[9px] text-amber-300">
                        −1
                      </span>
                    )}
                  </button>
                )
              })}
            </div>
          </div>
        )}
      </div>

      {/* Acciones */}
      <footer className="shrink-0 border-t border-white/10 bg-slate-950/40 px-5 py-3">
        <h3 className="mb-2 text-[10px] font-semibold uppercase tracking-[0.12em] text-slate-500">
          ¿Qué haces?
        </h3>
        <div className="space-y-1.5">
          {artefacto.acciones.map((accion) => (
            <button
              key={accion.id}
              onClick={() => onEjecutar(artefacto.id, accion.id)}
              className="group flex w-full items-center gap-3 rounded-lg bg-slate-800/60 px-3.5 py-2 text-left ring-1 ring-white/10 transition-all hover:bg-slate-700/70 hover:ring-cyan-500/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-400"
            >
              <span className="shrink-0 rounded bg-slate-950/60 px-2 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-cyan-400/80 ring-1 ring-white/5">
                {accion.verbo}
              </span>
              <span className="min-w-0 flex-1 text-sm text-slate-200">{accion.etiqueta}</span>
              <span className="shrink-0 text-slate-600 transition-transform group-hover:translate-x-0.5 group-hover:text-cyan-400">
                →
              </span>
            </button>
          ))}
        </div>
        <p className="mt-2 text-[11px] text-slate-600">
          Actuar consume {artefacto.costoTiempo} de jornada. No atender también tiene consecuencias.
        </p>
      </footer>
    </article>
  )
}
