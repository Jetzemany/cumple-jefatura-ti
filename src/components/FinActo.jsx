import { useEffect } from 'react'
import { useJuego } from '../engine/GameContext.jsx'
import { calificarPartida } from '../engine/selectores.js'
import { sfx } from '../engine/sonido.js'
import Medidores from './Medidores.jsx'
import Boton from './ui/Boton.jsx'

/** Desenlace: derrota por medidor en cero o cierre de la partida. */
export default function FinActo() {
  const { estado, despachar } = useJuego()
  const { partida } = estado
  const calificacion = calificarPartida(partida)
  const desenlace = partida.desenlace

  useEffect(() => {
    const t = setTimeout(() => (desenlace ? sfx.derrota() : sfx.victoria()), 280)
    return () => clearTimeout(t)
  }, [desenlace])

  return (
    <div className="flex min-h-screen items-center justify-center overflow-y-auto bg-slate-950 px-6 py-14">
      <div className="animar-entrada w-full max-w-xl">
        <div
          className={`overflow-hidden rounded-xl bg-slate-900/60 ring-1 ${
            desenlace ? 'ring-rose-500/30' : 'ring-emerald-500/30'
          }`}
        >
          <header
            className={`border-b px-6 py-5 ${
              desenlace
                ? 'border-rose-500/20 bg-rose-500/10'
                : 'border-emerald-500/20 bg-emerald-500/10'
            }`}
          >
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] opacity-70">
              {desenlace ? 'Partida terminada' : 'Expediente cerrado'}
            </p>
            <h1 className="mt-1 text-2xl font-bold text-white">
              {desenlace ? desenlace.titulo : 'Llegaste al final'}
            </h1>
          </header>

          <div className="space-y-5 px-6 py-6">
            <p className="text-[15px] leading-relaxed text-slate-300">
              {desenlace
                ? desenlace.texto
                : 'Cerraste los casos disponibles. Tu expediente queda como constancia de cómo decidiste cuando nadie te estaba calificando — salvo esta pantalla.'}
            </p>

            <div className="rounded-lg bg-slate-950/50 ring-1 ring-white/10">
              <Medidores valores={partida.medidores} />
            </div>

            <div className="flex items-baseline justify-between gap-3 rounded-lg bg-slate-950/50 px-4 py-3 ring-1 ring-white/10">
              <span className="text-xs text-slate-400">Desempeño ético-jurídico</span>
              <span className="text-right">
                <span className="text-2xl font-bold text-white">{calificacion.promedio}</span>
                <span className="text-sm text-slate-500">/100</span>
                <span className="ml-2 text-sm font-medium text-cyan-300">{calificacion.nivel}</span>
              </span>
            </div>
          </div>

          <footer className="flex flex-wrap gap-3 border-t border-white/10 bg-slate-950/40 px-6 py-4">
            <Boton variante="primario" onClick={() => despachar({ tipo: 'NUEVA_PARTIDA', acto: 1 })}>
              Jugar de nuevo
            </Boton>
            <Boton onClick={() => despachar({ tipo: 'IR_A', vista: 'compendio' })}>Compendio</Boton>
            <Boton variante="fantasma" onClick={() => despachar({ tipo: 'IR_A', vista: 'menu' })}>
              Menú principal
            </Boton>
          </footer>
        </div>
      </div>
    </div>
  )
}
