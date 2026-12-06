/**
 * EXPEDIENTE LEGAL — agregador del catálogo de fichas.
 *
 * El contenido vive en `src/data/fichas/unidadN.js`, una por unidad del
 * temario. Este archivo sólo las une y expone los auxiliares, de modo que
 * ningún componente ni el linter necesiten saber cómo está dividido.
 *
 * Cada ficha es una unidad de conocimiento desbloqueable. El motor del juego
 * NUNCA interpreta el contenido jurídico: sólo lo muestra. Toda corrección
 * legal se hace en los módulos, sin tocar una línea del motor.
 *
 * Campos obligatorios (validados por `npm run lint:contenido`):
 *   id, unidad, ordenamiento, articulo, titulo, resumen, naturaleza, vigencia
 *
 * `naturaleza` es deliberado: la rúbrica penaliza confundir figuras jurídicas.
 * Distinguimos ley vinculante / NOM / tratado no ratificado / código deontológico.
 *
 * `verificacion` traza el dato duro: 'verificada' (confirmada en DOF),
 * 'contrastada' (cotejada contra fuentes, exige `fuente`) o 'pendiente'.
 */

import { FICHAS_U1 } from './fichas/unidad1.js'
import { FICHAS_U2 } from './fichas/unidad2.js'
import { FICHAS_U3 } from './fichas/unidad3.js'
import { FICHAS_U4 } from './fichas/unidad4.js'

export const FICHAS = [...FICHAS_U1, ...FICHAS_U2, ...FICHAS_U3, ...FICHAS_U4]

export const FICHAS_POR_ID = Object.fromEntries(FICHAS.map((f) => [f.id, f]))

export const obtenerFicha = (id) => FICHAS_POR_ID[id] ?? null
