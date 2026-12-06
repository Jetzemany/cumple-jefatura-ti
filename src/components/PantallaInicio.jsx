import { useState } from 'react'
import { useJuego } from '../engine/GameContext.jsx'
import { PROYECTO, LICENCIAS, DATOS_TRATADOS } from '../data/proyecto.js'
import Boton from './ui/Boton.jsx'

/**
 * Pantalla de entrada — Aviso de Privacidad diegético.
 *
 * Es la primera pantalla a propósito: el juego que te va a enseñar a auditar
 * avisos de privacidad empieza mostrándote el suyo. El consentimiento es
 * granular y real: si lo niegas, el juego funciona igual pero no escribe nada.
 */
export default function PantallaInicio() {
  const { despachar } = useJuego()
  const [aceptado, setAceptado] = useState(false)
  const [nombre, setNombre] = useState('')
  const [rol, setRol] = useState('')

  const decidir = (otorgado) =>
    despachar({ tipo: 'DECIDIR_CONSENTIMIENTO', otorgado, jugador: { nombre, rol } })

  return (
    <div className="min-h-screen overflow-y-auto bg-slate-950">
      <div className="mx-auto max-w-3xl px-6 py-12">
        {/* Marca */}
        <div className="animar-entrada mb-10 text-center">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-cyan-500/10 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.2em] text-cyan-300 ring-1 ring-cyan-500/20">
            Proyecto integrador · {PROYECTO.cuatrimestre}
          </div>
          <h1 className="text-5xl font-bold tracking-tight text-white sm:text-6xl">
            CUMPLE
            <span className="mt-1 block text-lg font-normal tracking-normal text-slate-400">
              Jefatura de TI
            </span>
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-slate-400">
            Acabas de quedar a cargo del área de Tecnologías de la Información de una empresa
            mexicana. Durante cuatro actos vas a decidir —con reloj, con presupuesto y con gente a tu
            cargo— qué es correcto, qué es legal, y qué hacer cuando no coinciden.
          </p>
        </div>

        {/* Aviso de privacidad */}
        <div className="animar-entrada overflow-hidden rounded-xl bg-slate-900/60 ring-1 ring-white/10">
          <header className="border-b border-white/10 bg-white/[0.03] px-6 py-4">
            <h2 className="text-base font-semibold text-white">Aviso de Privacidad</h2>
            <p className="mt-1 text-xs text-slate-400">
              Léelo. En el Acto II vas a tener que auditar uno igual que éste.
            </p>
          </header>

          <div className="space-y-5 px-6 py-6 text-sm leading-relaxed text-slate-300">
            <Seccion titulo="1. Responsable del tratamiento">
              <p>
                <span className="font-medium text-white">{PROYECTO.autor}</span>, estudiante de{' '}
                {PROYECTO.programa} en la {PROYECTO.institucion}, es el responsable del tratamiento de
                los datos que genera esta aplicación. Contacto: {PROYECTO.contacto}.
              </p>
            </Seccion>

            <Seccion titulo="2. Qué datos se tratan">
              <p className="mb-2">
                Esta aplicación <span className="font-medium text-white">no transmite nada fuera de
                tu navegador</span> y no solicita correo, edad ni ningún dato obligatorio. Lo único
                que se almacena es el avance de tu partida y, si decides escribirlo, el nombre con
                el que quieras que salga tu constancia:
              </p>
              <ul className="ml-4 space-y-1">
                {DATOS_TRATADOS.map((d) => (
                  <li key={d} className="flex gap-2">
                    <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-cyan-400" />
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
            </Seccion>

            <Seccion titulo="3. Finalidad y lugar de almacenamiento">
              <p>
                La única finalidad es permitirte retomar la partida donde la dejaste. Los datos se
                guardan exclusivamente en el{' '}
                <code className="rounded bg-slate-800 px-1.5 py-0.5 font-mono text-xs text-cyan-300">
                  localStorage
                </code>{' '}
                de este navegador, en tu propio dispositivo.{' '}
                <span className="font-medium text-white">
                  No existe servidor, base de datos remota, analítica ni cookie de terceros.
                </span>{' '}
                Nada sale de tu equipo.
              </p>
            </Seccion>

            <Seccion titulo="4. Transferencias">
              <p>
                Ninguna. No se comparten datos con terceros porque no hay datos que compartir ni
                destinatario a quien enviarlos.
              </p>
            </Seccion>

            <Seccion titulo="5. Ejercicio de tus derechos">
              <p>
                Puedes ejercer la cancelación de los datos en cualquier momento desde el menú
                principal, con la opción{' '}
                <span className="font-medium text-white">«Borrar mis datos»</span>, o negando el
                consentimiento aquí mismo. También puedes limpiar el almacenamiento del sitio desde
                la configuración de tu navegador.
              </p>
            </Seccion>

            <Seccion titulo="6. Negativa al consentimiento">
              <p>
                Si decides no otorgarlo, el juego funciona de forma idéntica: simplemente no se
                guardará nada y tu avance se perderá al cerrar la pestaña.{' '}
                <span className="font-medium text-white">
                  No se condiciona el acceso al servicio a la aceptación del tratamiento
                </span>
                , y eso también es parte de la lección.
              </p>
            </Seccion>

            <div className="rounded-lg bg-slate-950/60 px-4 py-3 text-xs text-slate-400 ring-1 ring-white/5">
              <span className="font-medium text-slate-300">Nota académica.</span> Este aviso se
              redactó siguiendo los elementos exigidos por la Ley Federal de Protección de Datos
              Personales en Posesión de los Particulares vigente (publicada en el DOF el 20 de marzo
              de 2025). Es, a la vez, un requisito del proyecto y el primer objeto de estudio del
              juego.
            </div>
          </div>

          {/* Identificación opcional de quien juega */}
          <div className="border-t border-white/10 px-6 py-5">
            <h3 className="mb-1 text-xs font-semibold uppercase tracking-wider text-cyan-400/80">
              ¿Quién va a jugar? <span className="font-normal text-slate-500">(opcional)</span>
            </h3>
            <p className="mb-3 text-xs text-slate-500">
              Sirve únicamente para que la Constancia de Auditoría final salga a tu nombre. No se
              envía a ningún lado y puedes dejarlo en blanco.
            </p>
            <div className="grid gap-3 sm:grid-cols-2">
              <label className="block">
                <span className="mb-1 block text-[11px] text-slate-400">
                  Nombre del jugador / evaluador
                </span>
                <input
                  type="text"
                  value={nombre}
                  onChange={(e) => setNombre(e.target.value)}
                  maxLength={70}
                  placeholder="Ej. Mtra. Iris Nayeli Corona Aceves"
                  className="w-full rounded-lg bg-slate-950/60 px-3 py-2 text-sm text-slate-100 ring-1 ring-white/10 transition-colors placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-cyan-500/50"
                />
              </label>
              <label className="block">
                <span className="mb-1 block text-[11px] text-slate-400">Rol o matrícula</span>
                <input
                  type="text"
                  value={rol}
                  onChange={(e) => setRol(e.target.value)}
                  maxLength={70}
                  placeholder="Ej. Evaluador — Docente de la asignatura"
                  className="w-full rounded-lg bg-slate-950/60 px-3 py-2 text-sm text-slate-100 ring-1 ring-white/10 transition-colors placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-cyan-500/50"
                />
              </label>
            </div>
          </div>

          {/* Consentimiento */}
          <footer className="border-t border-white/10 bg-white/[0.03] px-6 py-5">
            <label className="flex cursor-pointer items-start gap-3 text-sm text-slate-300">
              <input
                type="checkbox"
                checked={aceptado}
                onChange={(e) => setAceptado(e.target.checked)}
                className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer rounded border-slate-600 bg-slate-800 text-cyan-500 focus:ring-2 focus:ring-cyan-500/50 focus:ring-offset-0"
              />
              <span>
                He leído el Aviso de Privacidad y{' '}
                <span className="font-medium text-white">otorgo mi consentimiento</span> para que mi
                avance se guarde localmente en este navegador.
              </span>
            </label>

            <div className="mt-5 flex flex-col gap-3 sm:flex-row">
              <Boton
                variante="primario"
                tamano="lg"
                disabled={!aceptado}
                onClick={() => decidir(true)}
                className="flex-1"
              >
                Acepto y quiero guardar mi avance
              </Boton>
              <Boton variante="secundario" tamano="lg" onClick={() => decidir(false)} className="flex-1">
                Jugar sin guardar nada
              </Boton>
            </div>
          </footer>
        </div>

        {/* Licencias — acceso visible desde el arranque */}
        <div className="animar-entrada mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-slate-500">
          <span>
            Código:{' '}
            <span className="font-medium text-slate-400">{LICENCIAS.codigo.nombre}</span>
          </span>
          <span className="hidden sm:inline">·</span>
          <span>
            Contenido:{' '}
            <span className="font-medium text-slate-400">{LICENCIAS.contenido.nombre}</span>
          </span>
          <span className="hidden sm:inline">·</span>
          <span>{PROYECTO.asignatura}</span>
        </div>
      </div>
    </div>
  )
}

function Seccion({ titulo, children }) {
  return (
    <div>
      <h3 className="mb-1.5 text-xs font-semibold uppercase tracking-wider text-cyan-400/80">
        {titulo}
      </h3>
      <div className="text-slate-300">{children}</div>
    </div>
  )
}
