#!/usr/bin/env node
/**
 * LINTER DE CONTENIDO — `npm run lint:contenido [-- --estricto]`
 *
 * Convierte en aserciones automáticas las reglas de diseño del proyecto:
 *
 *  1. CONCISIÓN JUGABLE — ningún cuerpo de artefacto pasa de 55 palabras.
 *  2. ESTRUCTURA DEL DICTAMEN — toda acción trae consecuencia + fundamento +
 *     matiz + siembra, y todo artefacto tiene exactamente una acción correcta.
 *  3. INTEGRIDAD REFERENCIAL — cada ficha citada existe en el Expediente.
 *  4. RIGOR NORMATIVO — las cuatro trampas de vigencia jurídica detectadas en
 *     el análisis de la rúbrica fallan el build si reaparecen.
 *  5. COBERTURA — en modo --estricto exige 10/14/14/10 por unidad.
 *
 * Salida: código 0 si todo pasa, 1 si hay errores.
 */

import { ARTEFACTOS } from '../src/data/artefactos.js'
import { FICHAS } from '../src/data/fichas.js'
import { METAS_POR_UNIDAD, UNIDADES, MEDIDORES, VEREDICTOS } from '../src/data/config.js'

const ESTRICTO = process.argv.includes('--estricto')
const MAX_PALABRAS_CUERPO = 55

const c = {
  rojo: (s) => `\x1b[31m${s}\x1b[0m`,
  verde: (s) => `\x1b[32m${s}\x1b[0m`,
  ambar: (s) => `\x1b[33m${s}\x1b[0m`,
  azul: (s) => `\x1b[36m${s}\x1b[0m`,
  gris: (s) => `\x1b[90m${s}\x1b[0m`,
  negrita: (s) => `\x1b[1m${s}\x1b[0m`,
}

const errores = []
const avisos = []
const err = (ambito, msg) => errores.push({ ambito, msg })
const avi = (ambito, msg) => avisos.push({ ambito, msg })

const contarPalabras = (t) => t.trim().split(/\s+/).filter(Boolean).length

// ───────────────────────── 1. Fichas ─────────────────────────
const CAMPOS_FICHA = ['id', 'unidad', 'ordenamiento', 'articulo', 'titulo', 'resumen', 'naturaleza', 'vigencia']
const idsFicha = new Set()

for (const f of FICHAS) {
  const ambito = `ficha ${f.id ?? '(sin id)'}`
  for (const campo of CAMPOS_FICHA) {
    if (!f[campo] && f[campo] !== 0) err(ambito, `falta el campo obligatorio «${campo}»`)
  }
  if (idsFicha.has(f.id)) err(ambito, 'id duplicado')
  idsFicha.add(f.id)
  if (!UNIDADES[f.unidad]) err(ambito, `unidad inválida: ${f.unidad}`)
  if (f.resumen && contarPalabras(f.resumen) < 15)
    avi(ambito, 'el resumen es demasiado escueto para sostener un dictamen')
}

// ───────────────────────── 2. Artefactos ─────────────────────────
const CAMPOS_ARTEFACTO = ['id', 'acto', 'unidad', 'temas', 'tipo', 'remitente', 'asunto', 'cuerpo', 'costoTiempo', 'acciones', 'omision']
const CLAVES_MEDIDOR = Object.keys(MEDIDORES)
const idsArtefacto = new Set()

