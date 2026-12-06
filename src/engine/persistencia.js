/**
 * Persistencia local — Congruencia con el Criterio 7.
 *
 * Reglas autoimpuestas que el propio juego enseña:
 *  1. NO se escribe absolutamente nada hasta que el jugador otorga consentimiento.
 *  2. Todo vive en localStorage del navegador. Cero red, cero servidor, cero terceros.
 *  3. El jugador puede ejercer cancelación (borrar todo) desde el propio juego.
 *
 * Si el consentimiento es negado, el juego funciona igual: simplemente no guarda.
 */

import { VERSION_ESTADO } from './estadoInicial.js'

export const LLAVE = 'cumple:estado:v1'

export function guardar(estado) {
  // Sin consentimiento expreso no se escribe en el dispositivo. Punto.
  if (!estado?.consentimiento?.otorgado) return false
  try {
    localStorage.setItem(LLAVE, JSON.stringify(estado))
    return true
  } catch {
    return false
  }
}

export function cargar() {
  try {
    const crudo = localStorage.getItem(LLAVE)
    if (!crudo) return null
    const estado = JSON.parse(crudo)
    // Descarta partidas de versiones incompatibles en lugar de romperse.
    if (estado?.version !== VERSION_ESTADO) return null
    return estado
  } catch {
    return null
  }
}

/** Derecho de cancelación, ejercitable desde la interfaz. */
export function borrarTodo() {
  try {
    localStorage.removeItem(LLAVE)
    return true
  } catch {
    return false
  }
}

export function hayPartidaGuardada() {
  try {
    return localStorage.getItem(LLAVE) !== null
  } catch {
    return false
  }
}
