import { useEffect, useMemo } from 'react'
import { useJuego } from '../engine/GameContext.jsx'
import { NIVELES_DGTYP, nivelDGTYP, MEDIDORES, VEREDICTOS } from '../data/config.js'
import { PROYECTO } from '../data/proyecto.js'
import { NOTICIAS_POR_SIEMBRA } from '../data/noticias.js'
import {
  calificarPartida,
  desglosePorUnidad,
  progresoExpediente,
  clasificarSiembras,
  saludMedidor,
} from '../engine/selectores.js'
import { sfx } from '../engine/sonido.js'
import Boton from './ui/Boton.jsx'

const ACENTO = {
  emerald: { texto: 'text-emerald-300', fondo: 'bg-emerald-500/10', borde: 'border-emerald-500/30' },
  cyan: { texto: 'text-cyan-300', fondo: 'bg-cyan-500/10', borde: 'border-cyan-500/30' },
  amber: { texto: 'text-amber-300', fondo: 'bg-amber-500/10', borde: 'border-amber-500/30' },
  rose: { texto: 'text-rose-300', fondo: 'bg-rose-500/10', borde: 'border-rose-500/30' },
}

/**
 * CONSTANCIA DE AUDITORÍA ÉTICO-JURÍDICA — cierre de la partida.
 *
 * Evalúa el desempeño con la escala DGTyP de la rúbrica, muestra el rastro
 * completo de siembras acumuladas en los cuatro actos y permite imprimir o
 * exportar el reporte. Es el equivalente diegético del acta final.
 */
