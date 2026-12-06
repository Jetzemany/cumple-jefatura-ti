/**
 * SÍNTESIS DE AUDIO — Web Audio API nativa.
 *
 * Cero archivos de sonido: cada efecto se genera con osciladores y ruido
 * sintetizado en el momento. Decisión deliberada de licenciamiento — no hay
 * samples de terceros que atribuir, así que el Criterio 7 queda intacto.
 *
 * El AudioContext se crea de forma perezosa en el primer efecto reproducido,
 * que siempre ocurre después de un clic: los navegadores bloquean el audio
 * sin gesto previo del usuario.
 */

let ctx = null
let silencio = false

function contexto() {
  if (typeof window === 'undefined') return null
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext
    if (!AC) return null
    ctx = new AC()
  }
  if (ctx.state === 'suspended') ctx.resume()
  return ctx
}

/** Un tono con envolvente ADSR simplificada. */
function tono({ frec = 440, frecFinal, duracion = 0.15, tipo = 'sine', vol = 0.2, retraso = 0 }) {
  const ac = contexto()
  if (!ac) return
  const t0 = ac.currentTime + retraso

  const osc = ac.createOscillator()
  const gan = ac.createGain()

  osc.type = tipo
  osc.frequency.setValueAtTime(frec, t0)
  if (frecFinal) osc.frequency.exponentialRampToValueAtTime(Math.max(1, frecFinal), t0 + duracion)

  gan.gain.setValueAtTime(0.0001, t0)
  gan.gain.exponentialRampToValueAtTime(vol, t0 + 0.012)
  gan.gain.exponentialRampToValueAtTime(0.0001, t0 + duracion)

  osc.connect(gan).connect(ac.destination)
  osc.start(t0)
  osc.stop(t0 + duracion + 0.02)
}

/** Ráfaga de ruido filtrado: el "golpe" físico del sello sobre el papel. */
function golpe({ duracion = 0.18, vol = 0.35, corte = 1400, retraso = 0 }) {
  const ac = contexto()
  if (!ac) return
  const t0 = ac.currentTime + retraso

  const muestras = Math.floor(ac.sampleRate * duracion)
  const buffer = ac.createBuffer(1, muestras, ac.sampleRate)
  const datos = buffer.getChannelData(0)
  for (let i = 0; i < muestras; i++) {
    // Ruido blanco con caída exponencial → impacto seco.
    datos[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / muestras, 2.6)
  }

  const fuente = ac.createBufferSource()
  fuente.buffer = buffer

  const filtro = ac.createBiquadFilter()
  filtro.type = 'lowpass'
  filtro.frequency.setValueAtTime(corte, t0)

  const gan = ac.createGain()
  gan.gain.setValueAtTime(vol, t0)

  fuente.connect(filtro).connect(gan).connect(ac.destination)
  fuente.start(t0)
}

const reproducir = (fn) => {
  if (silencio) return
  try {
    fn()
  } catch {
    /* el audio nunca debe romper el juego */
  }
}

export const sfx = {
  setSilencio(valor) {
    silencio = Boolean(valor)
  },

  estaSilenciado: () => silencio,

  /** Clic de interfaz: corto, seco, discreto. */
  clic: () =>
    reproducir(() => {
      tono({ frec: 620, frecFinal: 460, duracion: 0.05, tipo: 'triangle', vol: 0.07 })
    }),

  /** Llegada de un artefacto a la bandeja. */
  mensaje: () =>
    reproducir(() => {
      tono({ frec: 780, duracion: 0.1, tipo: 'sine', vol: 0.13 })
      tono({ frec: 1170, duracion: 0.13, tipo: 'sine', vol: 0.1, retraso: 0.09 })
    }),

  /** Abrir un artefacto o un panel. */
  abrir: () =>
    reproducir(() => {
      tono({ frec: 330, frecFinal: 560, duracion: 0.12, tipo: 'triangle', vol: 0.08 })
    }),

  /** Sello de decisión aprobada: golpe + acorde ascendente. */
  selloAprobado: () =>
    reproducir(() => {
      golpe({ duracion: 0.2, vol: 0.4, corte: 1100 })
      tono({ frec: 392, duracion: 0.22, tipo: 'sine', vol: 0.16, retraso: 0.05 })
      tono({ frec: 587, duracion: 0.28, tipo: 'sine', vol: 0.14, retraso: 0.11 })
    }),

  /** Sello de riesgo detectado: golpe grave + intervalo disonante. */
  selloRechazado: () =>
    reproducir(() => {
      golpe({ duracion: 0.26, vol: 0.45, corte: 700 })
      tono({ frec: 196, frecFinal: 110, duracion: 0.38, tipo: 'sawtooth', vol: 0.13, retraso: 0.04 })
      tono({ frec: 233, duracion: 0.3, tipo: 'square', vol: 0.05, retraso: 0.06 })
    }),

  /** Sello intermedio: mitigado pero insuficiente. */
  selloMitigado: () =>
    reproducir(() => {
      golpe({ duracion: 0.2, vol: 0.34, corte: 900 })
      tono({ frec: 349, duracion: 0.26, tipo: 'triangle', vol: 0.14, retraso: 0.05 })
    }),

  /** Alarma de riesgo legal: dos pulsos disonantes. */
  alarma: () =>
    reproducir(() => {
      for (let i = 0; i < 2; i++) {
        tono({ frec: 880, duracion: 0.11, tipo: 'square', vol: 0.09, retraso: i * 0.17 })
        tono({ frec: 932, duracion: 0.11, tipo: 'square', vol: 0.07, retraso: i * 0.17 })
      }
    }),

  /** Racha de aciertos: el tono sube con el multiplicador. */
  combo: (multiplicador = 2) =>
    reproducir(() => {
      const base = 523.25 * Math.pow(1.122, Math.min(multiplicador, 6))
      tono({ frec: base, duracion: 0.1, tipo: 'sine', vol: 0.12 })
      tono({ frec: base * 1.5, duracion: 0.14, tipo: 'sine', vol: 0.1, retraso: 0.07 })
    }),

  /** Cierre de acto o jornada superada. */
  victoria: () =>
    reproducir(() => {
      const notas = [523.25, 659.25, 783.99, 1046.5]
      notas.forEach((f, i) =>
        tono({ frec: f, duracion: 0.34, tipo: 'sine', vol: 0.14, retraso: i * 0.11 }),
      )
    }),

  /** Desenlace por derrota. */
  derrota: () =>
    reproducir(() => {
      const notas = [392, 329.63, 261.63, 196]
      notas.forEach((f, i) =>
        tono({ frec: f, duracion: 0.42, tipo: 'triangle', vol: 0.15, retraso: i * 0.15 }),
      )
    }),
}
