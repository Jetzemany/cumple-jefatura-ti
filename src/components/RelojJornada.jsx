/**
 * Reloj de jornada. El tiempo es el recurso escaso que convierte una lista de
 * casos en un juego: no alcanza para atender todo Y consultar todas las leyes.
 */
export default function RelojJornada({ restante, total }) {
  const critico = restante <= 1
  const bajo = restante <= 2

  return (
    <div className="flex items-center gap-3">
      <span className="text-[11px] uppercase tracking-wider text-slate-500">Jornada</span>
      <div className="flex gap-1" role="meter" aria-valuenow={restante} aria-valuemax={total}>
        {Array.from({ length: total }, (_, i) => (
          <span
            key={i}
            className={`h-4 w-1.5 rounded-sm transition-colors duration-300 ${
              i < restante
                ? critico
                  ? 'bg-rose-500'
                  : bajo
                    ? 'bg-amber-400'
                    : 'bg-cyan-400'
                : 'bg-slate-800'
            }`}
          />
        ))}
      </div>
      <span
        className={`font-mono text-xs font-semibold tabular-nums ${
          critico ? 'text-rose-300' : bajo ? 'text-amber-300' : 'text-slate-400'
        }`}
      >
        {restante}/{total}
      </span>
    </div>
  )
}
