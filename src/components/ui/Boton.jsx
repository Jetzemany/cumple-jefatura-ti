import { sfx } from '../../engine/sonido.js'

const VARIANTES = {
  primario:
    'bg-cyan-500 text-slate-950 hover:bg-cyan-400 focus-visible:outline-cyan-400 font-semibold shadow-md shadow-cyan-500/25 active:scale-[0.97]',
  secundario:
    'bg-slate-800 text-slate-100 hover:bg-slate-700 ring-1 ring-white/10 focus-visible:outline-slate-400 active:scale-[0.97]',
  fantasma:
    'bg-transparent text-slate-400 hover:text-slate-100 hover:bg-white/5 focus-visible:outline-slate-500 active:scale-[0.97]',
  peligro:
    'bg-rose-600/90 text-[#FBF8F1] hover:bg-rose-500 focus-visible:outline-rose-400 font-medium active:scale-[0.97]',
}

const TAMANOS = {
  sm: 'px-3 py-1.5 text-xs',
  md: 'px-4 py-2 text-sm',
  lg: 'px-6 py-3 text-base',
}

export default function Boton({
  variante = 'secundario',
  tamano = 'md',
  className = '',
  sonido = true,
  onClick,
  children,
  ...props
}) {
  const manejar = (e) => {
    if (sonido) sfx.clic()
    onClick?.(e)
  }

  return (
    <button
      onClick={manejar}
      className={`inline-flex items-center justify-center gap-2 rounded-lg transition-all duration-100
        focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2
        disabled:cursor-not-allowed disabled:opacity-40 disabled:active:scale-100
        ${VARIANTES[variante]} ${TAMANOS[tamano]} ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}
