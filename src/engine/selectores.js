/**
 * Selectores — toda la data derivada vive aquí, fuera de los componentes.
 */

import { ARTEFACTOS } from '../data/artefactos.js'
import { FICHAS } from '../data/fichas.js'
import { METAS_POR_UNIDAD, UNIDADES, MEDIDORES } from '../data/config.js'

/** Cobertura de contenido por unidad: cuántos artefactos existen vs. la meta. */
export function coberturaPorUnidad() {
  return Object.keys(UNIDADES).map((u) => {
    const unidad = Number(u)
    const escritos = ARTEFACTOS.filter((a) => a.unidad === unidad).length
    const meta = METAS_POR_UNIDAD[unidad]
    return {
      unidad,
      ...UNIDADES[unidad],
      escritos,
      meta,
      completa: escritos >= meta,
      porcentaje: Math.round((escritos / meta) * 100),
    }
  })
}

/** Casos de una unidad, con el estado de resolución de la partida en curso. */
export function casosDeUnidad(unidad, resueltos = {}) {
  return ARTEFACTOS.filter((a) => a.unidad === unidad).map((a) => ({
    ...a,
    resolucion: resueltos[a.id] ?? null,
    accionCorrecta: a.acciones.find((ac) => ac.dictamen.veredicto === 'correcta') ?? null,
  }))
}

export function fichasDeUnidad(unidad) {
  return FICHAS.filter((f) => f.unidad === unidad)
}

export function progresoExpediente(fichasDesbloqueadas = []) {
  return {
    desbloqueadas: fichasDesbloqueadas.length,
    total: FICHAS.length,
    porcentaje: FICHAS.length ? Math.round((fichasDesbloqueadas.length / FICHAS.length) * 100) : 0,
  }
}

/** Calificación de desempeño ético-jurídico de la partida. */
export function calificarPartida(partida) {
  const entradas = Object.values(partida?.resueltos ?? {})
  const total = entradas.length || 1
  const conteo = entradas.reduce((acc, r) => ({ ...acc, [r.veredicto]: (acc[r.veredicto] ?? 0) + 1 }), {})
  const puntos =
    (conteo.correcta ?? 0) * 100 + (conteo.insuficiente ?? 0) * 60 + (conteo.incorrecta ?? 0) * 20
  const promedio = Math.round(puntos / total)

  let nivel = 'Inicial'
  if (promedio >= 90) nivel = 'Estratégico'
  else if (promedio >= 80) nivel = 'Autónomo'
  else if (promedio >= 70) nivel = 'Básico'

  return { conteo, promedio, nivel, total: entradas.length }
}

/** Desempeño desglosado por unidad del temario, para la Constancia final. */
export function desglosePorUnidad(partida) {
  const resueltos = partida?.resueltos ?? {}
  return Object.keys(UNIDADES).map((u) => {
    const unidad = Number(u)
    const casos = ARTEFACTOS.filter((a) => a.unidad === unidad)
    const entradas = casos.map((a) => resueltos[a.id]).filter(Boolean)
    const conteo = entradas.reduce(
      (acc, r) => ({ ...acc, [r.veredicto]: (acc[r.veredicto] ?? 0) + 1 }),
      {},
    )
    const puntos =
      (conteo.correcta ?? 0) * 100 + (conteo.insuficiente ?? 0) * 60 + (conteo.incorrecta ?? 0) * 20
    return {
      unidad,
      ...UNIDADES[unidad],
      total: casos.length,
      atendidos: entradas.length,
      conteo,
      promedio: entradas.length ? Math.round(puntos / entradas.length) : 0,
    }
  })
}

/**
 * Separa las banderas acumuladas en fortalezas y hallazgos.
 * Reutiliza el tono declarado en el catálogo de noticias para no duplicar
 * la clasificación en dos lugares que podrían desincronizarse.
 */
export function clasificarSiembras(siembras = [], catalogo = {}) {
  const fortalezas = []
  const hallazgos = []
  for (const s of siembras) {
    const entrada = catalogo[s]
    const destino = entrada?.tono === 'bueno' ? fortalezas : hallazgos
    destino.push({ clave: s, texto: entrada?.texto ?? null, tono: entrada?.tono ?? 'alerta' })
  }
  return { fortalezas, hallazgos }
}

/** Color semántico de un medidor según su valor y si está invertido. */
export function saludMedidor(clave, valor) {
  const invertido = MEDIDORES[clave]?.invertido
  const efectivo = invertido ? 100 - valor : valor
  if (efectivo >= 60) return 'bien'
  if (efectivo >= 30) return 'alerta'
  return 'critico'
}
