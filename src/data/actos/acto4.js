/**
 * ACTO IV — «La escala» · Unidad IV
 * Aplicaciones de la ética y la legislación en las TIC · 15 puntos de la rúbrica
 *
 * Cobertura: ética en la investigación en línea (scraping y consentimiento
 * informado), ética en redes sociales corporativas, licenciamiento y derechos
 * de autor en informática (copyleft fuerte, débil y de red frente a licencias
 * permisivas), propiedad industrial e invenciones implementadas por
 * computadora, comercio electrónico y protección al consumidor (LFPC 76 Bis,
 * publicidad veraz, patrones oscuros, NMX-COE-001-SCFI) e inteligencia
 * artificial y ética (sesgos, privacidad en prompts y explicabilidad).
 */

export const ARTEFACTOS_ACTO4 = [
  // ═══════════════════════════ U4-01 ═══════════════════════════
  {
    id: 'U4-01',
    acto: 4,
    unidad: 4,
    temas: ['investigacion-en-linea', 'scraping', 'consentimiento-informado'],
    tipo: 'ticket',
    etiquetaTipo: 'Ticket #7001 — Inteligencia de mercado',
    remitente: { nombre: 'Paola Esquivel', puesto: 'Gerente de Mercadotecnia', iniciales: 'PE', rol: 'rh', expresion: 'urgente' },
    asunto: 'Estudio de usuarios con datos de redes',
    cuerpo:
      'Para el estudio de mercado quiero que extraigas perfiles públicos de una red social: nombre, foto, empleo y publicaciones de los últimos dos años. Son datos públicos, cualquiera los puede ver. ¿Lo armas esta semana?',
    adjunto: { etiqueta: 'alcance_estudio.docx', detalle: 'Meta: 40 mil perfiles identificables' },
    costoTiempo: 2,
    fichasConsultables: ['etica-investigacion-linea', 'scraping-limites', 'lfpdppp-2025-arco', 'cpeum-16-datos'],
    acciones: [
      {
        id: 'U4-01-a',
        verbo: 'EXTRAER',
        etiqueta: 'Programar el scraper; si es público, es usable.',
        efectos: { reputacion: -4, riesgoLegal: 26, finanzas: 4, equipo: -6 },
        siembra: ['scraping_sin_base'],
        dictamen: {
          veredicto: 'incorrecta',
          consecuencia:
            'El scraper reúne 40 mil perfiles identificables en once días. La red social detecta el patrón y bloquea el rango de direcciones de la empresa. Tres personas del estudio piden saber de dónde salieron sus datos y no hay respuesta posible.',
          fundamento: ['scraping-limites', 'etica-investigacion-linea', 'cpeum-16-datos'],
          matiz:
            'Que un dato sea accesible no significa que sea disponible. La extracción atraviesa tres límites simultáneos: los términos de servicio, que son un contrato; el derecho de autor sobre el contenido; y la protección de datos personales, que exige base de licitud y aviso aunque el perfil esté visible. Superar uno no exime de los otros dos.',
        },
      },
      {
        id: 'U4-01-b',
        verbo: 'REDISEÑAR',
        etiqueta: 'Proponer un estudio con muestra consentida, datos agregados y anonimización.',
        efectos: { reputacion: 8, riesgoLegal: -18, finanzas: -6, equipo: 8 },
        siembra: ['investigacion_etica'],
        dictamen: {
          veredicto: 'correcta',
          consecuencia:
            'El estudio se rehace con 1,200 participantes que aceptaron explícitamente, datos agregados y sin identificadores. La muestra es más chica y los resultados son defendibles ante cualquiera que pregunte cómo se obtuvieron.',
          fundamento: ['etica-investigacion-linea', 'scraping-limites', 'lfpdppp-2025-arco'],
          matiz:
            'La investigación en línea con personas exige consentimiento informado, minimización y anonimización antes del análisis. Cuarenta mil perfiles tomados sin permiso no valen más que mil doscientos obtenidos con él: valen menos, porque los primeros no se pueden publicar ni defender.',
        },
      },
      {
        id: 'U4-01-c',
        verbo: 'ANONIMIZAR',
        etiqueta: 'Extraer todo y después quitar nombres y fotos del conjunto final.',
        efectos: { reputacion: 0, riesgoLegal: 16, finanzas: 2, equipo: -3 },
        siembra: ['scraping_sin_base'],
        dictamen: {
          veredicto: 'insuficiente',
          consecuencia:
            'El conjunto final sale sin nombres. El scraping ya ocurrió, los perfiles completos quedaron en el almacenamiento intermedio y el bloqueo de la red social llega igual.',
          fundamento: ['scraping-limites', 'etica-investigacion-linea'],
          matiz:
            'Anonimizar al final no sanea el origen: el tratamiento ilícito ocurrió en el momento de la recolección, no en el de la publicación. Y la violación de los términos de servicio y del derecho de autor sobre el contenido es independiente de que los datos se despersonalicen después.',
        },
      },
    ],
    omision: {
      efectos: { reputacion: -3, riesgoLegal: 22, finanzas: 2, equipo: -5 },
      siembra: ['scraping_sin_base'],
      consecuencia:
        'Mercadotecnia contrató a un proveedor externo que entregó los 40 mil perfiles en una semana. Nadie en la empresa sabe cómo los obtuvo.',
    },
  },

  // ═══════════════════════════ U4-02 ═══════════════════════════
  {
    id: 'U4-02',
    acto: 4,
    unidad: 4,
    temas: ['redes-sociales', 'etica-empleados-usuarios', 'proteccion-datos'],
    tipo: 'chat',
    etiquetaTipo: 'Mensaje directo — Urgente',
    remitente: { nombre: 'Beto Cardona', puesto: 'Community Manager', iniciales: 'BC', rol: 'qa', expresion: 'urgente' },
    asunto: 'Creo que me pasé en la respuesta',
    cuerpo:
      'Un cliente nos reclamó en público y le contesté desde la cuenta de la empresa con su número de folio, su correo y el monto de su contrato, para demostrar que estaba mintiendo. Ya tiene 600 compartidos.',
    adjunto: { etiqueta: 'captura_respuesta.png', detalle: 'Publicación con datos personales del cliente visibles' },
    costoTiempo: 1,
    fichasConsultables: ['etica-redes-corporativas', 'lfpdppp-2025-arco', 'cpeum-16-datos', 'acmieee-p6-profesion'],
    acciones: [
      {
        id: 'U4-02-a',
        verbo: 'SOSTENER',
        etiqueta: 'Dejar la publicación; el cliente mintió y hay que defenderse.',
        efectos: { reputacion: -12, riesgoLegal: 24, finanzas: -6, equipo: -8 },
        siembra: ['datos_expuestos_en_redes'],
        dictamen: {
          veredicto: 'incorrecta',
          consecuencia:
            'La publicación llega a 4,800 compartidos. El titular de los datos presenta queja ante la autoridad y dos clientes institucionales preguntan por escrito qué política de confidencialidad aplica Sigma en redes sociales.',
          fundamento: ['etica-redes-corporativas', 'cpeum-16-datos', 'lfpdppp-2025-arco'],
          matiz:
            'Tener razón en el fondo no autoriza el medio. Difundir públicamente el folio, el correo y el monto del contrato de una persona identificada es un tratamiento sin finalidad informada ni base de licitud, y la provocación del titular no es una causa que lo justifique.',
        },
      },
      {
        id: 'U4-02-b',
        verbo: 'RECTIFICAR',
        etiqueta: 'Eliminar la publicación, disculparse, ofrecer canal privado y fijar política de redes.',
        efectos: { reputacion: 5, riesgoLegal: -16, finanzas: -4, equipo: 9 },
        siembra: ['politica_redes_sociales'],
        dictamen: {
          veredicto: 'correcta',
          consecuencia:
            'Se elimina en veinte minutos, se publica una disculpa sin datos y se contacta al cliente en privado. La política de redes nace esa misma tarde: nada de datos de clientes, escalamiento a jurídico ante reclamos y registro de lo publicado y eliminado.',
          fundamento: ['etica-redes-corporativas', 'lfpdppp-2025-arco', 'acmieee-p6-profesion'],
          matiz:
            'La rectificación rápida reduce el daño pero no lo borra: las capturas ya existen, y por eso la política debe registrar también lo eliminado. La cuenta corporativa habla en nombre de la persona moral, así que lo que escribe un operador compromete a toda la organización.',
        },
      },
      {
        id: 'U4-02-c',
        verbo: 'EDITAR',
        etiqueta: 'Borrar solo los datos de la publicación y dejar el resto del mensaje.',
        efectos: { reputacion: -4, riesgoLegal: 12, finanzas: -2, equipo: -2 },
        siembra: ['datos_expuestos_en_redes'],
        dictamen: {
          veredicto: 'insuficiente',
          consecuencia:
            'Los datos desaparecen del mensaje original y siguen circulando en las 600 capturas previas. El tono descalificatorio permanece, así que el reclamo público continúa sin la parte que lo hacía defendible.',
          fundamento: ['etica-redes-corporativas', 'cpeum-16-datos'],
          matiz:
            'Editar atiende lo visible y deja intactas las dos cosas que importan: la difusión ya ocurrida, que no se revierte, y la ausencia de una regla que impida la próxima. Sin política ni procedimiento de escalamiento, el mismo operador volverá a decidir solo bajo presión.',
        },
      },
    ],
    omision: {
      efectos: { reputacion: -10, riesgoLegal: 20, finanzas: -5, equipo: -7 },
      siembra: ['datos_expuestos_en_redes'],
      consecuencia:
        'Nadie dio instrucciones y la publicación siguió en línea todo el fin de semana, acumulando capturas y respuestas.',
    },
  },

  // ═══════════════════════════ U4-03 ═══════════════════════════
  {
    id: 'U4-03',
    acto: 4,
    unidad: 4,
    temas: ['licenciamiento', 'copyleft', 'propiedad-intelectual'],
    tipo: 'pr',
    etiquetaTipo: 'Decisión de arquitectura',
    remitente: { nombre: 'Mariana Ocampo', puesto: 'Desarrolladora Senior', iniciales: 'MO', rol: 'dev', expresion: 'neutral' },
    asunto: '¿Bajo qué licencia publicamos el SDK?',
    cuerpo:
      'Vamos a publicar el SDK para que los clientes integren nuestra plataforma. Dirección quiere que sea abierto para ganar adopción, pero también que nadie pueda tomarlo y vender un competidor. ¿Qué licencia le ponemos?',
    adjunto: { etiqueta: 'comparativa_licencias.md', detalle: 'MIT · Apache 2.0 · LGPL · GPL · AGPL' },
    costoTiempo: 2,
    fichasConsultables: ['copyleft-fuerte-debil', 'licencias-permisivas', 'licencias-copyleft', 'lfda-software'],
    acciones: [
      {
        id: 'U4-03-a',
        verbo: 'LIBERAR',
        etiqueta: 'Publicarlo bajo GPL para que nadie pueda cerrarlo.',
        efectos: { reputacion: 2, riesgoLegal: 8, finanzas: -12, equipo: -4 },
        siembra: ['sdk_copyleft_fuerte'],
        dictamen: {
          veredicto: 'insuficiente',
          consecuencia:
            'Tres clientes grandes abandonan la integración en la primera semana: sus productos son propietarios y sus áreas legales no autorizan enlazar con copyleft fuerte. La adopción que se buscaba no ocurre.',
          fundamento: ['copyleft-fuerte-debil', 'licencias-copyleft'],
          matiz:
            'Elegiste bien el objetivo de protección y mal el instrumento. La GPL es copyleft fuerte: obliga a que el derivado distribuido se libere con su código fuente, lo que vuelve inviable que un cliente propietario lo integre. Para un SDK, esa licencia no protege el negocio, lo cierra.',
        },
      },
      {
        id: 'U4-03-b',
        verbo: 'EQUILIBRAR',
        etiqueta: 'Publicar el SDK bajo Apache 2.0 y mantener el servicio central propietario.',
        efectos: { reputacion: 9, riesgoLegal: -12, finanzas: 10, equipo: 8 },
        siembra: ['licenciamiento_estrategico'],
        dictamen: {
          veredicto: 'correcta',
          consecuencia:
            'El SDK se adopta en catorce integraciones el primer trimestre. El valor sigue en el servicio central, que no se publica. La concesión expresa de patentes de Apache 2.0 tranquiliza a las áreas legales de los clientes grandes.',
          fundamento: ['licencias-permisivas', 'copyleft-fuerte-debil', 'lfda-software'],
          matiz:
            'La decisión correcta separa qué se abre de dónde está el valor: el cliente conectivo se libera con licencia permisiva para maximizar adopción, y el núcleo permanece cerrado. Apache 2.0 añade sobre MIT una concesión expresa de patentes, que es justo lo que revisan los despachos corporativos.',
        },
      },
      {
        id: 'U4-03-c',
        verbo: 'CERRAR',
        etiqueta: 'Publicar solo los binarios, sin código y sin licencia declarada.',
        efectos: { reputacion: -5, riesgoLegal: 14, finanzas: -6, equipo: -5 },
        siembra: ['sdk_sin_licencia'],
        dictamen: {
          veredicto: 'incorrecta',
          consecuencia:
            'Los clientes descargan binarios sin saber qué pueden hacer con ellos. Dos áreas legales prohíben su uso precisamente por eso, y el repositorio acumula preguntas sobre los términos que nadie contesta.',
          fundamento: ['licencias-permisivas', 'lfda-software'],
          matiz:
            'Publicar sin licencia declarada no es reservarse todos los derechos de forma útil: deja al usuario sin autorización alguna, porque el derecho de autor protege la obra por defecto. La ausencia de licencia no es neutral, es una prohibición implícita que impide la adopción que se buscaba.',
        },
      },
    ],
    omision: {
      efectos: { reputacion: -3, riesgoLegal: 10, finanzas: -8, equipo: -3 },
      siembra: ['sdk_sin_licencia'],
      consecuencia:
        'El SDK se publicó sin archivo de licencia porque nadie definió cuál usar. Lleva tres semanas en línea en ese estado.',
    },
  },

  // ═══════════════════════════ U4-04 ═══════════════════════════
  {
    id: 'U4-04',
    acto: 4,
    unidad: 4,
    temas: ['licenciamiento', 'atribucion', 'propiedad-intelectual'],
    tipo: 'ticket',
    etiquetaTipo: 'Ticket #7044 — Legal',
    remitente: { nombre: 'Said Moreno', puesto: 'Auditor externo de licenciamiento', iniciales: 'SM', rol: 'auditor', expresion: 'neutral' },
    asunto: 'La app no incluye los avisos de atribución',
    cuerpo:
      'La aplicación móvil usa 63 bibliotecas MIT y BSD, y no incluye ni un aviso de atribución. Son licencias permisivas, pero exigen conservar el aviso de copyright. Hoy la app los omite todos.',
    adjunto: { etiqueta: 'faltantes_atribucion.csv', detalle: '63 bibliotecas · 0 avisos incluidos' },
    costoTiempo: 1,
    fichasConsultables: ['licencias-permisivas', 'auditoria-codigo-licencias', 'lfda-software'],
    acciones: [
      {
        id: 'U4-04-a',
        verbo: 'MINIMIZAR',
        etiqueta: 'Ignorarlo; son licencias permisivas y nadie reclama por eso.',
        efectos: { reputacion: -3, riesgoLegal: 18, finanzas: 2, equipo: -5 },
        siembra: ['atribuciones_omitidas'],
        dictamen: {
          veredicto: 'incorrecta',
          consecuencia:
            'La app se publica sin un solo aviso. Un mantenedor de dos de esas bibliotecas lo detecta, lo publica y pide el cumplimiento; la tienda recibe el reporte y solicita a Sigma una respuesta formal.',
          fundamento: ['licencias-permisivas', 'lfda-software'],
          matiz:
            'Permisivo no quiere decir sin obligaciones. MIT y BSD conceden casi todo a cambio de una sola condición: conservar el aviso de copyright y el texto de la licencia en las copias o partes sustanciales. Omitir el aviso es incumplir la única cláusula que la licencia impone.',
        },
      },
      {
        id: 'U4-04-b',
        verbo: 'ATRIBUIR',
        etiqueta: 'Generar la pantalla de avisos automáticamente desde el inventario de componentes.',
        efectos: { reputacion: 6, riesgoLegal: -14, finanzas: -3, equipo: 7 },
        siembra: ['atribuciones_automatizadas'],
        dictamen: {
          veredicto: 'correcta',
          consecuencia:
            'La pantalla «Avisos legales» se genera en cada compilación a partir del inventario de componentes, así que nunca se desfasa. Añadir una biblioteca nueva actualiza los avisos sin que nadie tenga que acordarse.',
          fundamento: ['licencias-permisivas', 'auditoria-codigo-licencias', 'lfda-software'],
          matiz:
            'Lo valioso no es la pantalla, es haberla conectado al inventario: una lista escrita a mano se desactualiza en la siguiente dependencia. Es el mismo principio que la auditoría legal de código, cumplimiento continuo en vez de una limpieza puntual.',
        },
      },
      {
        id: 'U4-04-c',
        verbo: 'DOCUMENTAR',
        etiqueta: 'Agregar un archivo de atribuciones al repositorio, sin mostrarlo en la app.',
        efectos: { reputacion: 2, riesgoLegal: 6, finanzas: -1, equipo: 2 },
        siembra: ['atribuciones_parciales'],
        dictamen: {
          veredicto: 'insuficiente',
          consecuencia:
            'El archivo queda en el repositorio, que no se distribuye. Los usuarios que reciben la app siguen sin ver ningún aviso de copyright de las 63 bibliotecas.',
          fundamento: ['licencias-permisivas'],
          matiz:
            'La obligación es conservar el aviso en las copias distribuidas, y lo que se distribuye es la aplicación, no el repositorio. Un archivo interno documenta la diligencia de la empresa pero no cumple la condición de la licencia frente a quien recibe el producto.',
        },
      },
    ],
    omision: {
      efectos: { reputacion: -2, riesgoLegal: 14, finanzas: 1, equipo: -3 },
      siembra: ['atribuciones_omitidas'],
      consecuencia:
        'El ticket no se atendió antes de la publicación. La app salió a la tienda sin avisos de atribución de ninguna de las 63 bibliotecas.',
    },
  },

  // ═══════════════════════════ U4-05 ═══════════════════════════
  {
    id: 'U4-05',
    acto: 4,
    unidad: 4,
    temas: ['propiedad-industrial', 'patentes', 'licenciamiento'],
    tipo: 'correo',
    etiquetaTipo: 'Correo — Dirección de Innovación',
    remitente: { nombre: 'Said Moreno', puesto: 'Consultor en propiedad industrial', iniciales: 'SM', rol: 'auditor', expresion: 'neutral' },
    asunto: 'El control predictivo de riego sí podría ser patentable',
    cuerpo:
      'Revisé el desarrollo de riego agrícola: no es solo software, el sistema regula válvulas físicas con un método de medición nuevo. Eso cambia el análisis respecto al motor de reglas. ¿Exploramos la vía de patente?',
    adjunto: { etiqueta: 'memoria_tecnica_riego.pdf', detalle: 'Método de control con sensores y actuadores' },
    costoTiempo: 2,
    fichasConsultables: ['patentes-implementadas-computadora', 'lfppi-software-no-patentable', 'indautor-registro-declarativo', 'lfppi-marcas-impi'],
    acciones: [
      {
        id: 'U4-05-a',
        verbo: 'DESCARTAR',
        etiqueta: 'Rechazarlo: ya sabemos que el software no se patenta en México.',
        efectos: { reputacion: -2, riesgoLegal: 2, finanzas: -10, equipo: -4 },
        siembra: ['invencion_no_protegida'],
        dictamen: {
          veredicto: 'incorrecta',
          consecuencia:
            'Se archiva la exploración. Catorce meses después, una empresa agroindustrial patenta un método equivalente y Sigma queda expuesta a que le exijan dejar de usar su propio desarrollo.',
          fundamento: ['patentes-implementadas-computadora', 'lfppi-software-no-patentable'],
          matiz:
            'Aplicaste correctamente la regla del acto anterior a un caso distinto. El programa de computación como tal está excluido de patente, pero una invención que resuelve un problema técnico concreto y se implementa mediante computadora puede ser patentable. La diferencia no está en el código: está en el efecto técnico sobre el mundo físico.',
        },
      },
      {
        id: 'U4-05-b',
        verbo: 'EXPLORAR',
        etiqueta: 'Analizar la patentabilidad del método y, en paralelo, registrar el código en INDAUTOR.',
        efectos: { reputacion: 7, riesgoLegal: -10, finanzas: -8, equipo: 7 },
        siembra: ['proteccion_en_capas'],
        dictamen: {
          veredicto: 'correcta',
          consecuencia:
            'El estudio de patentabilidad confirma novedad en el método de medición y se presenta la solicitud. El código se registra en INDAUTOR la misma semana. Dos figuras distintas protegiendo dos cosas distintas del mismo producto.',
          fundamento: ['patentes-implementadas-computadora', 'indautor-registro-declarativo', 'lfppi-software-no-patentable'],
          matiz:
            'La protección en capas es lo que distingue una estrategia de un trámite: la patente, si procede, cubre el método técnico; el derecho de autor cubre la expresión del código; y el secreto industrial cubre lo que no se publica. Confundirlas lleva a pagar por la figura equivocada, como ya ocurrió con el motor de reglas.',
        },
      },
      {
        id: 'U4-05-c',
        verbo: 'PUBLICAR',
        etiqueta: 'Presentarlo primero en el congreso del sector y patentarlo después.',
        efectos: { reputacion: 4, riesgoLegal: 8, finanzas: -12, equipo: 0 },
        siembra: ['invencion_no_protegida'],
        dictamen: {
          veredicto: 'insuficiente',
          consecuencia:
            'La ponencia sale muy bien y el método queda descrito en la memoria del congreso. Cuando se presenta la solicitud, el propio documento publicado aparece como antecedente que compromete la novedad.',
          fundamento: ['patentes-implementadas-computadora'],
          matiz:
            'La divulgación previa destruye la novedad, que es requisito de patentabilidad. El orden no es un detalle administrativo: primero se presenta la solicitud y después se publica. Difundir antes convierte el propio material de difusión en el obstáculo que impedirá proteger la invención.',
        },
      },
    ],
    omision: {
      efectos: { reputacion: -2, riesgoLegal: 4, finanzas: -9, equipo: -3 },
      siembra: ['invencion_no_protegida'],
      consecuencia:
        'La propuesta no se respondió y la exploración quedó archivada. El desarrollo sigue en producción sin ninguna figura de protección asociada.',
    },
  },

  // ═══════════════════════════ U4-06 ═══════════════════════════
  {
    id: 'U4-06',
    acto: 4,
    unidad: 4,
    temas: ['comercio-electronico', 'proteccion-consumidor', 'cumplimiento-normativo'],
    tipo: 'ticket',
    etiquetaTipo: 'Ticket #7102 — Tienda en línea',
    remitente: { nombre: 'Ximena Rubio', puesto: 'Abogada corporativa', iniciales: 'XR', rol: 'abogado', expresion: 'urgente' },
    asunto: 'La tienda en línea no cumple el 76 Bis',
    cuerpo:
      'Revisé el checkout: no publicamos domicilio físico ni teléfono, el costo de envío aparece hasta el último paso y no hay confirmación del pedido. PROFECO puede sancionarnos por esto. ¿Lo corregimos antes del Buen Fin?',
    adjunto: { etiqueta: 'revision_checkout.pdf', detalle: '6 hallazgos sobre el Art. 76 Bis LFPC' },
    costoTiempo: 2,
    fichasConsultables: ['lfpc-76bis-comercio', 'nmx-coe-001-scfi', 'lfpc-32-publicidad'],
    acciones: [
      {
        id: 'U4-06-a',
        verbo: 'APLAZAR',
        etiqueta: 'Dejarlo para después del Buen Fin; no tocar el checkout en temporada alta.',
        efectos: { reputacion: -5, riesgoLegal: 24, finanzas: 6, equipo: -5 },
        siembra: ['checkout_no_conforme'],
        dictamen: {
          veredicto: 'incorrecta',
          consecuencia:
            'El Buen Fin trae 9,400 pedidos y 310 reclamaciones por cargos de envío no informados. PROFECO recibe once quejas formales y requiere a la empresa en enero, con todo el volumen de la temporada como muestra.',
          fundamento: ['lfpc-76bis-comercio', 'lfpc-32-publicidad'],
          matiz:
            'En transacciones por medios electrónicos el proveedor debe informar antes de cerrar la operación su domicilio físico y medios de contacto, y los costos y cargos adicionales con claridad. Aplazar la corrección justo en el pico de operaciones no reduce el riesgo: multiplica por diez el número de consumidores afectados.',
        },
      },
      {
        id: 'U4-06-b',
        verbo: 'CORREGIR',
        etiqueta: 'Corregir los seis hallazgos antes de la temporada y agregar confirmación de pedido.',
        efectos: { reputacion: 8, riesgoLegal: -20, finanzas: -7, equipo: 8 },
        siembra: ['comercio_conforme'],
        dictamen: {
          veredicto: 'correcta',
          consecuencia:
            'El checkout publica domicilio y teléfono, desglosa el envío desde el primer paso y envía confirmación con el detalle completo. Las reclamaciones por cargos inesperados caen a catorce en toda la temporada.',
          fundamento: ['lfpc-76bis-comercio', 'nmx-coe-001-scfi'],
          matiz:
            'El artículo 76 Bis no es una lista de buenas intenciones: fija deberes concretos de información previa, confidencialidad, seguridad técnica y respeto a la decisión del consumidor. Cumplirlo antes del pico es también la decisión comercial correcta, porque cada reclamación evitada es un costo de atención que no se paga.',
        },
      },
      {
        id: 'U4-06-c',
        verbo: 'PARCHAR',
        etiqueta: 'Publicar solo el domicilio y el teléfono; lo demás después.',
        efectos: { reputacion: 1, riesgoLegal: 12, finanzas: 2, equipo: 0 },
        siembra: ['checkout_no_conforme'],
        dictamen: {
          veredicto: 'insuficiente',
          consecuencia:
            'Aparecen los datos de contacto y el costo de envío sigue revelándose al final. Las reclamaciones bajan poco, porque el motivo principal nunca fue no saber a quién llamar.',
          fundamento: ['lfpc-76bis-comercio'],
          matiz:
            'Atendiste el hallazgo más fácil y dejaste el que genera el daño. La obligación de informar con claridad términos, costos y cargos adicionales antes de cerrar la operación es la que protege la decisión de compra; los datos de contacto sólo sirven para reclamar después de que esa decisión ya se tomó mal informada.',
        },
      },
    ],
    omision: {
      efectos: { reputacion: -4, riesgoLegal: 20, finanzas: 4, equipo: -4 },
      siembra: ['checkout_no_conforme'],
      consecuencia:
        'El ticket no se atendió y la temporada arrancó con el checkout tal cual. Las reclamaciones por cargos no informados empezaron el primer día.',
    },
  },

  // ═══════════════════════════ U4-07 ═══════════════════════════
  {
    id: 'U4-07',
    acto: 4,
    unidad: 4,
    temas: ['comercio-electronico', 'dark-patterns', 'proteccion-consumidor'],
    tipo: 'correo',
    etiquetaTipo: 'Correo — Producto',
    remitente: { nombre: 'Arturo Lascuráin', puesto: 'Director General', iniciales: 'AL', rol: 'ceo', expresion: 'enojado' },
    asunto: 'Hay que frenar las cancelaciones',
    cuerpo:
      'Se nos cancelan demasiadas suscripciones. Quita el botón de cancelar de la app, que solo se pueda por teléfono en horario de oficina, y deja la casilla de renovación automática marcada por defecto. Lo hacen todos.',
    adjunto: null,
    costoTiempo: 1,
    fichasConsultables: ['lfpc-dark-patterns', 'lfpc-76bis-comercio', 'modelo-decision-etica'],
    acciones: [
      {
        id: 'U4-07-a',
        verbo: 'IMPLEMENTAR',
        etiqueta: 'Quitar el botón de cancelar y dejar la renovación premarcada.',
        efectos: { reputacion: -10, riesgoLegal: 26, finanzas: 8, equipo: -9 },
        siembra: ['dark_patterns_activos'],
        dictamen: {
          veredicto: 'incorrecta',
          consecuencia:
            'Las cancelaciones bajan 40 % y las quejas suben 300 %. PROFECO abre procedimiento por prácticas que impiden al consumidor ejercer la cancelación, y la cobertura del caso lo nombra con las palabras exactas: patrones oscuros.',
          fundamento: ['lfpc-dark-patterns', 'lfpc-76bis-comercio'],
          matiz:
            'Esto ya no es una zona gris: desde el 13 de diciembre de 2025 la fracción IX del artículo 76 Bis obliga expresamente a implementar mecanismos que permitan cancelar de manera INMEDIATA, y la fracción VIII exige informar los cobros recurrentes de forma clara y destacada. Lo que la dirección pide incumple ambas de frente, y «lo hacen todos» dejó de ser cierto justo el año pasado.',
        },
      },
      {
        id: 'U4-07-b',
        verbo: 'SIMETRIZAR',
        etiqueta: 'Cancelar por el mismo medio por el que se contrata, y medir por qué se van.',
        efectos: { reputacion: 9, riesgoLegal: -18, finanzas: -5, equipo: 10 },
        siembra: ['diseno_honesto'],
        dictamen: {
          veredicto: 'correcta',
          consecuencia:
            'La cancelación queda a dos clics y la casilla de renovación nace desmarcada. Las bajas suben un 6 % el primer mes y luego caen por debajo del punto de partida, porque la encuesta de salida revela dos problemas de producto que sí se podían arreglar.',
          fundamento: ['lfpc-dark-patterns', 'lfpc-76bis-comercio', 'modelo-decision-etica'],
          matiz:
            'La simetría —cancelar por el mismo medio por el que se contrata— era buena práctica hasta 2025 y hoy es la forma más limpia de cumplir la fracción IX del 76 Bis, que exige cancelación inmediata. Añade el aviso de renovación con cinco días hábiles de anticipación y quedas cubierto también por la fracción VIII. Y hay un efecto que la dirección no esperaba: la fricción artificial oculta la causa real de las bajas, así que retenerlas a la fuerza impide corregir el producto.',
        },
      },
      {
        id: 'U4-07-c',
        verbo: 'SUAVIZAR',
        etiqueta: 'Dejar el botón pero esconderlo tras cinco pantallas de retención.',
        efectos: { reputacion: -5, riesgoLegal: 16, finanzas: 4, equipo: -5 },
        siembra: ['dark_patterns_activos'],
        dictamen: {
          veredicto: 'incorrecta',
          consecuencia:
            'El botón existe formalmente y está a cinco pantallas de distancia. Las quejas ahora describen el recorrido paso por paso, lo que facilita documentar que la dificultad fue diseñada a propósito.',
          fundamento: ['lfpc-dark-patterns'],
          matiz:
            'Conservar el mecanismo y volverlo impracticable es el patrón oscuro en su forma más característica, y la reforma de diciembre de 2025 lo cerró con una palabra: la fracción IX no pide que exista un mecanismo de cancelación, pide que permita cancelar de manera INMEDIATA. Cinco pantallas de retención no son inmediatas, así que el cumplimiento nominal no te salva.',
        },
      },
    ],
    omision: {
      efectos: { reputacion: -6, riesgoLegal: 22, finanzas: 5, equipo: -8 },
      siembra: ['dark_patterns_activos'],
      consecuencia:
        'Sin respuesta de tu área, Dirección pidió los cambios directamente al equipo de producto. El botón de cancelar desapareció de la app el martes.',
    },
  },

  // ═══════════════════════════ U4-08 ═══════════════════════════
  {
    id: 'U4-08',
    acto: 4,
    unidad: 4,
    temas: ['comercio-electronico', 'publicidad', 'cumplimiento-normativo'],
    tipo: 'chat',
    etiquetaTipo: 'Mensaje directo',
    remitente: { nombre: 'Paola Esquivel', puesto: 'Gerente de Mercadotecnia', iniciales: 'PE', rol: 'rh', expresion: 'neutral' },
    asunto: 'Pongamos el sello de comercio seguro',
    cuerpo:
      'Quiero poner en la tienda un sello que diga «Certificado NMX-COE-001-SCFI» y la leyenda «Avalado por PROFECO». Da mucha confianza. No tenemos la certificación, pero cumplimos casi todo. ¿Lo subo al sitio?',
    adjunto: { etiqueta: 'mockup_sellos.png', detalle: 'Dos sellos propuestos para el pie de página' },
    costoTiempo: 1,
    fichasConsultables: ['nmx-coe-001-scfi', 'lfpc-32-publicidad', 'acmieee-p6-profesion'],
    acciones: [
      {
        id: 'U4-08-a',
        verbo: 'PUBLICAR',
        etiqueta: 'Subir los dos sellos; nadie verifica esas cosas.',
        efectos: { reputacion: 3, riesgoLegal: 26, finanzas: 3, equipo: -7 },
        siembra: ['sello_falso'],
        dictamen: {
          veredicto: 'incorrecta',
          consecuencia:
            'Los sellos aparecen en el pie de página de todas las secciones. Un consumidor verifica el padrón, no encuentra a Sigma y lo reporta. La leyenda sobre PROFECO convierte una exageración publicitaria en una atribución falsa a una autoridad.',
          fundamento: ['lfpc-32-publicidad', 'nmx-coe-001-scfi'],
          matiz:
            'La publicidad debe ser veraz y comprobable, y un sello de certificación es precisamente una afirmación comprobable: o se está en el padrón o no. Invocar además el aval de una autoridad que no lo ha otorgado agrava el supuesto, porque explota la confianza institucional del consumidor.',
        },
      },
      {
        id: 'U4-08-b',
        verbo: 'CERTIFICAR',
        etiqueta: 'No poner sellos; iniciar la adopción real de la NMX y comunicar solo lo acreditable.',
        efectos: { reputacion: 7, riesgoLegal: -16, finanzas: -6, equipo: 8 },
        siembra: ['adopcion_nmx'],
        dictamen: {
          veredicto: 'correcta',
          consecuencia:
            'La tienda comunica medidas concretas y verificables en lugar de sellos: devolución a 30 días, confirmación de pedido y datos de contacto visibles. En paralelo arranca la adopción formal de la norma para poder declararla el próximo año.',
          fundamento: ['nmx-coe-001-scfi', 'lfpc-32-publicidad', 'acmieee-p6-profesion'],
          matiz:
            'Una Norma Mexicana es de aplicación voluntaria, a diferencia de una NOM que obliga desde su publicación. Pero esa voluntariedad tiene una consecuencia clave: en el momento en que el proveedor declara cumplirla, el cumplimiento se vuelve exigible y comprobable frente al consumidor.',
        },
      },
      {
        id: 'U4-08-c',
        verbo: 'MATIZAR',
        etiqueta: 'Poner solo el sello de la NMX y quitar la mención a PROFECO.',
        efectos: { reputacion: 0, riesgoLegal: 16, finanzas: 2, equipo: -3 },
        siembra: ['sello_falso'],
        dictamen: {
          veredicto: 'incorrecta',
          consecuencia:
            'Queda un solo sello en el pie de página, igual de falso. El argumento interno de que «cumplimos casi todo» no aparece en ninguna parte del sitio; lo que el consumidor lee es una certificación que no existe.',
          fundamento: ['lfpc-32-publicidad', 'nmx-coe-001-scfi'],
          matiz:
            'Quitaste el elemento más grave y conservaste la afirmación falsa. Declarar una certificación que no se tiene es publicidad engañosa con independencia de qué tan cerca se esté de merecerla: la norma se cumple o no se cumple, y «casi» no es un estado que un sello pueda representar.',
        },
      },
    ],
    omision: {
      efectos: { reputacion: 0, riesgoLegal: 20, finanzas: 2, equipo: -4 },
      siembra: ['sello_falso'],
      consecuencia:
        'Mercadotecnia interpretó el silencio como visto bueno y publicó los dos sellos el mismo día en todas las secciones de la tienda.',
    },
  },

  // ═══════════════════════════ U4-09 ═══════════════════════════
  {
    id: 'U4-09',
    acto: 4,
    unidad: 4,
    temas: ['ia-y-etica', 'sesgos-algoritmicos', 'discriminacion'],
    tipo: 'ticket',
    etiquetaTipo: 'Ticket #7188 — Ciencia de datos',
    remitente: { nombre: 'Mariana Ocampo', puesto: 'Desarrolladora Senior', iniciales: 'MO', rol: 'dev', expresion: 'urgente' },
    asunto: 'El modelo de crédito aprueba muy distinto por zona',
    cuerpo:
      'Revisé los resultados del modelo de scoring: aprueba al 71 % de solicitantes de unas zonas y al 23 % de otras, con ingresos equivalentes. Lo entrenamos con diez años de decisiones históricas nuestras. ¿Lo lanzamos igual?',
    adjunto: { etiqueta: 'tasas_aprobacion_por_zona.csv', detalle: 'Brecha de 48 puntos entre zonas con ingreso comparable' },
    costoTiempo: 2,
    fichasConsultables: ['ia-sesgos-algoritmicos', 'cpeum-1-no-discriminacion', 'ia-explicabilidad-xai', 'eu-ai-act'],
    acciones: [
      {
        id: 'U4-09-a',
        verbo: 'LANZAR',
        etiqueta: 'Lanzarlo; el modelo solo refleja el comportamiento real de pago.',
        efectos: { reputacion: -6, riesgoLegal: 28, finanzas: 6, equipo: -10 },
        siembra: ['modelo_sesgado_en_produccion'],
        dictamen: {
          veredicto: 'incorrecta',
          consecuencia:
            'El modelo entra a producción y decide 18 mil solicitudes en un trimestre con esa brecha de 48 puntos. Cada rechazo queda registrado, fechado y atribuido a un sistema cuya disparidad por zona estaba documentada antes del lanzamiento.',
          fundamento: ['ia-sesgos-algoritmicos', 'cpeum-1-no-discriminacion'],
          matiz:
            'El modelo no refleja el comportamiento de pago: refleja diez años de decisiones de la propia empresa, incluidos sus sesgos. Esa es la trampa del aprendizaje sobre datos históricos, que convierte una práctica discriminatoria pasada en un patrón estadístico de apariencia objetiva, y lo aplica a escala.',
        },
      },
      {
        id: 'U4-09-b',
        verbo: 'AUDITAR',
        etiqueta: 'Frenar el lanzamiento, auditar el sesgo por grupo y documentar la mitigación.',
        efectos: { reputacion: 9, riesgoLegal: -24, finanzas: -9, equipo: 11 },
        siembra: ['modelo_auditado', 'auditoria_algoritmica'],
        dictamen: {
          veredicto: 'correcta',
          consecuencia:
            'La auditoría encuentra que la variable de zona actúa como sustituta del origen social y pesa más que el ingreso. Se reentrena sin ella y con reponderación; la brecha baja a nueve puntos. El informe de sesgo queda como anexo permanente del modelo.',
          fundamento: ['ia-sesgos-algoritmicos', 'cpeum-1-no-discriminacion', 'ia-explicabilidad-xai'],
          matiz:
            'La mitigación real exige medir resultados por grupo, no sólo revisar las variables de entrada: eliminar la etiqueta no basta porque otras actúan como sustitutas. Y documentar la auditoría es lo que te permitirá explicar una decisión concreta el día que alguien la reclame.',
        },
      },
      {
        id: 'U4-09-c',
        verbo: 'SUPERVISAR',
        etiqueta: 'Lanzarlo con revisión humana de los casos rechazados.',
        efectos: { reputacion: 1, riesgoLegal: 12, finanzas: -4, equipo: 0 },
        siembra: ['modelo_sesgado_en_produccion'],
        dictamen: {
          veredicto: 'insuficiente',
          consecuencia:
            'Los analistas reciben 400 rechazos diarios para revisar y, sin criterio ni información sobre por qué el modelo decidió, confirman el 96 % en menos de un minuto por caso.',
          fundamento: ['ia-sesgos-algoritmicos', 'ia-explicabilidad-xai', 'eu-ai-act'],
          matiz:
            'La supervisión humana es una salvaguarda legítima y se volvió simbólica: sin explicabilidad ni tiempo suficiente, el revisor ratifica en lugar de controlar. Para que la supervisión sea efectiva debe poder conocer las variables determinantes de cada decisión y tener capacidad real de revertirla.',
        },
      },
    ],
    omision: {
      efectos: { reputacion: -5, riesgoLegal: 24, finanzas: 4, equipo: -9 },
      siembra: ['modelo_sesgado_en_produccion'],
      consecuencia:
        'El ticket no se resolvió y el calendario de lanzamiento se impuso solo. El modelo salió a producción con la brecha de 48 puntos intacta.',
    },
  },

  // ═══════════════════════ U4-10 · CIERRE ═══════════════════════
  {
    id: 'U4-10',
    acto: 4,
    unidad: 4,
    temas: ['ia-y-etica', 'privacidad', 'explicabilidad'],
    tipo: 'chat',
    etiquetaTipo: 'Mensaje directo — Cierre del Acto IV',
    remitente: { nombre: 'Fernanda Ríos', puesto: 'Oficial de Protección de Datos', iniciales: 'FR', rol: 'abogado', expresion: 'urgente' },
    asunto: 'El equipo está pegando datos de clientes en una IA pública',
    cuerpo:
      'Descubrí que soporte pega conversaciones completas de clientes en un asistente de IA público para redactar respuestas. Van meses. Y un cliente acaba de pedir por escrito que le expliquemos por qué el modelo le negó su crédito.',
    adjunto: { etiqueta: 'muestra_prompts.txt', detalle: 'Nombres, teléfonos y números de contrato en texto plano' },
    costoTiempo: 2,
    fichasConsultables: ['ia-privacidad-prompts', 'ia-explicabilidad-xai', 'lfpdppp-2025-transferencias', 'eu-ai-act'],
    acciones: [
      {
        id: 'U4-10-a',
        verbo: 'PROHIBIR',
        etiqueta: 'Prohibir toda herramienta de IA en la empresa, efectivo de inmediato.',
        efectos: { reputacion: -2, riesgoLegal: -6, finanzas: -7, equipo: -9 },
        siembra: ['ia_prohibida_sin_alternativa'],
        dictamen: {
          veredicto: 'insuficiente',
          consecuencia:
            'La circular sale el lunes. Para el jueves, cuatro personas usan la misma herramienta desde su teléfono personal, fuera de toda visibilidad de la empresa. El cliente que pidió la explicación sigue sin respuesta.',
          fundamento: ['ia-privacidad-prompts', 'ia-explicabilidad-xai'],
          matiz:
            'La prohibición sin alternativa desplaza el riesgo en lugar de eliminarlo: el uso continúa en dispositivos que la organización ya no puede controlar ni auditar. Y resolviste sólo la mitad del problema, porque la solicitud de explicación sobre una decisión automatizada quedó intacta.',
        },
      },
      {
        id: 'U4-10-b',
        verbo: 'GOBERNAR',
        etiqueta: 'Cortar el uso con datos reales, habilitar una vía autorizada y responder la explicación del modelo.',
        efectos: { reputacion: 10, riesgoLegal: -26, finanzas: -10, equipo: 12 },
        siembra: ['ia_gobernada', 'explicabilidad_implementada'],
        dictamen: {
          veredicto: 'correcta',
          consecuencia:
            'Se bloquea la carga de datos de clientes, se contrata una instancia con cláusula de no entrenamiento y se capacita al equipo. Al cliente se le entrega un desglose de las variables determinantes de su caso y la vía para pedir revisión humana. Soporte conserva la herramienta, ahora dentro del perímetro.',
          fundamento: ['ia-privacidad-prompts', 'ia-explicabilidad-xai', 'lfpdppp-2025-transferencias', 'eu-ai-act'],
          matiz:
            'Cierras los dos frentes del cierre del juego. Privacidad: pegar datos en un servicio de terceros los comunica a ese proveedor y puede configurar una remisión no prevista en el aviso, una fuga que ningún control perimetral detecta porque sale por el navegador. Explicabilidad: si no puedes decir por qué el sistema decidió lo que decidió, no puedes defenderlo ante quien lo reclama.',
        },
      },
      {
        id: 'U4-10-c',
        verbo: 'TOLERAR',
        etiqueta: 'Dejarlo correr y responderle al cliente que la decisión la tomó el sistema.',
        efectos: { reputacion: -8, riesgoLegal: 28, finanzas: 2, equipo: -11 },
        siembra: ['ia_sin_gobernanza', 'explicacion_denegada'],
        dictamen: {
          veredicto: 'incorrecta',
          consecuencia:
            'La respuesta de que «lo decidió el sistema» llega al cliente por escrito y termina adjunta a su queja. Meses de conversaciones con nombres, teléfonos y contratos siguen en los registros de un proveedor que nadie contrató formalmente.',
          fundamento: ['ia-privacidad-prompts', 'ia-explicabilidad-xai', 'lfpdppp-2025-transferencias'],
          matiz:
            'Atribuir la decisión al sistema no traslada la responsabilidad: la persona moral responde por los efectos de las herramientas que decide usar. Y una negativa sin motivación frente a una decisión automatizada deja a la empresa sin defensa precisamente en el escenario donde más la necesita, que es la reclamación por discriminación.',
        },
      },
    ],
    omision: {
      efectos: { reputacion: -7, riesgoLegal: 26, finanzas: 0, equipo: -10 },
      siembra: ['ia_sin_gobernanza', 'explicacion_denegada'],
      consecuencia:
        'Fernanda reportó el hallazgo y nadie actuó. El uso de la herramienta con datos reales continuó, y la solicitud de explicación del cliente venció sin respuesta.',
    },
  },
]
