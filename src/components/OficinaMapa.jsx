import { memo, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { artefactosDeActo } from '../data/artefactos.js'
import {
  PLANO, PASILLO, ZONAS, ANCHO_PUERTA, ESTANTE, INICIO, DISTANCIA_INTERACCION,
  distribuirCasos, esCaminable, ruta as calcularRuta,
} from '../data/oficina.js'
import { FiguraAvatar, colorDeRol } from './Avatar.jsx'

/**
 * OFICINA — mapa jugable del piso de TI.
 *
 * Quien juega camina con WASD / flechas o tocando cualquier punto del plano.
 * Cada caso pendiente espera en su zona con una alerta «!»: al llegar junto a
 * la persona se abre el caso. El estante de RH y Legal abre el Expediente.
 *
 * Rendimiento: el plano es estático y está memoizado; el avatar se mueve por
 * `ref` dentro de un bucle de requestAnimationFrame, sin re-renderizar React
 * en cada cuadro.
 */

const VELOCIDAD = 300 // unidades del plano por segundo (cruzar la oficina ≈ 3 s)
const LLEGADA = 34 // distancia a la que se «llega» a una persona
const TECLAS = {
  w: [0, -1], arrowup: [0, -1],
  s: [0, 1], arrowdown: [0, 1],
  a: [-1, 0], arrowleft: [-1, 0],
  d: [1, 0], arrowright: [1, 0],
}

/** Cada capa del mapa se compone por separado en la GPU. */
const CAPA = { willChange: 'transform' }

const TINTA = '#1E3A5F'
const VERDE = '#15803D'
const ROJO = '#B91C1C'
const SELLO_MAPA = {
  correcta: { glifo: '✓', color: VERDE },
  insuficiente: { glifo: '≈', color: '#B45309' },
  incorrecta: { glifo: '✗', color: ROJO },
  omision: { glifo: '—', color: '#57534E' },
}

export default function OficinaMapa({
  acto,
  pendientes,
  resueltos,
  expediente,
  bloqueado,
  onAbrirCaso,
  onAbrirExpediente,
}) {
  const casos = useMemo(() => artefactosDeActo(acto), [acto])
  const puestos = useMemo(() => distribuirCasos(casos), [casos])

  const svgRef = useRef(null)
  const jugadorRef = useRef(null)
  const pos = useRef({ ...INICIO })
  const mirada = useRef(1)
  const teclas = useRef(new Set())
  const camino = useRef([])
  const objetivo = useRef(null) // { tipo: 'caso' | 'estante', id? }
  const yaAbierto = useRef(null) // evita reabrir el mismo caso sin alejarse

  const [caminando, setCaminando] = useState(false)
  const [cerca, setCerca] = useState(null) // { tipo, id? }
  const cercaRef = useRef(null)
  const [destino, setDestino] = useState(null)

  // Lo que el bucle necesita leer siempre actualizado.
  const vivo = useRef({})
  vivo.current = { pendientes, bloqueado, onAbrirCaso, onAbrirExpediente, puestos }

  const interactuar = useCallback((cosa) => {
    const v = vivo.current
    if (!cosa || v.bloqueado) return
    if (cosa.tipo === 'caso' && v.pendientes.includes(cosa.id)) {
      yaAbierto.current = cosa.id
      v.onAbrirCaso(cosa.id)
    } else if (cosa.tipo === 'estante') {
      v.onAbrirExpediente()
    }
  }, [])

  // ── Bucle de movimiento ─────────────────────────────────────────
  useEffect(() => {
    let raf
    let previo = performance.now()
    let estabaCaminando = false
    let cercaPrevio = null

    const pintar = () => {
      const { x, y } = pos.current
      jugadorRef.current?.setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)})`)
      jugadorRef.current?.firstElementChild?.setAttribute('transform', `scale(${mirada.current} 1)`)
    }

    const paso = (t) => {
      // El tope evita saltos tras cambiar de pestaña, pero es lo bastante alto
      // para que en equipos lentos (≈ 9 fps) se camine a la misma velocidad.
      // Con 0.12 s el paso máximo es 36 unidades: menor que cualquier muro
      // entre zonas caminables (≥ 48), así que no se pueden atravesar.
      const dt = Math.min(0.12, (t - previo) / 1000)
      previo = t
      const v = vivo.current
      let moviendo = false

      if (!v.bloqueado) {
        let vx = 0
        let vy = 0
        for (const k of teclas.current) {
          vx += TECLAS[k][0]
          vy += TECLAS[k][1]
        }
        if (vx || vy) {
          // El teclado manda: cancela cualquier ruta de clic.
          camino.current = []
          objetivo.current = null
          setDestino(null)
          const n = Math.hypot(vx, vy)
          const dx = (vx / n) * VELOCIDAD * dt
          const dy = (vy / n) * VELOCIDAD * dt
          const p = pos.current
          if (esCaminable({ x: p.x + dx, y: p.y })) p.x += dx
          if (esCaminable({ x: p.x, y: p.y + dy })) p.y += dy
          if (vx) mirada.current = vx > 0 ? 1 : -1
          moviendo = true
        } else if (camino.current.length) {
          const p = pos.current
          const meta = camino.current[0]
          const ultimo = camino.current.length === 1
          const dx = meta.x - p.x
          const dy = meta.y - p.y
          const d = Math.hypot(dx, dy)
          const avance = VELOCIDAD * dt
          const blanco = objetivo.current
          const llegaAPersona =
            ultimo && blanco?.tipo === 'caso' &&
            Math.hypot(v.puestos[blanco.id].x - p.x, v.puestos[blanco.id].y - p.y) <= LLEGADA

          if (d <= avance || llegaAPersona) {
            if (!llegaAPersona) Object.assign(p, meta)
            camino.current.shift()
          } else {
            p.x += (dx / d) * avance
            p.y += (dy / d) * avance
            if (Math.abs(dx) > 0.5) mirada.current = dx > 0 ? 1 : -1
            moviendo = true
          }
          if (!camino.current.length) {
            setDestino(null)
            objetivo.current = null
            if (blanco) interactuar(blanco)
          }
        }
      }

      // ── Proximidad ──
      const p = pos.current
      let masCerca = null
      let dMin = DISTANCIA_INTERACCION
      for (const id of v.pendientes) {
        const st = v.puestos[id]
        if (!st) continue
        const d = Math.hypot(st.x - p.x, st.y - p.y)
        if (d < dMin) [masCerca, dMin] = [{ tipo: 'caso', id }, d]
      }
      const dEstante = Math.hypot(ESTANTE.acceso.x - p.x, ESTANTE.acceso.y - p.y)
      if (dEstante < dMin) masCerca = { tipo: 'estante' }

      // Al caminar con teclado, llegar junto a alguien abre su caso.
      if (
        !v.bloqueado && !objetivo.current && masCerca?.tipo === 'caso' &&
        masCerca.id !== yaAbierto.current
      ) {
        interactuar(masCerca)
      }
      if (yaAbierto.current) {
        const st = v.puestos[yaAbierto.current]
        if (!st || Math.hypot(st.x - p.x, st.y - p.y) > DISTANCIA_INTERACCION + 24) {
          yaAbierto.current = null
        }
      }

      const claveCerca = masCerca ? `${masCerca.tipo}:${masCerca.id ?? ''}` : null
      if (claveCerca !== cercaPrevio) {
        cercaPrevio = claveCerca
        cercaRef.current = masCerca
        setCerca(masCerca)
      }
      if (moviendo !== estabaCaminando) {
        estabaCaminando = moviendo
        setCaminando(moviendo)
      }
      pintar()
      raf = requestAnimationFrame(paso)
    }

    pintar()
    raf = requestAnimationFrame(paso)
    return () => cancelAnimationFrame(raf)
  }, [interactuar])

  // ── Teclado ─────────────────────────────────────────────────────
  useEffect(() => {
    const ignorar = (e) =>
      e.altKey || e.ctrlKey || e.metaKey ||
      ['INPUT', 'TEXTAREA', 'SELECT'].includes(e.target?.tagName)

    const abajo = (e) => {
      if (ignorar(e)) return
      const k = e.key.toLowerCase()
      if (TECLAS[k]) {
        if (vivo.current.bloqueado) return
        e.preventDefault()
        teclas.current.add(k)
      } else if ((k === 'e' || k === 'enter') && !vivo.current.bloqueado) {
        // Enter sobre un botón enfocado debe seguir siendo ese botón.
        if (k === 'enter' && e.target?.tagName === 'BUTTON') return
        e.preventDefault()
        interactuar(cercaRef.current)
      }
    }
    const arriba = (e) => teclas.current.delete(e.key.toLowerCase())
    const soltarTodo = () => teclas.current.clear()

    window.addEventListener('keydown', abajo)
    window.addEventListener('keyup', arriba)
    window.addEventListener('blur', soltarTodo)
    return () => {
      window.removeEventListener('keydown', abajo)
      window.removeEventListener('keyup', arriba)
      window.removeEventListener('blur', soltarTodo)
    }
  }, [interactuar])

  // Al abrirse un panel encima, se sueltan las teclas para no «patinar».
  useEffect(() => {
    if (bloqueado) teclas.current.clear()
  }, [bloqueado])

  // ── Clic / toque ────────────────────────────────────────────────
  const aPlano = (e) => {
    const svg = svgRef.current
    const pt = svg.createSVGPoint()
    pt.x = e.clientX
    pt.y = e.clientY
    return pt.matrixTransform(svg.getScreenCTM().inverse())
  }

  const caminarA = (punto, blanco = null) => {
    if (vivo.current.bloqueado) return
    const desde = pos.current
    if (blanco?.tipo === 'caso') {
      const st = puestos[blanco.id]
      if (Math.hypot(st.x - desde.x, st.y - desde.y) <= LLEGADA + 6) {
        interactuar(blanco)
        return
      }
    }
    camino.current = calcularRuta(desde, punto)
    objetivo.current = blanco
    const final = camino.current[camino.current.length - 1]
    setDestino(blanco ? null : final)
  }

  const alTocarPlano = (e) => {
    if (e.button !== undefined && e.button !== 0) return
    caminarA(aPlano(e))
  }

  const alTocarCaso = (id) => (e) => {
    e.stopPropagation()
    const st = puestos[id]
    caminarA({ x: st.x, y: st.y + 30 }, { tipo: 'caso', id })
  }

  const alTocarEstante = (e) => {
    e.stopPropagation()
    caminarA(ESTANTE.acceso, { tipo: 'estante' })
  }

  const conTeclado = (accion) => (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      e.stopPropagation()
      accion({ stopPropagation() {} })
    }
  }

  const pendientesPorZona = useMemo(() => {
    const cuenta = {}
    for (const id of pendientes) {
      const z = puestos[id]?.zona
      if (z) cuenta[z] = (cuenta[z] ?? 0) + 1
    }
    return cuenta
  }, [pendientes, puestos])

  const casoCerca = cerca?.tipo === 'caso' ? casos.find((c) => c.id === cerca.id) : null

  const vista = {
    viewBox: `0 0 ${PLANO.ancho} ${PLANO.alto}`,
    preserveAspectRatio: 'xMidYMid meet',
  }

  // Tres capas con el mismo viewBox. Cualquier animación dentro de un SVG obliga
  // a repintarlo completo en cada cuadro; separando lo que se mueve (alertas,
  // LEDs y el avatar) en una capa ligera propia, el plano y las personas —lo
  // costoso de dibujar— se pintan una sola vez. En equipos modestos es la
  // diferencia entre ~7 y ~25 cuadros por segundo.
  return (
    <div
      className="relative h-full w-full select-none overflow-hidden bg-[#F6F1E6]"
      style={{ touchAction: 'none' }}
      onPointerDown={alTocarPlano}
    >
      <svg {...vista} className="absolute inset-0 h-full w-full" style={CAPA} aria-hidden="true">
        <Plano pendientesPorZona={pendientesPorZona} />
      </svg>

      <svg
        ref={svgRef}
        {...vista}
        className="absolute inset-0 h-full w-full"
        style={CAPA}
        role="application"
        aria-label="Mapa de la oficina. Camina con WASD o flechas, o toca un punto del plano."
      >
        <Estante
          expediente={expediente}
          cerca={cerca?.tipo === 'estante'}
          onPointerDown={alTocarEstante}
          onKeyDown={conTeclado(alTocarEstante)}
        />

        {casos.map((c) => {
          const st = puestos[c.id]
          if (!st) return null
          return (
            <Puesto
              key={c.id}
              caso={c}
              x={st.x}
              y={st.y}
              pendiente={pendientes.includes(c.id)}
              veredicto={resueltos[c.id]?.veredicto}
              cerca={cerca?.tipo === 'caso' && cerca.id === c.id}
              onPointerDown={alTocarCaso(c.id)}
              onKeyDown={conTeclado(alTocarCaso(c.id))}
            />
          )
        })}
      </svg>

      <svg {...vista} className="pointer-events-none absolute inset-0 h-full w-full" style={CAPA} aria-hidden="true">
        <Leds />

        {pendientes.map((id) => {
          const st = puestos[id]
          return st ? <Alerta key={id} x={st.x} y={st.y} /> : null
        })}

        {destino && (
          <g transform={`translate(${destino.x} ${destino.y})`}>
            <circle r="9" fill="none" stroke={TINTA} strokeWidth="2" strokeDasharray="3 3" className="anillo-destino" />
            <path d="M-4-4l8 8M4-4l-8 8" stroke={TINTA} strokeWidth="2" />
          </g>
        )}

        <g ref={jugadorRef} className={caminando ? 'jugador caminando' : 'jugador'} transform={`translate(${INICIO.x} ${INICIO.y})`}>
          <JefeTI />
        </g>
      </svg>

      {/* Indicación contextual */}
      {cerca && !bloqueado && (
        <div className="pointer-events-none absolute inset-x-0 bottom-3 flex justify-center px-3">
          <div className="animar-entrada flex max-w-xl items-center gap-2.5 rounded-lg border-2 border-[#1E3A5F] bg-[#FBF8F1] px-3 py-2 text-xs text-[#18212B] shadow-md">
            <kbd className="rounded border border-[#1E3A5F]/40 bg-[#1E3A5F] px-1.5 py-0.5 font-mono text-[10px] font-bold text-[#FBF8F1]">
              E
            </kbd>
            {casoCerca ? (
              <span className="truncate">
                Atender a <b>{casoCerca.remitente.nombre}</b> — {casoCerca.asunto}
              </span>
            ) : (
              <span>
                Abrir el <b>Expediente Legal</b> ({expediente.desbloqueadas}/{expediente.total} fichas)
              </span>
            )}
          </div>
        </div>
      )}
    </div>
  )
}

// ═══════════════════════════ Plano estático ═══════════════════════════

const Plano = memo(function Plano({ pendientesPorZona }) {
  return (
    <g>
      <defs>
        <pattern id="rejilla-plano" width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M20 0H0V20" fill="none" stroke="#1E3A5F" strokeOpacity="0.07" strokeWidth="1" />
        </pattern>
        <clipPath id="recorte-retrato">
          <circle cx="32" cy="32" r="32" />
        </clipPath>
      </defs>

      <rect width={PLANO.ancho} height={PLANO.alto} fill="#F6F1E6" />
      <rect width={PLANO.ancho} height={PLANO.alto} fill="url(#rejilla-plano)" />

      {/* Pasillo */}
      <rect x={PASILLO.x} y={PASILLO.y - 10} width={PASILLO.w} height={PASILLO.h + 20} fill="#F9F6EF" />
      <line
        x1={PASILLO.x + 20} x2={PASILLO.x + PASILLO.w - 20}
        y1={PASILLO.y + PASILLO.h / 2} y2={PASILLO.y + PASILLO.h / 2}
        stroke="#1E3A5F" strokeOpacity="0.18" strokeWidth="2" strokeDasharray="14 12"
      />
      <text
        x={PASILLO.x + 14} y={PASILLO.y + PASILLO.h / 2 + 4}
        className="font-mono" fontSize="10" letterSpacing="3" fill="#1E3A5F" fillOpacity="0.45"
      >
        PASILLO
      </text>

      {Object.entries(ZONAS).map(([clave, z]) => (
        <Zona key={clave} clave={clave} z={z} pendientes={pendientesPorZona[clave] ?? 0} />
      ))}

      {/* Muro perimetral */}
      <rect x="10" y="10" width={PLANO.ancho - 20} height={PLANO.alto - 20} fill="none" stroke={TINTA} strokeWidth="6" rx="4" />
      <text x={PASILLO.x + PASILLO.w - 14} y={PASILLO.y + PASILLO.h / 2 + 4} textAnchor="end" className="font-mono" fontSize="9" letterSpacing="1" fill={TINTA} fillOpacity="0.45">
        PLANO P-02 · SIGMA SOLUCIONES DIGITALES · PISO DE TI
      </text>
    </g>
  )
})

function Zona({ clave, z, pendientes }) {
  const yMuro = z.lado === 'arriba' ? z.y + z.h : z.y
  const xPuerta = z.puerta.x - ANCHO_PUERTA / 2
  return (
    <g>
      <rect x={z.x} y={z.y} width={z.w} height={z.h} fill={z.piso} stroke={TINTA} strokeWidth="4" />
      {/* Vano de la puerta y su abatimiento */}
      <rect x={xPuerta} y={yMuro - 4} width={ANCHO_PUERTA} height="8" fill={z.piso} />
      <path
        d={
          z.lado === 'arriba'
            ? `M${xPuerta} ${yMuro} A${ANCHO_PUERTA} ${ANCHO_PUERTA} 0 0 1 ${xPuerta + ANCHO_PUERTA} ${yMuro - ANCHO_PUERTA}`
            : `M${xPuerta} ${yMuro} A${ANCHO_PUERTA} ${ANCHO_PUERTA} 0 0 0 ${xPuerta + ANCHO_PUERTA} ${yMuro + ANCHO_PUERTA}`
        }
        fill="none" stroke={TINTA} strokeOpacity="0.25" strokeWidth="1.2" strokeDasharray="4 4"
      />

      <Mobiliario clave={clave} z={z} />

      {/* Rótulo de zona */}
      <g transform={`translate(${z.x + 10} ${z.lado === 'arriba' ? z.y + 10 : z.y + z.h - 30})`}>
        <rect width={z.nombre.length * 6.6 + 18 + (pendientes ? 28 : 0)} height="20" rx="3" fill="#FBF8F1" stroke={TINTA} strokeWidth="1.5" />
        <text x="9" y="14" className="font-mono" fontSize="10" fontWeight="700" letterSpacing="0.6" fill={TINTA}>
          {z.nombre.toUpperCase()}
        </text>
        {pendientes > 0 && (
          <g transform={`translate(${z.nombre.length * 6.6 + 16} 3)`}>
            <rect width="24" height="14" rx="7" fill={ROJO} />
            <text x="12" y="10.5" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#FFF">
              {pendientes}!
            </text>
          </g>
        )}
      </g>
    </g>
  )
}

function Planta({ x, y }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r="11" fill="#D6CDBA" stroke={TINTA} strokeWidth="1.2" />
      <g fill={VERDE} fillOpacity="0.8">
        <ellipse cx="-4" cy="-3" rx="6" ry="3.4" transform="rotate(-30)" />
        <ellipse cx="4" cy="-2" rx="6" ry="3.4" transform="rotate(35)" />
        <ellipse cx="0" cy="4" rx="3.4" ry="6" />
      </g>
    </g>
  )
}

function Mesa({ x, y, w = 62 }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect width={w} height="30" rx="2" fill="#E2D7C1" stroke={TINTA} strokeWidth="1.5" />
      <rect x={w / 2 - 13} y="4" width="26" height="12" rx="1.5" fill="#2B3A4F" />
      <rect x={w / 2 - 11} y="6" width="22" height="8" fill="#9EC1D9" fillOpacity="0.7" />
      <rect x={w / 2 - 9} y="20" width="18" height="5" rx="1" fill="#CFC3AA" />
    </g>
  )
}

function Mobiliario({ clave, z }) {
  switch (clave) {
    case 'servidores':
      return (
        <g>
          {[0, 1, 2, 3, 4].map((i) => (
            <g key={i} transform={`translate(${z.x + 48 + i * 46} ${z.y + 40})`}>
              <rect width="34" height="52" rx="2" fill="#2B3A4F" stroke={TINTA} strokeWidth="1.5" />
              {[0, 1, 2, 3, 4].map((j) => (
                <rect key={j} x="4" y={5 + j * 9} width="26" height="6" rx="1" fill="#3D506A" />
              ))}
            </g>
          ))}
          <rect x={z.x + z.w - 44} y={z.y + 150} width="26" height="60" rx="2" fill="#CBD5E1" stroke={TINTA} strokeWidth="1.5" />
          <text x={z.x + z.w - 31} y={z.y + 184} textAnchor="middle" fontSize="8" className="font-mono" fill={TINTA}>A/C</text>
        </g>
      )
    case 'desarrollo':
      return (
        <g>
          {[0, 1, 2, 3].map((i) => (
            <Mesa key={i} x={z.x + 30 + i * 80} y={z.y + 44} />
          ))}
          <rect x={z.x + 110} y={z.y + 160} width="130" height="40" rx="3" fill="#E2D7C1" stroke={TINTA} strokeWidth="1.5" />
          <Mesa x={z.x + 118} y={z.y + 165} w={52} />
          <Mesa x={z.x + 180} y={z.y + 165} w={52} />
          <Planta x={z.x + z.w - 24} y={z.y + z.h - 26} />
        </g>
      )
    case 'direccion':
      return (
        <g>
          <rect x={z.x + 98} y={z.y + 70} width="106" height="64" rx="28" fill="#D9C6A2" stroke={TINTA} strokeWidth="1.8" />
          {[0, 1, 2].map((i) => (
            <g key={i}>
              <circle cx={z.x + 118 + i * 33} cy={z.y + 60} r="7" fill="#B9A98B" stroke={TINTA} strokeWidth="1" />
              <circle cx={z.x + 118 + i * 33} cy={z.y + 144} r="7" fill="#B9A98B" stroke={TINTA} strokeWidth="1" />
            </g>
          ))}
          <rect x={z.x + 110} y={z.y + 16} width="82" height="6" rx="2" fill="#2B3A4F" />
          <Planta x={z.x + z.w - 26} y={z.y + 40} />
        </g>
      )
    case 'rhlegal':
      return (
        <g>
          {[0, 1, 2].map((i) => (
            <g key={i} transform={`translate(${z.x + 170 + i * 40} ${z.y + 14})`}>
              <rect width="32" height="26" rx="2" fill="#CFC3AA" stroke={TINTA} strokeWidth="1.5" />
              <line x1="4" x2="28" y1="13" y2="13" stroke={TINTA} strokeOpacity="0.5" />
              <rect x="12" y="5" width="8" height="3" rx="1" fill={TINTA} fillOpacity="0.6" />
              <rect x="12" y="17" width="8" height="3" rx="1" fill={TINTA} fillOpacity="0.6" />
            </g>
          ))}
          <Mesa x={z.x + 360} y={z.y + 20} w={78} />
          <Planta x={z.x + z.w - 24} y={z.y + z.h - 24} />
        </g>
      )
    case 'clientes':
      return (
        <g>
          <rect x={z.x + 190} y={z.y + 22} width="150" height="26" rx="3" fill="#D9C6A2" stroke={TINTA} strokeWidth="1.8" />
          <text x={z.x + 265} y={z.y + 39} textAnchor="middle" className="font-mono" fontSize="9" fontWeight="700" letterSpacing="2" fill={TINTA}>
            MÓDULO DE ATENCIÓN
          </text>
          {[0, 1, 2, 3, 4].map((i) => (
            <rect key={i} x={z.x + 170 + i * 30} y={z.y + 196} width="22" height="16" rx="3" fill="#B9A98B" stroke={TINTA} strokeWidth="1" />
          ))}
          <Planta x={z.x + 24} y={z.y + 26} />
        </g>
      )
    default:
      return null
  }
}

// ═══════════════════════════ Piezas interactivas ═══════════════════════════

function Estante({ expediente, cerca, onPointerDown, onKeyDown }) {
  const lomos = ['#1E3A5F', '#B91C1C', '#15803D', '#B45309', '#6D28D9', '#1E3A5F', '#0F766E', '#B91C1C', '#15803D', '#1E3A5F']
  return (
    <g
      data-estante=""
      role="button"
      tabIndex={0}
      aria-label={`Estante del Expediente Legal: ${expediente.desbloqueadas} de ${expediente.total} fichas`}
      onPointerDown={onPointerDown}
      onKeyDown={onKeyDown}
      className="cursor-pointer outline-none"
    >
      <title>Expediente Legal — {expediente.desbloqueadas}/{expediente.total} fichas</title>
      {cerca && (
        <rect x={ESTANTE.x - 6} y={ESTANTE.y - 6} width={ESTANTE.w + 12} height={ESTANTE.h + 12} rx="6" fill="none" stroke={VERDE} strokeWidth="2.5" />
      )}
      <rect x={ESTANTE.x} y={ESTANTE.y} width={ESTANTE.w} height={ESTANTE.h} rx="2" fill="#8A6A48" stroke={TINTA} strokeWidth="1.8" />
      {lomos.map((c, i) => (
        <rect key={i} x={ESTANTE.x + 5 + i * 9} y={ESTANTE.y + 4 + (i % 3)} width="7" height={ESTANTE.h - 8 - (i % 3)} rx="1" fill={c} />
      ))}
      <g transform={`translate(${ESTANTE.x} ${ESTANTE.y + ESTANTE.h + 6})`}>
        <rect width={ESTANTE.w + 14} height="17" rx="3" fill="#FBF8F1" stroke={TINTA} strokeWidth="1.2" />
        <text x="6" y="12" className="font-mono" fontSize="8.5" fontWeight="700" fill={TINTA}>
          ◆ EXPEDIENTE {expediente.desbloqueadas}/{expediente.total}
        </text>
      </g>
    </g>
  )
}

const Puesto = memo(function Puesto({ caso, x, y, pendiente, veredicto, cerca, onPointerDown, onKeyDown }) {
  const anillo = colorDeRol(caso.remitente.rol)
  const sello = veredicto ? SELLO_MAPA[veredicto] : null

  return (
    <g
      transform={`translate(${x} ${y})`}
      data-caso={caso.id}
      role="button"
      tabIndex={0}
      aria-label={`${pendiente ? 'Pendiente' : 'Atendido'}: ${caso.asunto} — ${caso.remitente.nombre}`}
      onPointerDown={onPointerDown}
      onKeyDown={onKeyDown}
      className="cursor-pointer outline-none"
    >
      <title>{`${caso.id} · ${caso.asunto}\n${caso.remitente.nombre} — ${caso.remitente.puesto}`}</title>
      <ellipse cy="21" rx="17" ry="5" fill="#1E3A5F" fillOpacity="0.16" />

      {cerca && <circle r="25" fill="none" stroke={VERDE} strokeWidth="3" />}

      <g opacity={pendiente ? 1 : 0.55}>
        <circle r="20" fill="#FBF8F1" stroke={pendiente ? anillo : '#8A8578'} strokeWidth="3" />
        <g transform="translate(-18 -18) scale(0.5625)" clipPath="url(#recorte-retrato)">
          <FiguraAvatar rol={caso.remitente.rol} expresion={pendiente ? caso.remitente.expresion : 'aliviado'} />
        </g>
      </g>

      <g transform="translate(0 29)">
        <rect x="-19" width="38" height="12" rx="2" fill="#FBF8F1" stroke={TINTA} strokeOpacity="0.4" />
        <text y="9" textAnchor="middle" className="font-mono" fontSize="8" fontWeight="700" fill={TINTA}>
          {caso.id}
        </text>
      </g>

      {sello && (
        <g transform="translate(13 -15) rotate(-14)" className="animar-pop">
          <rect x="-13" y="-10" width="26" height="20" rx="3" fill="#FBF8F1" stroke={sello.color} strokeWidth="2.4" />
          <text y="5.5" textAnchor="middle" fontSize="14" fontWeight="900" fill={sello.color}>{sello.glifo}</text>
        </g>
      )}
    </g>
  )
})

/** LEDs del Cuarto de Servidores: viven en la capa animada, sobre los racks. */
function Leds() {
  const z = ZONAS.servidores
  return (
    <g>
      {[0, 1, 2, 3, 4].flatMap((i) =>
        [0, 1, 2, 3, 4].map((j) => (
          <circle
            key={`${i}-${j}`}
            cx={z.x + 48 + i * 46 + 26}
            cy={z.y + 40 + 8 + j * 9}
            r="1.6"
            fill={(i + j) % 3 === 0 ? '#F59E0B' : '#4ADE80'}
            className="led-parpadeo"
            style={{ animationDelay: `${((i * 5 + j) % 7) * 0.23}s` }}
          />
        )),
      )}
    </g>
  )
}

/** Alerta «!» y anillo pulsante de un caso pendiente (capa animada). */
function Alerta({ x, y }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r="26" fill="none" stroke={ROJO} strokeWidth="2" className="anillo-alerta" />
      <g className="alerta-rebote">
        <g transform="translate(0 -38)">
          <path d="M-10 -12h20a3 3 0 0 1 3 3v15a3 3 0 0 1-3 3H4l-4 6-4-6h-6a3 3 0 0 1-3-3v-15a3 3 0 0 1 3-3z" fill={ROJO} stroke="#7F1D1D" strokeWidth="1.2" />
          <text y="4.5" textAnchor="middle" fontSize="15" fontWeight="900" fill="#FFF">!</text>
        </g>
      </g>
    </g>
  )
}

/** Quien juega: la persona a cargo de la Jefatura de TI, vista de frente. */
function JefeTI() {
  return (
    <g>
      <ellipse cy="17" rx="14" ry="4.5" fill="#1E3A5F" fillOpacity="0.22" />
      <g className="cuerpo">
        {/* Piernas */}
        <rect className="pierna-izq" x="-7" y="4" width="6" height="12" rx="2.5" fill="#1F2937" />
        <rect className="pierna-der" x="1" y="4" width="6" height="12" rx="2.5" fill="#1F2937" />
        {/* Saco, camisa y corbata */}
        <rect x="-12" y="-11" width="24" height="20" rx="8" fill="#1E3A5F" stroke="#0F1E33" strokeWidth="1.2" />
        <path d="M-4 -11l4 6 4-6z" fill="#F8F5EE" />
        <path d="M0 -6l2 3-2 9-2-9z" fill={ROJO} />
        {/* Gafete */}
        <rect x="4" y="-2" width="6" height="8" rx="1" fill="#FBF8F1" stroke="#0F1E33" strokeWidth="0.6" />
        <rect x="4" y="-2" width="6" height="2.4" fill={VERDE} />
        {/* Cabeza */}
        <circle cy="-21" r="10" fill="#D9A47A" stroke="#7A5232" strokeWidth="0.8" />
        <path d="M-10 -22c0-7 4.5-11 10-11s10 4 10 11c-2-4-6-6-10-6s-8 2-10 6z" fill="#2B2118" />
        <circle cx="3" cy="-21" r="1.4" fill="#1F2937" />
        <circle cx="7" cy="-21" r="1.4" fill="#1F2937" />
        <path d="M3 -16.5q2.5 1.6 5 0" stroke="#7A5232" strokeWidth="1.1" fill="none" strokeLinecap="round" />
      </g>
      {/* Marcador «tú» */}
      <path d="M-6 -44h12l-6 8z" fill={VERDE} stroke="#14532D" strokeWidth="1" />
    </g>
  )
}
