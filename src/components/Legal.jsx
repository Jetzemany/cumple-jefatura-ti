import { useJuego } from '../engine/GameContext.jsx'
import { PROYECTO, LICENCIAS, RECURSOS_TERCEROS } from '../data/proyecto.js'
import Boton from './ui/Boton.jsx'

/** Criterio 7 — licenciamiento propio y atribución de recursos de terceros. */
export default function Legal() {
  const { despachar } = useJuego()

  return (
    <div className="min-h-screen overflow-y-auto bg-slate-950">
      <div className="mx-auto max-w-3xl px-6 py-12">
        <header className="mb-8 flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-white">Licencia y créditos</h1>
            <p className="mt-1 text-sm text-slate-400">
              {PROYECTO.nombre} v{PROYECTO.version}
            </p>
          </div>
          <Boton variante="fantasma" onClick={() => despachar({ tipo: 'IR_A', vista: 'menu' })}>
            Menú
          </Boton>
        </header>

        <section className="mb-6 rounded-xl bg-slate-900/60 p-5 ring-1 ring-white/10">
          <h2 className="mb-3 text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-400">
            Autoría
          </h2>
          <dl className="grid gap-x-6 gap-y-2 text-sm sm:grid-cols-2">
            <Dato etiqueta="Autor" valor={PROYECTO.autor} />
            <Dato etiqueta="Matrícula" valor={PROYECTO.matricula} />
            <Dato etiqueta="Institución" valor={PROYECTO.institucion} />
            <Dato etiqueta="Programa" valor={PROYECTO.programa} />
            <Dato etiqueta="Asignatura" valor={PROYECTO.asignatura} />
            <Dato etiqueta="Docente" valor={PROYECTO.docente} />
            <Dato etiqueta="Ciclo" valor={PROYECTO.ciclo} />
          </dl>
          <p className="mt-4 text-xs text-slate-500">
            © {new Date().getFullYear()} {PROYECTO.autor}. Todos los textos de casos, dictámenes y
            fichas son redacción original del autor.
          </p>
        </section>

        <section className="mb-6 grid gap-4 sm:grid-cols-2">
          {Object.entries(LICENCIAS).map(([clave, lic]) => (
            <div key={clave} className="rounded-xl bg-slate-900/60 p-5 ring-1 ring-white/10">
              <h2 className="mb-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-400">
                {clave === 'codigo' ? 'Código fuente' : 'Contenido educativo'}
              </h2>
              <p className="mb-2 text-lg font-semibold text-cyan-300">{lic.nombre}</p>
              <p className="text-[13px] leading-relaxed text-slate-300">{lic.texto}</p>
            </div>
          ))}
        </section>

        <section className="mb-6 rounded-xl bg-slate-900/60 p-5 ring-1 ring-white/10">
          <h2 className="mb-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-400">
            Recursos de terceros
          </h2>
          <p className="mb-4 text-xs text-slate-500">
            No se utilizan imágenes, tipografías de pago, sonidos ni iconografía de terceros: toda la
            interfaz se dibuja con CSS y caracteres Unicode.
          </p>
          <div className="space-y-3">
            {RECURSOS_TERCEROS.map((r) => (
              <div key={r.recurso} className="border-l-2 border-white/10 pl-3">
                <p className="text-sm font-medium text-slate-200">{r.recurso}</p>
                <p className="text-xs text-slate-500">{r.autor}</p>
                <p className="mt-0.5 text-xs">
                  <span className="rounded bg-white/5 px-1.5 py-0.5 text-[11px] text-cyan-300 ring-1 ring-white/10">
                    {r.licencia}
                  </span>
                  <span className="ml-2 text-slate-500">{r.uso}</span>
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-xl border border-amber-500/20 bg-amber-500/5 p-5">
          <h2 className="mb-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-amber-300">
            Advertencia sobre el contenido jurídico
          </h2>
          <p className="text-[13px] leading-relaxed text-slate-300">
            Este juego tiene fines exclusivamente educativos y no constituye asesoría legal. Los
            resúmenes de las fichas son redacción propia del autor a partir de textos normativos
            publicados en el Diario Oficial de la Federación. Las fichas marcadas como{' '}
            <span className="rounded bg-orange-500/10 px-1.5 py-0.5 text-[11px] text-orange-300 ring-1 ring-orange-500/20">
              verificar en DOF
            </span>{' '}
            contienen datos duros (penas, plazos o estatus de tratados) sujetos a reforma, que deben
            confirmarse contra la fuente oficial antes de citarse.
          </p>
        </section>
      </div>
    </div>
  )
}

function Dato({ etiqueta, valor }) {
  const pendiente = typeof valor === 'string' && valor.includes('[')
  return (
    <div>
      <dt className="text-[11px] uppercase tracking-wider text-slate-500">{etiqueta}</dt>
      <dd className={pendiente ? 'text-sm font-medium text-amber-300' : 'text-sm text-slate-200'}>
        {valor}
      </dd>
    </div>
  )
}
