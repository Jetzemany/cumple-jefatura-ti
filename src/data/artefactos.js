/**
 * ARTEFACTOS — agregador de las situaciones jugables.
 *
 * El contenido vive en `src/data/actos/actoN.js`, uno por acto del juego.
 * Este archivo sólo los une y expone los auxiliares, así que ni los
 * componentes ni el linter necesitan saber cómo está dividido.
 *
 * Un artefacto NO es una pregunta: es algo que te llega a la bandeja (correo,
 * chat, ticket, pull request, contrato) y sobre lo que tienes que actuar con
 * verbos de interfaz. El jugador nunca ve «opción A/B/C/D».
 *
 * Campos obligatorios (validados por `npm run lint:contenido`):
 *   id, acto, unidad, temas[], tipo, remitente{nombre,puesto,rol,expresion},
 *   asunto, cuerpo (≤55 palabras), costoTiempo, acciones[] (≥2), omision
 *
 * Cada acción obliga a los tres elementos del Dictamen:
 *   (a) consecuencia → qué pasa en la empresa, en narrativa
 *   (b) fundamento[] + matiz → por qué, con ficha legal citada
 *   (c) siembra[] → banderas que detonan en actos posteriores
 *
 * Exactamente una acción por artefacto lleva veredicto 'correcta'.
 */

import { ARTEFACTOS_ACTO1 } from './actos/acto1.js'
import { ARTEFACTOS_ACTO2 } from './actos/acto2.js'
import { ARTEFACTOS_ACTO3 } from './actos/acto3.js'
import { ARTEFACTOS_ACTO4 } from './actos/acto4.js'

// Orden por id (U1-01 … U4-10): es el orden narrativo de la bandeja y el del
// Compendio, y no depende de en qué momento se redactó cada caso.
export const ARTEFACTOS = [
  ...ARTEFACTOS_ACTO1,
  ...ARTEFACTOS_ACTO2,
  ...ARTEFACTOS_ACTO3,
  ...ARTEFACTOS_ACTO4,
].sort((a, b) => a.id.localeCompare(b.id))

export const ARTEFACTOS_POR_ID = Object.fromEntries(ARTEFACTOS.map((a) => [a.id, a]))

export const artefactosDeActo = (acto) => ARTEFACTOS.filter((a) => a.acto === acto)

export const contarPorUnidad = () =>
  ARTEFACTOS.reduce((acc, a) => ({ ...acc, [a.unidad]: (acc[a.unidad] ?? 0) + 1 }), {})

export const buscarAccion = (artefactoId, accionId) =>
  ARTEFACTOS_POR_ID[artefactoId]?.acciones.find((ac) => ac.id === accionId) ?? null