for (const a of ARTEFACTOS) {
  const ambito = `artefacto ${a.id ?? '(sin id)'}`

  for (const campo of CAMPOS_ARTEFACTO) {
    if (a[campo] === undefined || a[campo] === null) err(ambito, `falta el campo obligatorio «${campo}»`)
  }
  if (idsArtefacto.has(a.id)) err(ambito, 'id duplicado')
  idsArtefacto.add(a.id)
  if (!UNIDADES[a.unidad]) err(ambito, `unidad inválida: ${a.unidad}`)
  if (!a.remitente?.nombre || !a.remitente?.puesto) err(ambito, 'el remitente necesita nombre y puesto')
  if (!Array.isArray(a.temas) || a.temas.length === 0) err(ambito, 'debe declarar al menos un tema')

  // REGLA 1 — concisión jugable
  if (a.cuerpo) {
    const palabras = contarPalabras(a.cuerpo)
    if (palabras > MAX_PALABRAS_CUERPO)
      err(ambito, `cuerpo de ${palabras} palabras (máximo ${MAX_PALABRAS_CUERPO}); rompe la tensión del reloj`)
    else if (palabras > MAX_PALABRAS_CUERPO - 8)
      avi(ambito, `cuerpo de ${palabras} palabras, cerca del límite de ${MAX_PALABRAS_CUERPO}`)
  }

  // REGLA 2 — estructura del dictamen
  if (!Array.isArray(a.acciones) || a.acciones.length < 2) {
    err(ambito, 'necesita al menos 2 acciones para que exista decisión')
  } else {
    const correctas = a.acciones.filter((ac) => ac.dictamen?.veredicto === 'correcta')
    if (correctas.length === 0) err(ambito, 'ninguna acción marcada como «correcta»: el Compendio no podrá mostrar la respuesta')
    if (correctas.length > 1) err(ambito, `${correctas.length} acciones marcadas como «correcta»; debe haber exactamente una`)

    const idsAccion = new Set()
    for (const ac of a.acciones) {
      const amb = `${ambito} › ${ac.id ?? '(sin id)'}`
      if (!ac.id) err(amb, 'acción sin id')
      if (idsAccion.has(ac.id)) err(amb, 'id de acción duplicado')
      idsAccion.add(ac.id)
      if (!ac.verbo) err(amb, 'falta el verbo de interfaz')
      if (!ac.etiqueta) err(amb, 'falta la etiqueta de la acción')
      if (!Array.isArray(ac.siembra)) err(amb, 'siembra debe ser un arreglo (vacío si no siembra nada)')
      if (ac.mitiga !== undefined && !Array.isArray(ac.mitiga))
        err(amb, 'mitiga debe ser un arreglo de banderas a neutralizar')

      // efectos sobre los cuatro medidores
      if (!ac.efectos) err(amb, 'faltan los efectos sobre los medidores')
      else {
        for (const k of CLAVES_MEDIDOR)
          if (typeof ac.efectos[k] !== 'number') err(amb, `efectos.${k} debe ser numérico`)
        for (const k of Object.keys(ac.efectos))
          if (!CLAVES_MEDIDOR.includes(k)) err(amb, `efectos.${k} no es un medidor conocido`)
      }

      const d = ac.dictamen
      if (!d) {
        err(amb, 'acción sin dictamen')
        continue
      }
      if (!VEREDICTOS[d.veredicto]) err(amb, `veredicto inválido: «${d.veredicto}»`)
      if (!d.consecuencia) err(amb, '(a) falta la consecuencia narrativa')
      if (!d.matiz) err(amb, '(b) falta el matiz que explica el porqué')
      if (!Array.isArray(d.fundamento) || d.fundamento.length === 0)
        err(amb, '(b) el dictamen no cita ningún fundamento legal o ético')
      else
        for (const id of d.fundamento)
          if (!idsFicha.has(id)) err(amb, `cita la ficha inexistente «${id}»`)
    }
  }

  // REGLA 3 — integridad de las fichas consultables
  for (const id of a.fichasConsultables ?? [])
    if (!idsFicha.has(id)) err(ambito, `fichasConsultables apunta a la ficha inexistente «${id}»`)

  // Omisión: no atender también debe tener consecuencias
  if (a.omision) {
    if (!a.omision.consecuencia) err(ambito, 'la omisión no describe su consecuencia')
    if (!a.omision.efectos) err(ambito, 'la omisión no tiene efectos sobre los medidores')
    if (!Array.isArray(a.omision.siembra)) err(ambito, 'omision.siembra debe ser un arreglo')
  }
}