export default function ConstanciaFinal() {
  const { estado, despachar } = useJuego()
  const { partida } = estado

  const calificacion = calificarPartida(partida)
  const nivel = nivelDGTYP(calificacion.promedio)
  const acento = ACENTO[nivel.color]
  const desglose = desglosePorUnidad(partida)
  const expediente = progresoExpediente(partida.fichasDesbloqueadas)
  const { fortalezas, hallazgos } = useMemo(
    () => clasificarSiembras(partida.siembras, NOTICIAS_POR_SIEMBRA),
    [partida.siembras],
  )

  const emitida = new Date()
  const folio = `SIG-${emitida.getFullYear()}-${String(calificacion.total).padStart(3, '0')}`

  // Quien juega firma la constancia; la autoría del software es otra cosa y va al pie.
  const sustentante = estado.jugador?.nombre?.trim() || 'Evaluador Invitado'
  const rolSustentante = estado.jugador?.rol?.trim() || 'Sin rol declarado'

  useEffect(() => {
    const t = setTimeout(() => (calificacion.promedio >= 70 ? sfx.victoria() : sfx.derrota()), 300)
    return () => clearTimeout(t)
  }, [calificacion.promedio])

  const exportar = () => {
    const reporte = {
      documento: 'Constancia de Auditoría Ético-Jurídica',
      folio,
      emitida: emitida.toISOString(),
      proyecto: { nombre: PROYECTO.nombre, version: PROYECTO.version },
      sustentante: { nombre: sustentante, rol: rolSustentante },
      contexto: {
        asignatura: PROYECTO.asignatura,
        programa: PROYECTO.programa,
        institucion: PROYECTO.institucion,
        docente: PROYECTO.docente,
      },
      desarrollador: {
        nombre: PROYECTO.autor,
        matricula: PROYECTO.matricula,
        contacto: PROYECTO.contacto,
      },
      resultado: {
        puntajeDesempeno: calificacion.promedio,
        nivelDGTYP: nivel.etiqueta,
        puntosDeJuego: partida.puntos ?? 0,
        mejorRacha: partida.mejorRacha ?? 0,
        casosAtendidos: calificacion.total,
        veredictos: calificacion.conteo,
      },
      porUnidad: desglose.map((u) => ({
        unidad: u.clave,
        nombre: u.nombre,
        atendidos: u.atendidos,
        total: u.total,
        promedio: u.promedio,
        veredictos: u.conteo,
      })),
      medidoresFinales: partida.medidores,
      expedienteLegal: `${expediente.desbloqueadas}/${expediente.total}`,
      fortalezas: fortalezas.map((f) => f.clave),
      hallazgos: hallazgos.map((h) => h.clave),
    }

    const blob = new Blob([JSON.stringify(reporte, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `constancia-${folio}.json`
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="min-h-screen overflow-y-auto bg-slate-950">
      <div className="mx-auto max-w-4xl px-6 py-12">
        {/* Encabezado */}
        <header className="animar-entrada mb-6 rounded-xl bg-slate-900/60 p-6 ring-1 ring-white/10">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-cyan-400/80">
                Documento de cierre
              </p>
              <h1 className="mt-1 text-2xl font-bold tracking-tight text-white">
                Constancia de Auditoría Ético-Jurídica
              </h1>
              <p className="mt-1 text-sm text-slate-400">
                Evaluación integral del desempeño en las cuatro unidades del temario
              </p>
            </div>
            <div className="text-right text-xs text-slate-500">
              <p className="font-mono text-slate-300">{folio}</p>
              <p>{emitida.toLocaleDateString('es-MX', { dateStyle: 'long' })}</p>
            </div>
          </div>

          <dl className="mt-5 grid gap-x-6 gap-y-2 border-t border-white/10 pt-4 text-sm sm:grid-cols-2">
            <Dato etiqueta="A nombre de" valor={sustentante} />
            <Dato etiqueta="Rol o matrícula" valor={rolSustentante} />
            <Dato etiqueta="Asignatura" valor={PROYECTO.asignatura} />
            <Dato etiqueta="Institución" valor={PROYECTO.institucion} />
          </dl>

          <p className="mt-4 border-t border-white/5 pt-3 text-[11px] text-slate-500">
            Software desarrollado por{' '}
            <span className="font-medium text-slate-400">{PROYECTO.autor}</span> ({PROYECTO.matricula})
            como proyecto integrador de la asignatura, bajo la asesoría de {PROYECTO.docente}. La
            autoría del software y la identidad de quien juega son datos distintos: esta constancia
            acredita el desempeño de la persona indicada arriba, no la del desarrollador.
          </p>
        </header>

        {/* Resultado */}
        <section
          className={`animar-entrada mb-6 overflow-hidden rounded-xl border ${acento.borde} ${acento.fondo}`}
        >
          <div className="flex flex-wrap items-center gap-6 p-6">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-400">
                Puntaje de desempeño
              </p>
              <p className={`text-6xl font-black tracking-tight ${acento.texto}`}>
                {calificacion.promedio}
                <span className="text-2xl font-normal text-slate-500">/100</span>
              </p>
            </div>
            <div className="min-w-[200px] flex-1">
              <p className={`text-xl font-bold ${acento.texto}`}>{nivel.etiqueta}</p>
              <p className="text-xs text-slate-400">{nivel.rango}</p>
              <p className="mt-2 text-[13px] leading-relaxed text-slate-300">{nivel.descripcion}</p>
            </div>
          </div>

          {/* Escala completa */}
          <div className="grid gap-px bg-white/10 sm:grid-cols-4">
            {NIVELES_DGTYP.map((n) => {
              const activo = n.clave === nivel.clave
              return (
                <div
                  key={n.clave}
                  className={`px-3 py-2.5 text-center ${
                    activo ? `${ACENTO[n.color].fondo} ${ACENTO[n.color].texto}` : 'bg-slate-950/60 text-slate-600'
                  }`}
                >
                  <p className="text-[11px] font-bold">{n.etiqueta}</p>
                  <p className="text-[10px] opacity-70">{n.rango}</p>
                </div>
              )
            })}
          </div>
        </section>

        {/* Desglose por unidad */}
        <section className="animar-entrada mb-6 rounded-xl bg-slate-900/60 ring-1 ring-white/10">
          <h2 className="border-b border-white/10 px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-400">
            Desempeño por unidad del temario
          </h2>
          <div className="divide-y divide-white/5">
            {desglose.map((u) => (
              <div key={u.unidad} className="hoja flex flex-wrap items-center gap-4 px-5 py-3">
                <span className="w-14 shrink-0 text-sm font-bold text-slate-200">{u.clave}</span>
                <span className="min-w-[180px] flex-1 text-xs text-slate-400">{u.nombre}</span>
                <span className="font-mono text-[11px] text-slate-500">
                  {u.atendidos}/{u.total} casos
                </span>
                <span className="flex gap-1.5 text-[10px]">
                  <Pastilla color="emerald" n={u.conteo.correcta ?? 0} titulo="Correctas" />
                  <Pastilla color="amber" n={u.conteo.insuficiente ?? 0} titulo="Insuficientes" />
                  <Pastilla color="rose" n={u.conteo.incorrecta ?? 0} titulo="Incorrectas" />
                  <Pastilla color="slate" n={u.conteo.omision ?? 0} titulo="No atendidas" />
                </span>
                <span
                  className={`w-12 text-right font-mono text-sm font-bold ${
                    ACENTO[nivelDGTYP(u.promedio).color].texto
                  }`}
                >
                  {u.promedio}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* Indicadores y expediente */}
        <section className="animar-entrada mb-6 grid gap-4 sm:grid-cols-2">
          <div className="hoja rounded-xl bg-slate-900/60 p-5 ring-1 ring-white/10">
            <h2 className="mb-3 text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-400">
              Estado final del área
            </h2>
            <dl className="space-y-1.5 text-xs">
              {Object.entries(MEDIDORES).map(([clave, cfg]) => (
                <div key={clave} className="flex items-baseline justify-between gap-2">
                  <dt className="text-slate-400">{cfg.etiqueta}</dt>
                  <dd
                    className={`font-mono font-semibold ${
                      { bien: 'text-emerald-300', alerta: 'text-amber-300', critico: 'text-rose-300' }[
                        saludMedidor(clave, partida.medidores[clave])
                      ]
                    }`}
                  >
                    {partida.medidores[clave]}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="hoja rounded-xl bg-slate-900/60 p-5 ring-1 ring-white/10">
            <h2 className="mb-3 text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-400">
              Resumen de la partida
            </h2>
            <dl className="space-y-1.5 text-xs">
              <Fila etiqueta="Expediente Legal" valor={`${expediente.desbloqueadas}/${expediente.total} fichas`} />
              <Fila etiqueta="Casos atendidos" valor={calificacion.total} />
              <Fila etiqueta="Puntos acumulados" valor={(partida.puntos ?? 0).toLocaleString('es-MX')} />
              <Fila etiqueta="Mejor racha" valor={`×${partida.mejorRacha ?? 0}`} />
              {Object.entries(VEREDICTOS).map(([clave, v]) => (
                <Fila key={clave} etiqueta={v.etiqueta} valor={calificacion.conteo[clave] ?? 0} />
              ))}
            </dl>
          </div>
        </section>

        {/* Rastro de siembras */}
        <section className="animar-entrada mb-6 grid gap-4 lg:grid-cols-2">
          <Rastro
            titulo="Fortalezas acreditadas"
            vacio="No se acreditó ninguna práctica preventiva a lo largo de la partida."
            items={fortalezas}
            color="emerald"
          />
          <Rastro
            titulo="Hallazgos y riesgos abiertos"
            vacio="No quedaron riesgos abiertos al cierre de la auditoría."
            items={hallazgos}
            color="rose"
          />
        </section>

        <p className="mb-6 rounded-lg border border-white/10 bg-slate-900/40 px-4 py-3 text-[11px] leading-relaxed text-slate-500">
          Las banderas listadas corresponden a consecuencias diferidas de decisiones tomadas durante
          los cuatro actos. Las políticas redactadas en el cierre del Acto I neutralizan los riesgos
          que previenen hacia adelante, pero no borran el daño ya consumado. Documento generado con
          fines académicos; no constituye asesoría legal.
        </p>

        <div className="no-imprimir flex flex-wrap gap-3">
          <Boton variante="primario" tamano="lg" onClick={() => window.print()}>
            🖨 Imprimir constancia
          </Boton>
          <Boton tamano="lg" onClick={exportar}>
            ⬇ Exportar reporte (JSON)
          </Boton>
          <Boton tamano="lg" onClick={() => despachar({ tipo: 'IR_A', vista: 'compendio' })}>
            Compendio
          </Boton>
          <Boton variante="fantasma" tamano="lg" onClick={() => despachar({ tipo: 'NUEVA_PARTIDA', acto: 1 })}>
            Jugar de nuevo
          </Boton>
          <Boton variante="fantasma" tamano="lg" onClick={() => despachar({ tipo: 'IR_A', vista: 'menu' })}>
            Menú principal
          </Boton>
        </div>
      </div>
    </div>
  )
}

function Rastro({ titulo, items, vacio, color }) {
  const acento = ACENTO[color]
  return (
    <div className={`hoja rounded-xl border ${acento.borde} ${acento.fondo} p-5`}>
      <h2 className={`mb-3 flex items-baseline justify-between text-[11px] font-semibold uppercase tracking-[0.12em] ${acento.texto}`}>
        <span>{titulo}</span>
        <span className="font-mono">{items.length}</span>
      </h2>
      {items.length === 0 ? (
        <p className="text-xs text-slate-500">{vacio}</p>
      ) : (
        <ul className="space-y-2">
          {items.map((i) => (
            <li key={i.clave} className="border-l-2 border-white/10 pl-3">
              <p className="font-mono text-[10px] text-slate-500">{i.clave}</p>
              {i.texto && <p className="text-[12px] leading-snug text-slate-300">{i.texto}</p>}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

function Pastilla({ color, n, titulo }) {
  const fondos = {
    emerald: 'bg-emerald-500/15 text-emerald-300',
    amber: 'bg-amber-500/15 text-amber-300',
    rose: 'bg-rose-500/15 text-rose-300',
    slate: 'bg-slate-700/40 text-slate-400',
  }
  return (
    <span className={`rounded px-1.5 py-0.5 font-mono font-semibold ${fondos[color]}`} title={titulo}>
      {n}
    </span>
  )
}

function Dato({ etiqueta, valor }) {
  return (
    <div>
      <dt className="text-[10px] uppercase tracking-wider text-slate-500">{etiqueta}</dt>
      <dd className="text-sm text-slate-200">{valor}</dd>
    </div>
  )
}

function Fila({ etiqueta, valor }) {
  return (
    <div className="flex items-baseline justify-between gap-2">
      <dt className="text-slate-400">{etiqueta}</dt>
      <dd className="font-mono text-slate-300">{valor}</dd>
    </div>
  )
}
