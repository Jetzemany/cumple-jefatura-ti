/**
 * SELLO — el estampado de impacto que resuelve visualmente cada decisión.
 * Se dibuja con SVG y CSS; la onda expansiva refuerza el golpe sonoro.
 */

export const SELLOS = {
  correcta: { texto: 'DECISIÓN APROBADA', color: '#34d399', glifo: '✓' },
  insuficiente: { texto: 'MITIGADO', color: '#fbbf24', glifo: '≈' },
  incorrecta: { texto: 'RIESGO DETECTADO', color: '#fb7185', glifo: '!' },
  omision: { texto: 'SIN ATENDER', color: '#94a3b8', glifo: '—' },
}

export default function Sello({ veredicto, className = '' }) {
  const sello = SELLOS[veredicto] ?? SELLOS.omision

  return (
    <div className={`pointer-events-none absolute inset-0 grid place-items-center ${className}`}>
      {/* Onda de impacto */}
      <span
        className="animar-onda absolute h-40 w-40 rounded-full"
        style={{ border: `3px solid ${sello.color}` }}
      />

      <div
        className="animar-sello select-none"
        style={{ animationDelay: '0.08s', color: sello.color }}
      >
        <div
          className="flex items-center gap-2.5 rounded-md border-[3px] px-5 py-2.5"
          style={{
            borderColor: sello.color,
            boxShadow: `0 0 26px ${sello.color}40, inset 0 0 18px ${sello.color}1f`,
            background: 'rgba(2, 6, 23, 0.72)',
          }}
        >
          <span className="text-2xl font-black leading-none">{sello.glifo}</span>
          <span className="text-lg font-black uppercase tracking-[0.14em]">{sello.texto}</span>
        </div>
      </div>
    </div>
  )
}
