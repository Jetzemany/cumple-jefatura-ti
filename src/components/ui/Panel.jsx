export default function Panel({ titulo, acciones, className = '', children, cuerpoClassName = '' }) {
  return (
    <section
      className={`flex min-h-0 flex-col overflow-hidden rounded-xl bg-slate-900/60 ring-1 ring-white/10 ${className}`}
    >
      {titulo && (
        <header className="flex shrink-0 items-center justify-between gap-2 border-b border-white/10 bg-white/[0.03] px-4 py-2.5">
          <h2 className="text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-400">
            {titulo}
          </h2>
          {acciones}
        </header>
      )}
      <div className={`min-h-0 flex-1 overflow-y-auto ${cuerpoClassName}`}>{children}</div>
    </section>
  )
}
