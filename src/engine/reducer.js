import { ACTOS, COSTO_CONSULTA_FICHA } from '../data/config.js'
import { ARTEFACTOS_POR_ID, buscarAccion } from '../data/artefactos.js'
import { partidaNueva, estadoInicial } from './estadoInicial.js'

const limitar = (n) => Math.max(0, Math.min(100, n))

function aplicarEfectos(medidores, efectos = {}) {
  const siguiente = { ...medidores }
  for (const [clave, delta] of Object.entries(efectos)) {
    if (clave in siguiente) siguiente[clave] = limitar(siguiente[clave] + delta)
  }
  return siguiente
}

/** Condiciones de derrota. Se evalúan tras cada cambio de medidores. */
function evaluarDesenlace(medidores) {
  if (medidores.riesgoLegal >= 100)
    return {
      clave: 'consignado',
      titulo: 'Procedimiento abierto',
      texto:
        'El riesgo legal acumulado se materializó. La empresa enfrenta un procedimiento y tu nombre aparece en el expediente como responsable del área. No todas las decisiones se pagan el mismo día, pero todas se pagan.',
    }
  if (medidores.finanzas <= 0)
    return {
      clave: 'quiebra',
      titulo: 'Operación insostenible',
      texto:
        'Las multas, los retrasos y la pérdida de clientes vaciaron el presupuesto del área. Cumplir cuesta; no cumplir cuesta más, pero lo cobra todo junto y al final.',
    }
  if (medidores.equipo <= 0)
    return {
      clave: 'exodo',
      titulo: 'El equipo se fue',
      texto:
        'La última renuncia llegó por correo, sin explicación larga. Un área de TI sin gente no es un área de TI: es un inventario de servidores.',
    }
  return null
}

function unir(lista, nuevos = []) {
  return Array.from(new Set([...lista, ...nuevos]))
}

/** Puntos base por veredicto. El multiplicador sólo premia aciertos seguidos. */
const PUNTOS_BASE = { correcta: 100, insuficiente: 40, incorrecta: 0, omision: 0 }
export const TOPE_MULTIPLICADOR = 5

/**
 * Puntuación y racha. Acertar encadena multiplicador; cualquier otra cosa
 * —incluida la omisión— lo rompe. Es data derivada: no altera el flujo del juego.
 */
function puntuar(partida, veredicto) {
  const acierto = veredicto === 'correcta'
  const racha = acierto ? partida.racha + 1 : 0
  const multiplicador = acierto ? Math.max(1, Math.min(racha, TOPE_MULTIPLICADOR)) : 1
  return {
    puntos: partida.puntos + (PUNTOS_BASE[veredicto] ?? 0) * multiplicador,
    racha,
    mejorRacha: Math.max(partida.mejorRacha ?? 0, racha),
  }
}

/** Cierra la jornada aplicando las consecuencias de todo lo no atendido. */
function cerrarJornada(partida) {
  const omisiones = []
  let medidores = partida.medidores
  let siembras = partida.siembras
  const resueltos = { ...partida.resueltos }

  for (const id of partida.pendientes) {
    const artefacto = ARTEFACTOS_POR_ID[id]
    if (!artefacto?.omision) continue
    medidores = aplicarEfectos(medidores, artefacto.omision.efectos)
    siembras = unir(siembras, artefacto.omision.siembra)
    resueltos[id] = { accionId: null, veredicto: 'omision' }
    omisiones.push({ artefactoId: id, asunto: artefacto.asunto, ...artefacto.omision })
  }

  return {
    ...partida,
    medidores,
    siembras,
    resueltos,
    pendientes: [],
    omisionesUltimaJornada: omisiones,
    // Dejar asuntos sin atender rompe la racha, igual que fallar.
    racha: omisiones.length > 0 ? 0 : partida.racha,
    desenlace: partida.desenlace ?? evaluarDesenlace(medidores),
  }
}