// ──────────── 2b. Integridad de las banderas (siembra / mitiga) ────────────
// Una bandera en `mitiga` que nadie siembra es una errata silenciosa: el
// motor la filtraría sin efecto y el jugador nunca notaría la diferencia.
const sembradas = new Set()
for (const a of ARTEFACTOS) {
  for (const ac of a.acciones ?? []) for (const s of ac.siembra ?? []) sembradas.add(s)
  for (const s of a.omision?.siembra ?? []) sembradas.add(s)
}
for (const a of ARTEFACTOS) {
  for (const ac of a.acciones ?? []) {
    for (const s of ac.mitiga ?? []) {
      if (!sembradas.has(s))
        err(`artefacto ${a.id} › ${ac.id}`, `mitiga la bandera «${s}», que ningún artefacto siembra`)
    }
  }
}

// ───────────────────── 3. Rigor normativo ─────────────────────
/**
 * Cada trampa se detecta con `detectar` y se perdona si el mismo texto
 * contiene un marcador de obsolescencia (`eximir`): citar al INAI para decir
 * que fue extinto es correcto; citarlo como autoridad vigente, no.
 */
const TRAMPAS = [
  {
    nombre: 'INAI presentado como autoridad vigente',
    detectar: /\bINAI\b/i,
    eximir: /extint|ya no|abrog|traslad|sustitu|dej[óo] de|desapareci/i,
    remedio: 'La autoridad vigente para particulares es la Secretaría Anticorrupción y Buen Gobierno.',
  },
  {
    nombre: 'LFPDPPP de 2010 citada como vigente',
    detectar: /(LFPDPPP|ley federal de protecci[óo]n de datos)[^.]{0,60}2010/i,
    eximir: /abrog|anterior|derogad|sustitu|ya no|hasta 2025/i,
    remedio: 'Rige la LFPDPPP publicada en el DOF el 20/03/2025.',
  },
  {
    nombre: 'Ley de la Propiedad Industrial citada como vigente',
    detectar: /\bley de la propiedad industrial\b/i,
    eximir: /abrog|1991|sustitu|anterior|derogad/i,
    remedio: 'Rige la Ley Federal de Protección a la Propiedad Industrial (LFPPI, 2020).',
  },
  {
    nombre: 'México descrito como Estado Parte del Convenio de Budapest',
    detectar: /budapest/i,
    requiereAdemas: /m[ée]xico[^.]{0,80}(firm[óo]|ratific|se adhiri[óo]|es parte|estado parte|es signatario)/i,
    eximir: /no\s+(es|ha|forma)|observador|invitad|sin concluir|no ha concluido/i,
    remedio: 'México participa como observador invitado; no es Estado Parte.',
  },
]

function textosDe(objeto, ruta = '') {
  const salida = []
  if (typeof objeto === 'string') salida.push({ ruta, texto: objeto })
  else if (Array.isArray(objeto)) objeto.forEach((v, i) => salida.push(...textosDe(v, `${ruta}[${i}]`)))
  else if (objeto && typeof objeto === 'object')
    for (const [k, v] of Object.entries(objeto)) salida.push(...textosDe(v, ruta ? `${ruta}.${k}` : k))
  return salida
}

const fuentes = [
  ...FICHAS.map((f) => ({ etiqueta: `ficha ${f.id}`, objeto: f })),
  ...ARTEFACTOS.map((a) => ({ etiqueta: `artefacto ${a.id}`, objeto: a })),
]

for (const { etiqueta, objeto } of fuentes) {
  const completo = textosDe(objeto).map((t) => t.texto).join(' ')
  for (const trampa of TRAMPAS) {
    if (!trampa.detectar.test(completo)) continue
    if (trampa.requiereAdemas && !trampa.requiereAdemas.test(completo)) continue
    if (trampa.eximir.test(completo)) continue
    err(etiqueta, `RIGOR — ${trampa.nombre}. ${trampa.remedio}`)
  }
}

