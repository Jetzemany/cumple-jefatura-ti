import { useEffect, useRef, useState } from 'react'

/** Multiplicador: la racha de aciertos consecutivos, con techo en ×5. */
export const multiplicadorDe = (racha) => Math.max(1, Math.min(racha, 5))

/**
 * Marcador de puntos y racha. Los puntos suben con una animación de conteo y
 * la insignia de combo late cuando el multiplicador crece.
 */
export default function MarcadorCombo({ puntos = 0, racha = 0 }) {
  const [mostrado, setMostrado] = useState(puntos)
  const [pulso, setPulso] = useState(false)
  const anterior = useRef(puntos)
  const rachaAnterior = useRef(racha)

  // Conteo animado hacia el nuevo total.
  useEffect(() => {
    const desde = anterior.current
    anterior.current = puntos
    if (desde === puntos) return

    const duracion = 450
    const inicio = performance.now()
    let raf

    const paso = (t) => {
      const avance = Math.min(1, (t - inicio) / duracion)
      const suave = 1 - Math.pow(1 - avance, 3)
      setMostrado(Math.round(desde + (puntos - desde) * suave))
      if (avance < 1) raf = requestAnimationFrame(paso)
    }
    raf = requestAnimationFrame(paso)
    return () => cancelAnimationFrame(raf)
  }, [puntos])

  useEffect(() => {
    if (racha > rachaAnterior.current && racha >= 2) {
      setPulso(true)
      const t = setTimeout(() => setPulso(false), 400)
      return () => clearTimeout(t)
    }
    rachaAnterior.current = racha
  }, [racha])

  const mult = multiplicadorDe(racha)
  const enRacha = racha >= 2

  return (
    <div className="flex items-center gap-2.5">
      <div className="text-right leading-none">
        <span className="block text-[9px] uppercase tracking-[0.16em] text-slate-500">Puntos</span>
        <span className="block font-mono text-sm font-bold tabular-nums text-slate-100">
          {mostrado.toLocaleString('es-MX')}
        </span>
      </div>

      {enRacha && (
        <span
          className={`rounded-md px-2 py-1 text-[11px] font-black uppercase tracking-wider ring-1 ${
            pulso ? 'animar-pop' : ''
          } ${
            mult >= 4
              ? 'bg-amber-500/20 text-amber-300 ring-amber-500/40'
              : 'bg-cyan-500/15 text-cyan-300 ring-cyan-500/30'
          }`}
          title={`${racha} decisiones correctas consecutivas`}
        >
          Combo ×{mult}
        </span>
      )}
    </div>
  )
}
