import { ACTOS, MEDIDORES } from '../data/config.js'
import { artefactosDeActo } from '../data/artefactos.js'

export const VERSION_ESTADO = 1

export const medidoresIniciales = () =>
  Object.fromEntries(Object.entries(MEDIDORES).map(([k, v]) => [k, v.inicial]))

export function partidaNueva({ acto = 1, modoDemo = false } = {}) {
  return {
    iniciada: true,
    modoDemo,
    acto,
    tiempoRestante: ACTOS[acto]?.tiempoJornada ?? 6,
    medidores: medidoresIniciales(),
    pendientes: artefactosDeActo(acto).map((a) => a.id),
    resueltos: {},
    siembras: [],
    fichasDesbloqueadas: [],
    historial: [],
    omisionesUltimaJornada: [],
    desenlace: null,
    // Puntuación y racha de aciertos consecutivos.
    puntos: 0,
    racha: 0,
    mejorRacha: 0,
  }
}

export const estadoInicial = {
  version: VERSION_ESTADO,
  /** null = aún no decide. { otorgado: bool, fecha: ISO } una vez decidido. */
  consentimiento: null,
  /**
   * Identidad de quien juega, para que la Constancia salga a su nombre.
   * Es distinta de la autoría del software, que es fija y vive en PROYECTO.
   * Ambos campos son opcionales: si quedan vacíos, la Constancia usa
   * «Evaluador Invitado».
   */
  jugador: { nombre: '', rol: '' },
  vista: 'inicio',
  partida: { iniciada: false },
  ui: {
    artefactoAbierto: null,
    fichaAbierta: null,
    dictamenActivo: null,
    modoDocente: false,
    silencio: false,
  },
}
