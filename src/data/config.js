/**
 * Configuración global de la partida y metas de contenido.
 * Todo lo ajustable del balance vive aquí, no disperso en el motor.
 */

export const EMPRESA = {
  nombre: 'Sigma Soluciones Digitales',
  rfc: 'SSD210415H8A',
  puesto: 'Jefatura de Tecnologías de la Información',
  ciudad: 'Cuernavaca, Morelos',
}

/** Metas de contenido por unidad. El linter en modo --estricto falla si no se cumplen. */
export const METAS_POR_UNIDAD = { 1: 10, 2: 14, 3: 14, 4: 10 }

export const TOTAL_META = Object.values(METAS_POR_UNIDAD).reduce((a, b) => a + b, 0) // 48

export const UNIDADES = {
  1: { clave: 'U-I', nombre: 'Fundamentos de la ética en las TIC', puntos: 15, acento: 'cyan' },
  2: { clave: 'U-II', nombre: 'Datos personales y derecho de la propiedad', puntos: 20, acento: 'violet' },
  3: { clave: 'U-III', nombre: 'Delitos informáticos', puntos: 20, acento: 'rose' },
  4: { clave: 'U-IV', nombre: 'Aplicaciones de la ética y la legislación', puntos: 15, acento: 'amber' },
}

/**
 * `tiempoJornada` se calibra en ~70 % del costo total de atender el acto
 * completo: alcanza para cerrar casi todo, pero obliga a elegir entre atender
 * un caso más o consultar una ficha nueva del Expediente.
 */
export const ACTOS = {
  1: { titulo: 'La primera semana', unidad: 1, tiempoJornada: 9,
       intro: 'Primer día como responsable de TI. Nadie te explicó nada, pero la bandeja ya está llena.' },
  2: { titulo: 'El lanzamiento', unidad: 2, tiempoJornada: 13,
       intro: 'La app sale a producción. Con ella salen los datos personales de miles de usuarios.' },
  3: { titulo: 'El incidente', unidad: 3, tiempoJornada: 16,
       intro: 'A las 03:14 entró alguien que no debía. Ahora hay que decidir qué es delito y qué es descuido.' },
  4: { titulo: 'La escala', unidad: 4, tiempoJornada: 11,
       intro: 'Crecimos. Licencias, comercio electrónico y un modelo de IA que nadie auditó.' },
}

/** Medidores: rango 0–100. `invertido` = valor alto es malo. */
export const MEDIDORES = {
  reputacion: { etiqueta: 'Reputación', inicial: 60, invertido: false, icono: '◈' },
  riesgoLegal: { etiqueta: 'Riesgo Legal', inicial: 25, invertido: true, icono: '⚖' },
  finanzas: { etiqueta: 'Finanzas', inicial: 70, invertido: false, icono: '▦' },
  equipo: { etiqueta: 'Equipo', inicial: 65, invertido: false, icono: '◍' },
}

/** Consultar una ficha por primera vez cuesta tiempo; una vez desbloqueada es gratis. */
export const COSTO_CONSULTA_FICHA = 1

/** Escala de desempeño por competencias (DGTyP), tal como la fija la rúbrica. */
export const NIVELES_DGTYP = [
  {
    clave: 'estrategico',
    minimo: 90,
    etiqueta: 'Competente Estratégico',
    rango: '90 – 100 pts',
    color: 'emerald',
    descripcion:
      'Sintetiza con rigor ético y jurídico las cuatro unidades en decisiones sólidas, innovadoras y normativamente congruentes.',
  },
  {
    clave: 'autonomo',
    minimo: 80,
    etiqueta: 'Competente Autónomo',
    rango: '80 – 89 pts',
    color: 'cyan',
    descripcion:
      'Aplica adecuadamente los contenidos del temario, con áreas menores de mejora en la fundamentación.',
  },
  {
    clave: 'basico',
    minimo: 70,
    etiqueta: 'Competente Básico',
    rango: '70 – 79 pts',
    color: 'amber',
    descripcion:
      'Cumple los requisitos mínimos de criterio; requiere fortalecer el sustento legal de sus decisiones.',
  },
  {
    clave: 'no-acreditado',
    minimo: 0,
    etiqueta: 'No Acreditado',
    rango: 'menos de 70 pts',
    color: 'rose',
    descripcion:
      'Presenta omisiones graves de criterio ético-jurídico o decisiones que configuran infracciones.',
  },
]

export const nivelDGTYP = (puntaje) =>
  NIVELES_DGTYP.find((n) => puntaje >= n.minimo) ?? NIVELES_DGTYP[NIVELES_DGTYP.length - 1]

export const VEREDICTOS = {
  correcta: { etiqueta: 'Decisión correcta', color: 'emerald' },
  insuficiente: { etiqueta: 'Insuficiente', color: 'amber' },
  incorrecta: { etiqueta: 'Decisión incorrecta', color: 'rose' },
  omision: { etiqueta: 'No atendido', color: 'slate' },
}
