/**
 * Fichas del Expediente Legal — Unidad IV · Aplicaciones de la ética y la legislación
 * Campos obligatorios: id, unidad, ordenamiento, articulo, titulo, resumen, naturaleza, vigencia
 */

export const FICHAS_U4 = [
  {
    id: 'licencias-copyleft',
    unidad: 4,
    ordenamiento: 'Licenciamiento de software — GPL / MIT / Creative Commons',
    articulo: 'Copyright, Copyleft y licencias permisivas',
    titulo: 'Copyleft no es ausencia de derechos de autor: es su uso estratégico',
    resumen:
      'El COPYLEFT (GPL) usa el derecho de autor para obligar a que toda obra derivada que se distribuya conserve la misma licencia y libere su código fuente. Las licencias PERMISIVAS (MIT, Apache) permiten cerrar el derivado conservando el aviso de atribución. Incorporar código GPL en un producto propietario que se distribuye es una infracción, no un detalle de forma. "Lo encontré en internet" no es una licencia.',
    naturaleza: 'Instrumentos contractuales privados — vinculantes entre las partes',
    vigencia: 'Vigentes. GPL-3.0 (2007); MIT; CC 4.0 (2013).',
  },

  // ─────────────── Licenciamiento y propiedad industrial ───────────────
  {
    id: 'licencias-permisivas',
    unidad: 4,
    ordenamiento: 'Licencias permisivas — MIT, BSD y Apache 2.0',
    articulo: 'Condiciones de atribución y de patentes',
    titulo: 'Permisivo no significa sin obligaciones',
    resumen:
      'MIT y BSD permiten usar, modificar y redistribuir, incluso dentro de un producto propietario, con una condición que casi siempre se incumple: conservar el aviso de copyright y el texto de la licencia en las copias o partes sustanciales. Apache 2.0 añade una concesión expresa de patentes y exige señalar los archivos modificados. Omitir el aviso de atribución es, por sí solo, un incumplimiento de la licencia.',
    naturaleza: 'Instrumentos contractuales privados — vinculantes entre las partes',
    vigencia: 'Vigentes. MIT; BSD; Apache 2.0 (2004).',
  },
  {
    id: 'copyleft-fuerte-debil',
    unidad: 4,
    ordenamiento: 'Licenciamiento copyleft — GPL, LGPL y AGPL',
    articulo: 'Alcance del efecto viral según la forma de distribución',
    titulo: 'Copyleft fuerte, débil y de red: tres alcances distintos',
    resumen:
      'La GPL es copyleft fuerte: la obra derivada que se distribuye debe liberarse bajo la misma licencia con su código fuente. La LGPL es débil y permite enlazar desde software propietario sin contagiarlo, siempre que la biblioteca permanezca sustituible. La AGPL extiende la obligación al uso en red, de modo que ofrecer el software como servicio también activa el deber de liberar. Elegir mal entre ellas define si el producto puede seguir siendo propietario.',
    naturaleza: 'Instrumentos contractuales privados — vinculantes entre las partes',
    vigencia: 'Vigentes. GPL-3.0 y AGPL-3.0 (2007); LGPL-3.0 (2007).',
  },
  {
    id: 'patentes-implementadas-computadora',
    unidad: 4,
    ordenamiento: 'Ley Federal de Protección a la Propiedad Industrial',
    articulo: 'Invenciones implementadas por computadora',
    titulo: 'La frontera entre el programa y la invención técnica',
    resumen:
      'El programa de computación como tal está excluido de patente, pero una invención que resuelve un problema técnico concreto y que se implementa mediante computadora puede llegar a ser patentable si cumple novedad, actividad inventiva y aplicación industrial. La diferencia no está en el código sino en el efecto técnico que produce: automatizar un proceso de negocio no lo es; controlar un proceso físico con un método nuevo sí puede serlo.',
    naturaleza: 'Ley federal — vinculante',
    vigencia: 'Vigente desde el 05/11/2020.',
    verificacion: 'pendiente',
  },

  // ─────────────── Comercio electrónico y consumidor ───────────────
  {
    id: 'lfpc-76bis-comercio',
    unidad: 4,
    ordenamiento: 'Ley Federal de Protección al Consumidor',
    articulo: 'Art. 76 Bis, fracciones I a VII',
    titulo: 'Derechos del consumidor en transacciones electrónicas',
    resumen:
      'En las operaciones por medios electrónicos el proveedor debe tratar la información del consumidor de forma confidencial, emplear medidas técnicas de seguridad, proporcionar su domicilio físico y medios de contacto antes de cerrar la transacción, informar con claridad términos, condiciones, costos y cargos adicionales, abstenerse de prácticas comerciales engañosas y respetar la decisión del consumidor sobre los productos que desea recibir y sobre no recibir avisos comerciales.',
    naturaleza: 'Ley federal — vinculante',
    vigencia:
      'Vigente. El artículo fue adicionado con las fracciones VIII y IX por decreto publicado en el DOF el 12/12/2025, en vigor desde el 13/12/2025.',
    verificacion: 'contrastada',
    fuente: 'Cotejado contra el histórico de reformas de la LFPC (Cámara de Diputados) y el decreto DOF 12/12/2025.',
  },
  {
    id: 'lfpc-32-publicidad',
    unidad: 4,
    ordenamiento: 'Ley Federal de Protección al Consumidor',
    articulo: 'Art. 32',
    titulo: 'La publicidad debe ser veraz y comprobable',
    resumen:
      'La información o publicidad sobre bienes, productos o servicios debe ser veraz, comprobable, clara y exenta de textos, imágenes o sonidos que induzcan a error o confusión por engañosos o abusivos. Se considera engañosa la que refiere características que no corresponden a la realidad. Fabricar reseñas favorables o inflar métricas de satisfacción encuadra directamente en este supuesto.',
    naturaleza: 'Ley federal — vinculante',
    vigencia: 'Vigente.',
  },
  {
    id: 'lfpc-dark-patterns',
    unidad: 4,
    ordenamiento: 'Ley Federal de Protección al Consumidor — PROFECO',
    articulo: 'Art. 76 Bis, fracciones VIII y IX (DOF 12/12/2025)',
    titulo: 'Cancelación inmediata de suscripciones: la reforma que mata al patrón oscuro',
    resumen:
      'La fracción VIII obliga al proveedor a informar de forma clara, destacada y accesible si el servicio implica cobros automáticos recurrentes, su periodicidad, monto y fecha de cobro, con consentimiento expreso e informado; si hay renovación automática debe avisarse con al menos cinco días hábiles de anticipación, permitiendo cancelar sin penalización. La fracción IX obliga a implementar mecanismos que permitan al consumidor cancelar el servicio, suscripción o membresía DE MANERA INMEDIATA. Esconder el botón de baja o exigir llamada telefónica dejó de ser una zona gris: ahora incumple un mandato expreso.',
    naturaleza: 'Ley federal — vinculante',
    vigencia: 'Vigente desde el 13/12/2025 (decreto publicado en el DOF el 12/12/2025).',
    verificacion: 'contrastada',
    fuente: 'Texto de las fracciones y transitorio cotejados contra el decreto DOF 12/12/2025 (Gaceta Parlamentaria y boletines AMCP/AMDA).',
  },
  {
    id: 'nmx-coe-001-scfi',
    unidad: 4,
    ordenamiento: 'NMX-COE-001-SCFI-2018',
    articulo: 'Disposiciones para el comercio electrónico',
    titulo: 'Una Norma Mexicana es voluntaria, una NOM no',
    resumen:
      'Establece las disposiciones que deben observar quienes ofrezcan, comercialicen o vendan bienes y servicios por medios electrónicos: información previa, confirmación del pedido, atención de reclamaciones y protección de datos del comprador. Distinción que suele confundirse: las NMX son de aplicación voluntaria salvo que una disposición las haga obligatorias o el proveedor declare cumplirlas, mientras que las NOM son obligatorias desde su publicación.',
    naturaleza: 'Norma Mexicana — de aplicación voluntaria (a diferencia de una NOM)',
    vigencia: 'Vigente.',
    verificacion: 'pendiente',
  },

  // ─────────────── Ética en investigación y redes ───────────────
  {
    id: 'etica-investigacion-linea',
    unidad: 4,
    ordenamiento: 'Ética de la investigación en entornos digitales',
    articulo: 'Unidad IV — Consentimiento informado y datos de terceros',
    titulo: 'Que el dato sea público no lo vuelve disponible',
    resumen:
      'La investigación en línea exige consentimiento informado cuando se recaban datos de personas identificables, minimización de lo recolectado, anonimización antes del análisis y evaluación del daño potencial para los participantes. El error recurrente es tratar la accesibilidad técnica como autorización: que un perfil sea visible no significa que su titular haya consentido ser objeto de estudio, perfilamiento o publicación.',
    naturaleza: 'Marco metodológico — no vinculante',
    vigencia: 'Permanente.',
  },
  {
    id: 'scraping-limites',
    unidad: 4,
    ordenamiento: 'Extracción automatizada de datos — límites jurídicos',
    articulo: 'Términos de servicio, derecho de autor y datos personales',
    titulo: 'Tres capas que todo scraping debe atravesar',
    resumen:
      'La extracción automatizada se enfrenta a tres límites que operan en paralelo: los términos de servicio del sitio, que son un contrato y cuya violación genera responsabilidad civil; el derecho de autor sobre el contenido y, en su caso, sobre la base de datos; y la protección de datos personales cuando lo extraído identifica a personas, lo que exige base de licitud y aviso. Superar uno no exime de los otros dos.',
    naturaleza: 'Marco metodológico con efectos contractuales y legales',
    vigencia: 'Permanente.',
  },
  {
    id: 'etica-redes-corporativas',
    unidad: 4,
    ordenamiento: 'Ética en el uso de redes sociales',
    articulo: 'Unidad IV — Cuentas corporativas y personales',
    titulo: 'Quien opera la cuenta no es quien responde por ella',
    resumen:
      'La cuenta corporativa habla en nombre de la persona moral: lo publicado desde ella compromete a la organización, aunque lo escriba un operador. Las reglas mínimas son no divulgar datos de clientes ni asuntos internos, separar la opinión personal de la institucional, no responder con descalificaciones y conservar registro de lo publicado y eliminado. Borrar una publicación no la retira de las capturas que ya existen.',
    naturaleza: 'Marco metodológico — no vinculante',
    vigencia: 'Permanente.',
  },

  // ─────────────── Inteligencia artificial y ética ───────────────
  {
    id: 'ia-sesgos-algoritmicos',
    unidad: 4,
    ordenamiento: 'Ética de la inteligencia artificial — sesgos algorítmicos',
    articulo: 'Unidad IV — Sesgo, discriminación y datos históricos',
    titulo: 'Un modelo entrenado con el pasado reproduce el pasado',
    resumen:
      'El sesgo algorítmico surge cuando los datos de entrenamiento reflejan desigualdades históricas y el modelo las aprende como patrón legítimo, amplificándolas a escala y con apariencia de objetividad técnica. Eliminar la variable protegida no basta, porque otras actúan como sustitutas: el código postal puede funcionar como variable indirecta del origen social. Mitigarlo exige auditar resultados por grupo, no sólo revisar las entradas.',
    naturaleza: 'Marco metodológico — no vinculante, con efectos jurídicos vía no discriminación',
    vigencia: 'Permanente.',
  },
  {
    id: 'ia-privacidad-prompts',
    unidad: 4,
    ordenamiento: 'Privacidad en el uso de servicios de IA generativa',
    articulo: 'Unidad IV — Fuga de datos por interacción con modelos',
    titulo: 'Pegar datos en un prompt puede ser una transferencia',
    resumen:
      'Introducir información confidencial o datos personales en un servicio de IA de terceros implica comunicarlos a ese proveedor, con la posibilidad de que se conserven o se usen para entrenamiento según sus términos. Jurídicamente puede configurar una transferencia o una remisión no prevista en el aviso de privacidad, y operativamente constituye una fuga que ningún control perimetral detecta porque sale por el navegador.',
    naturaleza: 'Marco metodológico con implicaciones en protección de datos',
    vigencia: 'Permanente.',
  },
  {
    id: 'ia-explicabilidad-xai',
    unidad: 4,
    ordenamiento: 'Inteligencia artificial explicable (XAI)',
    articulo: 'Unidad IV — Transparencia algorítmica y decisiones automatizadas',
    titulo: 'Si no puedes explicar la decisión, no puedes defenderla',
    resumen:
      'La explicabilidad busca que una decisión automatizada pueda ser comprendida y justificada ante la persona afectada, mediante documentación del modelo, trazabilidad de las variables determinantes y mecanismos de revisión humana. Su valor no es sólo ético: frente a una reclamación por discriminación o por negativa de un servicio, la organización que no puede explicar por qué el sistema decidió lo que decidió carece de defensa.',
    naturaleza: 'Marco metodológico — no vinculante en México; exigido por el Reglamento (UE) 2024/1689',
    vigencia: 'Permanente.',
  },
]
