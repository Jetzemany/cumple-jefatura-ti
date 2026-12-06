import { useEffect, useState } from 'react'
import { obtenerFicha } from '../data/fichas.js'
import { MEDIDORES, VEREDICTOS } from '../data/config.js'
import { sfx } from '../engine/sonido.js'
import FichaLegal from './FichaLegal.jsx'
import Sello, { SELLOS } from './Sello.jsx'
import Boton from './ui/Boton.jsx'

const ESTILO = {
  correcta: { marco: 'ring-emerald-500/40', barra: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30' },
  insuficiente: { marco: 'ring-amber-500/40', barra: 'bg-amber-500/15 text-amber-300 border-amber-500/30' },
  incorrecta: { marco: 'ring-rose-500/40', barra: 'bg-rose-500/15 text-rose-300 border-rose-500/30' },
  omision: { marco: 'ring-slate-500/30', barra: 'bg-slate-700/40 text-slate-300 border-white/10' },
}

/** ¿El golpe amerita sacudida? Sube el riesgo legal o hunde un medidor. */
function esGolpeFuerte(efectos = {}) {
  if ((efectos.riesgoLegal ?? 0) >= 10) return true
  return Object.entries(efectos).some(([k, v]) => !MEDIDORES[k]?.invertido && v <= -10)
}

/**
 * El Dictamen es el corazón pedagógico: retroalimentación inmediata con
 * (a) consecuencia narrativa, (b) fundamento citado y matiz, (c) la bandera
 * sembrada. El sello y el sonido existen para que la decisión *se sienta*.
 */
export default function Dictamen({ accion, racha = 0, mitigadas = [], onCerrar }) {
  const { dictamen, efectos, siembra, verbo, etiqueta } = accion
  const estilo = ESTILO[dictamen.veredicto] ?? ESTILO.omision
  const golpe = esGolpeFuerte(efectos)

  const [sellado, setSellado] = useState(false)
  const [despejado, setDespejado] = useState(false)

  useEffect(() => {
    // El sello cae un instante después de abrirse el panel, golpea, y se retira:
    // el impacto no debe estorbar la lectura del fundamento.
    const golpear = setTimeout(() => {
      setSellado(true)
      if (dictamen.veredicto === 'correcta') {
        sfx.selloAprobado()
        if (racha >= 2) setTimeout(() => sfx.combo(racha), 260)
      } else if (dictamen.veredicto === 'insuficiente') {
        sfx.selloMitigado()
      } else {
        sfx.selloRechazado()
      }
      if (golpe) setTimeout(() => sfx.alarma(), 300)
    }, 220)

    const despejar = setTimeout(() => setDespejado(true), 1750)
    return () => {
      clearTimeout(golpear)
      clearTimeout(despejar)
    }
  }, [dictamen.veredicto, golpe, racha])

  const selloVisible = sellado && !despejado

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-slate-950/85 p-4 backdrop-blur-sm sm:items-center">
      <div
        role="dialog"
        aria-modal="true"
        className={`animar-dictamen relative flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-xl bg-slate-900 ring-1 ${
          estilo.marco
        } ${sellado && golpe ? 'animar-sacudida animar-destello-rojo' : ''}`}
      >
        {/* Sello de impacto: golpea y se retira a los 1.75 s */}
        {sellado && (
          <div
            className={`pointer-events-none absolute inset-x-0 top-20 z-20 h-40 transition-opacity duration-500 ${
              despejado ? 'opacity-0' : 'opacity-100'
            }`}
          >
            <Sello veredicto={dictamen.veredicto} />
          </div>
        )}

        <header className={`flex shrink-0 items-center gap-3 border-b px-6 py-4 ${estilo.barra}`}>
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-slate-950/40 text-base font-black">
            {SELLOS[dictamen.veredicto]?.glifo ?? '—'}
          </span>
          <div className="min-w-0">
            <p className="text-[10px] font-semibold uppercase tracking-[0.14em] opacity-70">Dictamen</p>
            <h2 className="text-base font-semibold">{VEREDICTOS[dictamen.veredicto]?.etiqueta}</h2>
          </div>
          <span className="ml-auto shrink-0 rounded bg-slate-950/40 px-2 py-1 font-mono text-[10px] uppercase tracking-wider opacity-80">
            {verbo}
          </span>
        </header>

        <div className="min-h-0 flex-1 space-y-5 overflow-y-auto px-6 py-5">
          <p className="text-xs italic text-slate-500">Elegiste: «{etiqueta}»</p>

          <section
            className={`transition-all duration-500 ${
              selloVisible ? 'pt-12 opacity-35 blur-[1px]' : 'pt-0 opacity-100 blur-0'
            }`}
          >
            <h3 className="mb-1.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-slate-500">
              Qué pasó en la empresa
            </h3>
            <p className="text-[15px] leading-relaxed text-slate-200">{dictamen.consecuencia}</p>
          </section>

          <section className="flex flex-wrap gap-2">
            {Object.entries(efectos)
              .filter(([, v]) => v !== 0)
              .map(([clave, v]) => {
                const cfg = MEDIDORES[clave]
                const bueno = (cfg.invertido ? -v : v) > 0
                return (
                  <span
                    key={clave}
                    className={`animar-pop rounded-md px-2 py-1 text-[11px] font-semibold ring-1 ${
                      bueno
                        ? 'bg-emerald-500/10 text-emerald-300 ring-emerald-500/20'
                        : 'bg-rose-500/10 text-rose-300 ring-rose-500/20'
                    }`}
                  >
                    {cfg.etiqueta} {v > 0 ? '+' : ''}
                    {v}
                  </span>
                )
              })}
          </section>

          <section>
            <h3 className="mb-2 text-[10px] font-semibold uppercase tracking-[0.12em] text-slate-500">
              Fundamento — añadido a tu Expediente Legal
            </h3>
            <div className="space-y-2">
              {dictamen.fundamento.map((id) => (
                <FichaLegal key={id} ficha={obtenerFicha(id)} />
              ))}
            </div>
          </section>

          <section className="rounded-lg border-l-2 border-cyan-500/50 bg-cyan-500/5 px-4 py-3">
            <h3 className="mb-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-cyan-400/80">
              Matiz
            </h3>
            <p className="text-[13px] leading-relaxed text-slate-300">{dictamen.matiz}</p>
          </section>

          {mitigadas.length > 0 && (
            <section className="flex flex-wrap items-center gap-2 rounded-lg border border-emerald-500/20 bg-emerald-500/5 px-4 py-3">
              <span className="text-[10px] font-semibold uppercase tracking-[0.12em] text-emerald-400/80">
                Riesgos neutralizados
              </span>
              {mitigadas.map((s) => (
                <span
                  key={s}
                  className="rounded bg-emerald-500/10 px-2 py-0.5 font-mono text-[10px] text-emerald-300 ring-1 ring-emerald-500/25 line-through decoration-emerald-400/60"
                >
                  {s}
                </span>
              ))}
              <span className="w-full text-[11px] text-slate-500">
                La política que acabas de redactar deja sin efecto estas banderas de cara a los actos
                siguientes.
              </span>
            </section>
          )}

          {siembra?.length > 0 && (
            <section className="flex flex-wrap items-center gap-2 rounded-lg bg-slate-950/60 px-4 py-3 ring-1 ring-white/5">
              <span className="text-[10px] font-semibold uppercase tracking-[0.12em] text-slate-500">
                Queda registrado
              </span>
              {siembra.map((s) => (
                <span
                  key={s}
                  className="rounded bg-violet-500/10 px-2 py-0.5 font-mono text-[10px] text-violet-300 ring-1 ring-violet-500/20"
                >
                  {s}
                </span>
              ))}
              <span className="w-full text-[11px] text-slate-600">
                Esta decisión puede volver a aparecer en actos posteriores.
              </span>
            </section>
          )}
        </div>

        <footer className="shrink-0 border-t border-white/10 bg-slate-950/40 px-6 py-4">
          <Boton variante="primario" className="w-full" onClick={onCerrar} autoFocus>
            Continuar
          </Boton>
        </footer>
      </div>
    </div>
  )
}
