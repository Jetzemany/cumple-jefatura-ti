import { UNIDADES } from '../data/config.js'

/**
 * FICHA LEGAL — carta coleccionable de expediente clasificado.
 *
 * La «rareza» no es decorativa: codifica la jerarquía jurídica real. Distinguir
 * una norma constitucional de un código deontológico es criterio de evaluación,
 * y aquí se vuelve una insignia que el jugador aprende a leer de un vistazo.
 */

const RANGOS = {
  constitucional: {
    etiqueta: 'Norma Fundamental',
    color: '#34d399',
    estrellas: 4,
    glifo: '⬟',
  },
  penal: { etiqueta: 'Ley Penal Federal', color: '#fb7185', estrellas: 3, glifo: '§' },
  nom: { etiqueta: 'Norma Oficial', color: '#a78bfa', estrellas: 3, glifo: '◉' },
  federal: { etiqueta: 'Ley Federal', color: '#38bdf8', estrellas: 3, glifo: '§' },
  tratado: { etiqueta: 'Tratado Internacional', color: '#f472b6', estrellas: 2, glifo: '⌘' },
  deontologico: { etiqueta: 'Código Deontológico', color: '#fbbf24', estrellas: 2, glifo: '✦' },
  contractual: { etiqueta: 'Instrumento Contractual', color: '#2dd4bf', estrellas: 2, glifo: '⎆' },
  doctrina: { etiqueta: 'Doctrina / Marco', color: '#94a3b8', estrellas: 1, glifo: '◈' },
}

/** El orden de las comprobaciones importa: de lo más específico a lo general. */
export function clasificar(naturaleza = '') {
  const n = naturaleza.toLowerCase()
  if (n.includes('constitucional')) return RANGOS.constitucional
  if (n.includes('penal')) return RANGOS.penal
  if (n.includes('norma oficial')) return RANGOS.nom
  if (n.includes('tratado')) return RANGOS.tratado
  if (n.includes('deontológico') || n.includes('deontologico')) return RANGOS.deontologico
  if (n.includes('contractual')) return RANGOS.contractual
  if (n.includes('ley federal')) return RANGOS.federal
  return RANGOS.doctrina
}

const ACENTO_UNIDAD = {
  cyan: '#22d3ee',
  violet: '#a78bfa',
  rose: '#fb7185',
  amber: '#fbbf24',
}

/**
 * Sello de trazabilidad del dato duro (penas, plazos, estatus de tratados).
 * Tres estados deliberados: `verificada` sólo debe marcarla una persona que
 * abrió el DOF; `contrastada` significa cotejada contra fuentes secundarias
 * fiables; `pendiente` es un dato que nadie ha confirmado todavía.
 */
const SELLOS_VIGENCIA = {
  verificada: {
    texto: 'verificada · DOF',
    clase: 'bg-emerald-500/10 text-emerald-300 ring-emerald-500/25',
    ayuda: 'Dato duro confirmado contra el Diario Oficial de la Federación.',
  },
  contrastada: {
    texto: 'contrastada',
    clase: 'bg-sky-500/10 text-sky-300 ring-sky-500/25',
    ayuda: 'Cotejada contra fuentes fiables. Falta confirmación directa en el DOF.',
  },
  pendiente: {
    texto: 'por contrastar',
    clase: 'bg-orange-500/10 text-orange-300 ring-orange-500/25',
    ayuda: 'Contiene un dato duro que nadie ha cotejado todavía. Confírmalo antes de citarlo.',
  },
}

function SelloVigencia({ estado, fuente }) {
  const sello = SELLOS_VIGENCIA[estado]
  if (!sello) return null
  return (
    <span
      className={`ml-auto rounded px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wider ring-1 ${sello.clase}`}
      title={fuente ? `${sello.ayuda}\n\nFuente: ${fuente}` : sello.ayuda}
    >
      {sello.texto}
    </span>
  )
}

export default function FichaLegal({ ficha, compacta = false, bloqueada = false }) {
  if (!ficha) return null

  const unidad = UNIDADES[ficha.unidad]
  const rango = clasificar(ficha.naturaleza)
  const acento = ACENTO_UNIDAD[unidad?.acento] ?? '#22d3ee'

  if (bloqueada) {
    return (
      <article className="relative flex items-center gap-3 overflow-hidden rounded-lg border border-dashed border-white/10 bg-slate-950/40 px-4 py-5">
        <span className="text-lg text-slate-700">🔒</span>
        <span className="text-xs text-slate-600">
          Ficha sin descubrir — aparecerá al enfrentar el caso que la invoca.
        </span>
      </article>
    )
  }

  return (
    <article
      className="hoja lamina relative overflow-hidden rounded-lg bg-slate-950/70 transition-transform duration-200 hover:-translate-y-0.5"
      style={{
        boxShadow: `inset 0 0 0 1px ${rango.color}2e, 0 1px 12px -4px ${rango.color}30`,
      }}
    >
      {/* Filo de rareza */}
      <span
        className="absolute inset-y-0 left-0 w-[3px]"
        style={{ background: `linear-gradient(to bottom, ${rango.color}, ${acento})` }}
      />

      {/* Cabecera del expediente */}
      <header
        className="flex items-center gap-2 border-b px-3 py-1.5 pl-4"
        style={{ borderColor: `${rango.color}1f`, background: `${rango.color}0d` }}
      >
        <span className="text-[11px] leading-none" style={{ color: rango.color }}>
          {rango.glifo}
        </span>
        <span
          className="text-[9px] font-black uppercase tracking-[0.14em]"
          style={{ color: rango.color }}
        >
          {rango.etiqueta}
        </span>

        <span className="ml-auto flex items-center gap-0.5" title={`Jerarquía ${rango.estrellas}/4`}>
          {Array.from({ length: 4 }, (_, i) => (
            <span
              key={i}
              className="text-[8px] leading-none"
              style={{ color: i < rango.estrellas ? rango.color : '#1e293b' }}
            >
              ◆
            </span>
          ))}
        </span>

        <span
          className="rounded px-1.5 py-0.5 text-[9px] font-bold"
          style={{ color: acento, background: `${acento}14` }}
        >
          {unidad?.clave}
        </span>
      </header>

      <div className="px-4 py-3">
        <h4 className="text-sm font-semibold leading-snug text-white">{ficha.titulo}</h4>

        <p className="mt-1 font-mono text-[10px] uppercase tracking-wide" style={{ color: acento }}>
          {ficha.ordenamiento}
        </p>
        <p className="font-mono text-[10px] text-slate-500">{ficha.articulo}</p>

        {!compacta && (
          <p className="mt-2.5 text-[13px] leading-relaxed text-slate-300">{ficha.resumen}</p>
        )}

        <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-white/5 pt-2">
          <span className="text-[10px] text-slate-500">
            <span className="font-medium text-slate-400">Vigencia:</span> {ficha.vigencia}
          </span>
          {ficha.verificacion && <SelloVigencia estado={ficha.verificacion} fuente={ficha.fuente} />}
        </div>
      </div>
    </article>
  )
}