// ───────────────────── 4. Cobertura por unidad ─────────────────────
const cobertura = Object.keys(UNIDADES).map((u) => {
  const unidad = Number(u)
  const escritos = ARTEFACTOS.filter((a) => a.unidad === unidad).length
  return { unidad, escritos, meta: METAS_POR_UNIDAD[unidad] }
})

for (const { unidad, escritos, meta } of cobertura) {
  if (escritos >= meta) continue
  const msg = `${UNIDADES[unidad].clave}: ${escritos}/${meta} casos redactados (faltan ${meta - escritos})`
  if (ESTRICTO) err('cobertura', msg)
  else avi('cobertura', msg)
}

// ───────────────────────── Reporte ─────────────────────────
const ESTADOS_VERIFICACION = ['verificada', 'contrastada', 'pendiente']
const contrastadas = FICHAS.filter((f) => f.verificacion === 'contrastada')
const pendientes = FICHAS.filter((f) => f.verificacion === 'pendiente')
const verificadas = FICHAS.filter((f) => f.verificacion === 'verificada')

for (const f of FICHAS) {
  if (f.verificacion && !ESTADOS_VERIFICACION.includes(f.verificacion))
    err(`ficha ${f.id}`, `verificacion inválida: «${f.verificacion}»`)
  if (f.verificacion === 'contrastada' && !f.fuente)
    err(`ficha ${f.id}`, 'marcada como «contrastada» sin declarar la fuente del cotejo')
}

console.log('')
console.log(c.negrita('  CUMPLE — Linter de contenido') + c.gris(ESTRICTO ? '  [modo estricto]' : '  [modo desarrollo]'))
console.log(c.gris('  ─────────────────────────────────────────────────────────'))
console.log(`  Artefactos: ${c.azul(ARTEFACTOS.length)}    Fichas: ${c.azul(FICHAS.length)}`)
console.log(
  '  Cobertura:  ' +
    cobertura
      .map(({ unidad, escritos, meta }) => {
        const t = `${UNIDADES[unidad].clave} ${escritos}/${meta}`
        return escritos >= meta ? c.verde(t) : c.ambar(t)
      })
      .join('  '),
)

const sinMarca = FICHAS.length - contrastadas.length - pendientes.length - verificadas.length
console.log(
  '  Vigencia:   ' +
    [
      c.verde(`${verificadas.length} verificadas en DOF`),
      c.azul(`${contrastadas.length} contrastadas`),
      pendientes.length ? c.ambar(`${pendientes.length} por contrastar`) : c.verde('0 por contrastar'),
      c.gris(`${sinMarca} sin dato duro`),
    ].join('  ·  '),
)

if (pendientes.length > 0) {
  console.log('')
  console.log(c.ambar(`  ⚑ ${pendientes.length} fichas con dato duro aún sin cotejar contra fuente:`))
  for (const f of pendientes) console.log(c.gris(`      · ${f.ordenamiento} — ${f.articulo}`))
  console.log(
    c.gris(
      '        (informativo: no bloquea el build. Al confirmarlas en el DOF,\n' +
        "         cambia verificacion: 'pendiente' → 'verificada')",
    ),
  )
}

if (avisos.length > 0) {
  console.log('')
  console.log(c.ambar(`  ${avisos.length} aviso(s):`))
  for (const a of avisos) console.log(`      ${c.ambar('•')} ${c.gris(a.ambito)} ${a.msg}`)
}

console.log('')
if (errores.length > 0) {
  console.log(c.rojo(`  ✕ ${errores.length} error(es):`))
  for (const e of errores) console.log(`      ${c.rojo('•')} ${c.gris(e.ambito)} ${e.msg}`)
  console.log('')
  process.exit(1)
}

console.log(c.verde('  ✓ Contenido válido.'))
console.log('')