export function reducer(estado, accion) {
  switch (accion.tipo) {
    // ───────────────── Consentimiento (Criterio 7) ─────────────────
    case 'DECIDIR_CONSENTIMIENTO':
      return {
        ...estado,
        consentimiento: { otorgado: accion.otorgado, fecha: new Date().toISOString() },
        jugador: {
          nombre: (accion.jugador?.nombre ?? '').trim(),
          rol: (accion.jugador?.rol ?? '').trim(),
        },
        vista: 'menu',
      }

    case 'ACTUALIZAR_JUGADOR':
      return { ...estado, jugador: { ...estado.jugador, ...accion.jugador } }

    // ───────────────── Navegación ─────────────────
    case 'IR_A':
      return { ...estado, vista: accion.vista, ui: { ...estado.ui, fichaAbierta: null } }

    case 'TOGGLE_DOCENTE':
      return { ...estado, ui: { ...estado.ui, modoDocente: !estado.ui.modoDocente } }

    case 'TOGGLE_SILENCIO':
      return { ...estado, ui: { ...estado.ui, silencio: !estado.ui.silencio } }

    // ───────────────── Ciclo de partida ─────────────────
    case 'NUEVA_PARTIDA':
      return {
        ...estado,
        vista: 'escritorio',
        partida: partidaNueva({ acto: accion.acto ?? 1, modoDemo: accion.modoDemo ?? false }),
        ui: { ...estado.ui, artefactoAbierto: null, dictamenActivo: null, fichaAbierta: null },
      }

    case 'CONTINUAR_PARTIDA':
      return { ...estado, vista: 'escritorio' }

    case 'ABRIR_ARTEFACTO':
      return { ...estado, ui: { ...estado.ui, artefactoAbierto: accion.id, dictamenActivo: null } }

    case 'CERRAR_ARTEFACTO':
      return { ...estado, ui: { ...estado.ui, artefactoAbierto: null } }

    // ───────────────── Expediente Legal ─────────────────
    case 'CONSULTAR_FICHA': {
      const yaDesbloqueada = estado.partida.fichasDesbloqueadas?.includes(accion.id)
      // Consultar por primera vez cuesta tiempo de jornada; después es gratis.
      if (yaDesbloqueada || !estado.partida.iniciada) {
        return { ...estado, ui: { ...estado.ui, fichaAbierta: accion.id } }
      }
      return {
        ...estado,
        partida: {
          ...estado.partida,
          tiempoRestante: Math.max(0, estado.partida.tiempoRestante - COSTO_CONSULTA_FICHA),
          fichasDesbloqueadas: unir(estado.partida.fichasDesbloqueadas, [accion.id]),
        },
        ui: { ...estado.ui, fichaAbierta: accion.id },
      }
    }

    case 'CERRAR_FICHA':
      return { ...estado, ui: { ...estado.ui, fichaAbierta: null } }

    // ───────────────── Acción sobre un artefacto ─────────────────
    case 'EJECUTAR_ACCION': {
      const { artefactoId, accionId } = accion
      const elegida = buscarAccion(artefactoId, accionId)
      if (!elegida) return estado

      const medidores = aplicarEfectos(estado.partida.medidores, elegida.efectos)
      const artefacto = ARTEFACTOS_POR_ID[artefactoId]

      const partida = {
        ...estado.partida,
        medidores,
        tiempoRestante: Math.max(0, estado.partida.tiempoRestante - (artefacto?.costoTiempo ?? 1)),
        pendientes: estado.partida.pendientes.filter((id) => id !== artefactoId),
        resueltos: {
          ...estado.partida.resueltos,
          [artefactoId]: { accionId, veredicto: elegida.dictamen.veredicto },
        },
        // Una política puede neutralizar banderas previas (`mitiga`), pero sólo
        // las que previene hacia adelante: el daño ya consumado no se borra.
        siembras: unir(estado.partida.siembras, elegida.siembra).filter(
          (s) => !elegida.mitiga?.includes(s),
        ),
        // El Dictamen desbloquea sus propias fichas: así crece el Expediente.
        fichasDesbloqueadas: unir(estado.partida.fichasDesbloqueadas, elegida.dictamen.fundamento),
        historial: [
          ...estado.partida.historial,
          { artefactoId, accionId, veredicto: elegida.dictamen.veredicto, efectos: elegida.efectos },
        ],
        ...puntuar(estado.partida, elegida.dictamen.veredicto),
      }
      partida.desenlace = evaluarDesenlace(medidores)

      return {
        ...estado,
        partida,
        ui: {
          ...estado.ui,
          artefactoAbierto: null,
          fichaAbierta: null,
          dictamenActivo: {
            artefactoId,
            accion: elegida,
            // Sólo las banderas que existían y quedaron efectivamente neutralizadas.
            mitigadas: (elegida.mitiga ?? []).filter((s) => estado.partida.siembras.includes(s)),
          },
        },
      }
    }

    case 'CERRAR_DICTAMEN': {
      const { partida } = estado
      const sinTiempo = partida.tiempoRestante <= 0
      const sinPendientes = partida.pendientes.length === 0

      if (partida.desenlace) {
        return { ...estado, vista: 'finActo', ui: { ...estado.ui, dictamenActivo: null } }
      }
      if (sinTiempo || sinPendientes) {
        return {
          ...estado,
          vista: 'finJornada',
          partida: cerrarJornada(partida),
          ui: { ...estado.ui, dictamenActivo: null },
        }
      }
      return { ...estado, ui: { ...estado.ui, dictamenActivo: null } }
    }

    case 'TERMINAR_JORNADA':
      return { ...estado, vista: 'finJornada', partida: cerrarJornada(estado.partida) }

    case 'AVANZAR_ACTO': {
      const siguiente = estado.partida.acto + 1
      // Terminado el Acto IV se emite la Constancia de Auditoría Final.
      if (!ACTOS[siguiente]) return { ...estado, vista: 'constancia' }
      return {
        ...estado,
        vista: 'escritorio',
        partida: {
          ...partidaNueva({ acto: siguiente, modoDemo: estado.partida.modoDemo }),
          // La continuidad es el corazón del juego: medidores y siembras persisten.
          medidores: estado.partida.medidores,
          siembras: estado.partida.siembras,
          fichasDesbloqueadas: estado.partida.fichasDesbloqueadas,
          resueltos: estado.partida.resueltos,
          historial: estado.partida.historial,
        },
      }
    }

    case 'REINICIAR':
      return { ...estadoInicial, consentimiento: estado.consentimiento, vista: 'menu' }

    case 'CARGAR_ESTADO':
      return accion.estado

    default:
      return estado
  }
}
