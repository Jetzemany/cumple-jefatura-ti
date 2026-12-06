import { useMemo } from 'react'
import { construirTitulares } from '../data/noticias.js'

const TONO = {
  malo: { punto: 'bg-rose-500', texto: 'text-rose-200' },
  alerta: { punto: 'bg-amber-400', texto: 'text-amber-200' },
  bueno: { punto: 'bg-emerald-400', texto: 'text-emerald-200' },
  neutro: { punto: 'bg-slate-500', texto: 'text-slate-400' },
}

/**
 * Cinta de noticias corporativa. Lee las siembras y los medidores de la
 * partida: lo que decidiste en privado termina saliendo en el noticiero.
 */
export default function TickerNoticias({ partida }) {
  const titulares = useMemo(() => construirTitulares(partida), [partida])

  // Duplicamos la lista para que el desplazamiento al 50% sea un bucle limpio.
  const cinta = [...titulares, ...titulares]

  return (
    <div className="flex shrink-0 items-stretch border-t border-white/10 bg-slate-900/90">
      <div className="flex shrink-0 items-center gap-2 bg-rose-600 px-3 py-1.5">
        <span className="pulso-peligro h-1.5 w-1.5 rounded-full bg-[#FBF8F1]" />
        <span className="text-[10px] font-black uppercase tracking-[0.14em] text-[#FBF8F1]">
          Sigma&nbsp;Noticias
        </span>
      </div>

      <div className="relative flex-1 overflow-hidden">
        <div className="cinta-ticker flex w-max items-center gap-10 py-1.5 pl-6">
          {cinta.map((n, i) => {
            const tono = TONO[n.tono] ?? TONO.neutro
            return (
              <span key={i} className="flex shrink-0 items-center gap-2.5 text-xs whitespace-nowrap">
                <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${tono.punto}`} />
                <span className={tono.texto}>{n.texto}</span>
              </span>
            )
          })}
        </div>
        {/* Degradados laterales para que el texto entre y salga sin cortarse */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-8 bg-gradient-to-r from-slate-900/90 to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-slate-900/90 to-transparent" />
      </div>
    </div>
  )
}
