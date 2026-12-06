/**
 * Metadatos del proyecto — alimentan el Aviso de Privacidad, los créditos
 * y la pantalla de licenciamiento (Criterio 7 de la rúbrica).
 *
 * ⚠ COMPLETAR ANTES DE ENTREGAR: los campos marcados con «[ ]» son
 * marcadores de posición. El Aviso de Privacidad sin responsable
 * identificado es, justamente, el error que el juego enseña a detectar.
 */

export const PROYECTO = {
  nombre: 'CUMPLE — Jefatura de TI',
  version: '0.1.0',
  autor: 'Jetzemany Muñiz Granda',
  matricula: 'I20243rd046',
  contacto: '20243rd046@utez.edu.mx',
  institucion: 'Universidad Tecnológica Emiliano Zapata del Estado de Morelos (UTEZ)',
  programa: 'Ingeniería en Tecnologías de la Información e Innovación Digital',
  asignatura: 'Ética y Legislación en Tecnologías de la Información (E-ELTI-3)',
  cuatrimestre: '7.º cuatrimestre',
  docente: 'Mtra. Iris Nayeli Corona Aceves',
  ciclo: 'Septiembre — Diciembre 2026',
}

export const LICENCIAS = {
  codigo: {
    nombre: 'MIT',
    texto:
      'El código fuente de este proyecto se publica bajo licencia MIT: puede usarse, copiarse, modificarse y redistribuirse, incluso con fines comerciales, conservando el aviso de copyright y la nota de licencia.',
  },
  contenido: {
    nombre: 'CC BY-SA 4.0',
    texto:
      'El contenido educativo (casos, dictámenes y fichas legales) se publica bajo Creative Commons Atribución-CompartirIgual 4.0 Internacional: puede reutilizarse y adaptarse citando la autoría y manteniendo la misma licencia en las obras derivadas.',
  },
}

/**
 * Recursos de terceros. La lista está deliberadamente vacía de activos
 * descargados: no se utilizan imágenes, tipografías de pago, sonidos ni
 * iconografía de terceros. Todo lo visible se dibuja con CSS y caracteres
 * Unicode. Es la forma más limpia de cumplir el Criterio 7.
 */
export const RECURSOS_TERCEROS = [
  {
    recurso: 'React 19',
    autor: 'Meta Platforms, Inc. y colaboradores',
    licencia: 'MIT',
    uso: 'Biblioteca de interfaz de usuario.',
  },
  {
    recurso: 'Vite 8',
    autor: 'Evan You y colaboradores',
    licencia: 'MIT',
    uso: 'Empaquetador y servidor de desarrollo.',
  },
  {
    recurso: 'Tailwind CSS 4',
    autor: 'Tailwind Labs Inc.',
    licencia: 'MIT',
    uso: 'Sistema de estilos.',
  },
  {
    recurso: 'Código de Ética de Ingeniería de Software ACM/IEEE-CS (v5.2)',
    autor: 'ACM / IEEE Computer Society',
    licencia: 'Citado como referencia académica, con atribución',
    uso: 'Fundamento deontológico de las fichas de la Unidad I.',
  },
  {
    recurso: 'Textos normativos mexicanos (CPEUM, LFT, LFDA, LFPPI, LFPDPPP, CPF, NOM-035-STPS-2018)',
    autor: 'Estado Mexicano — publicados en el Diario Oficial de la Federación',
    licencia: 'Obra de dominio público (textos legales oficiales)',
    uso: 'Fundamento jurídico de las fichas del Expediente Legal. Los resúmenes son redacción propia.',
  },
]

/** Datos que el juego trata. Alimenta el Aviso de Privacidad. */
export const DATOS_TRATADOS = [
  'El nombre y el rol que escribas voluntariamente en esta pantalla, si decides hacerlo: se usan sólo para rotular tu Constancia de Auditoría final.',
  'Progreso de la partida: acto en curso, tiempo restante y decisiones tomadas.',
  'Valores de los cuatro medidores (Reputación, Riesgo Legal, Finanzas, Equipo).',
  'Puntuación acumulada y racha de aciertos.',
  'Identificadores de las fichas del Expediente Legal desbloqueadas.',
  'Tus preferencias de interfaz: sonido activado o silenciado y modo de evaluación docente.',
  'La preferencia de consentimiento que elijas en esta pantalla.',
]
