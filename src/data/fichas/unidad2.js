/**
 * Fichas del Expediente Legal — Unidad II · Datos personales y derecho de la propiedad
 * Campos obligatorios: id, unidad, ordenamiento, articulo, titulo, resumen, naturaleza, vigencia
 */

export const FICHAS_U2 = [
  {
    id: 'cpeum-16-datos',
    unidad: 2,
    ordenamiento: 'Constitución Política de los Estados Unidos Mexicanos',
    articulo: 'Art. 16, párrafos primero y segundo',
    titulo: 'Base constitucional de la privacidad y de los derechos ARCO',
    resumen:
      'Nadie puede ser molestado en su persona, familia, domicilio, papeles o posesiones sino por mandamiento escrito de autoridad competente que funde y motive la causa legal. El párrafo segundo eleva a rango constitucional la protección de datos personales y los derechos de Acceso, Rectificación, Cancelación y Oposición. Traducción para TI: la facultad técnica de leer los datos de alguien no equivale a la facultad jurídica de hacerlo.',
    naturaleza: 'Norma constitucional — vinculante, jerarquía superior',
    vigencia: 'Vigente.',
  },
  {
    id: 'lfpdppp-2025-autoridad',
    unidad: 2,
    ordenamiento: 'Ley Federal de Protección de Datos Personales en Posesión de los Particulares',
    articulo: 'Ley publicada en el DOF el 20/03/2025',
    titulo: 'La ley vigente NO es la de 2010, y el INAI ya no es la autoridad',
    resumen:
      'La LFPDPPP publicada el 20/03/2025 (en vigor al día siguiente) ABROGÓ la ley del 05/07/2010. Tras la reforma constitucional en materia de simplificación orgánica, el INAI quedó extinto y las atribuciones sobre datos personales en posesión de particulares se trasladaron a la Secretaría Anticorrupción y Buen Gobierno. Error frecuente —y penalizado— en trabajos académicos: citar la ley de 2010 o señalar al INAI como autoridad vigente.',
    naturaleza: 'Ley federal — vinculante',
    vigencia:
      'Vigente desde el 21/03/2025. Abroga la LFPDPPP del 05/07/2010. A diciembre de 2026 no se ha publicado su reglamento en el DOF.',
    verificacion: 'contrastada',
    fuente: 'Fecha de publicación, abrogación y traslado de atribuciones cotejados contra análisis de Garrigues, EY México y seguimiento regulatorio, dic. 2026.',
  },
  {
    id: 'lfpdppp-2025-arco',
    unidad: 2,
    ordenamiento: 'Ley Federal de Protección de Datos Personales en Posesión de los Particulares',
    articulo: 'Derechos ARCO y plazos de respuesta (art. 31)',
    titulo: 'ARCO: qué puede pedir el titular y en cuánto tiempo hay que responder',
    resumen:
      'El titular puede ejercer Acceso, Rectificación, Cancelación y Oposición frente al responsable del tratamiento. El responsable cuenta con veinte días hábiles para comunicar su respuesta y, de resultar procedente, quince días hábiles más para hacerla efectiva; ambos plazos son ampliables una sola vez por un periodo igual cuando las circunstancias lo justifiquen. La ley de 2025 endurece el consentimiento: tratar datos para finalidades distintas de las informadas en el aviso original exige obtenerlo de nuevo.',
    naturaleza: 'Ley federal — vinculante',
    vigencia: 'Vigente desde el 21/03/2025.',
    verificacion: 'contrastada',
    fuente: 'Plazos del art. 31 cotejados contra guías regulatorias sobre la LFPDPPP 2025, dic. 2026.',
  },
  {
    id: 'lfppi-2020',
    unidad: 2,
    ordenamiento: 'Ley Federal de Protección a la Propiedad Industrial',
    articulo: 'Ordenamiento completo',
    titulo: 'La LFPPI sustituyó a la Ley de la Propiedad Industrial',
    resumen:
      'La LFPPI (DOF 01/07/2020, en vigor el 05/11/2020) abrogó la Ley de la Propiedad Industrial de 1991. Rige marcas, patentes, modelos de utilidad, diseños industriales y secretos industriales, y la administra el IMPI. No confundir con la Ley Federal del Derecho de Autor, que protege obras —incluido el software— y se gestiona ante el INDAUTOR. Software: derecho de autor. Marca o invención: propiedad industrial.',
    naturaleza: 'Ley federal — vinculante',
    vigencia: 'Vigente desde el 05/11/2020. Abroga la LPI de 1991.',
  },

  // ─────────────── Marco constitucional ───────────────
  {
    id: 'cpeum-6-informacion',
    unidad: 2,
    ordenamiento: 'Constitución Política de los Estados Unidos Mexicanos',
    articulo: 'Art. 6.º',
    titulo: 'Derecho a la información y libertad de manifestación de ideas',
    resumen:
      'La manifestación de las ideas no puede ser objeto de inquisición judicial o administrativa, salvo que ataque la moral, la vida privada o los derechos de terceros, provoque algún delito o perturbe el orden público. El Estado garantiza el derecho a la información. El apartado A fija los principios del acceso a la información pública: máxima publicidad y, como contrapeso, protección de la información que se refiere a la vida privada y los datos personales.',
    naturaleza: 'Norma constitucional — vinculante, jerarquía superior',
    vigencia: 'Vigente.',
  },
  {
    id: 'cpeum-7-libertad-difusion',
    unidad: 2,
    ordenamiento: 'Constitución Política de los Estados Unidos Mexicanos',
    articulo: 'Art. 7.º',
    titulo: 'Libertad de difusión y prohibición de censura previa',
    resumen:
      'Es inviolable la libertad de difundir opiniones, información e ideas por cualquier medio. Ninguna ley ni autoridad puede establecer censura previa ni coartar la libertad de difusión, y el derecho no puede restringirse por vías o medios indirectos. Clave para TI: bloquear, desindexar o silenciar contenido de forma preventiva es censura previa; lo que procede es la responsabilidad ulterior por el daño efectivamente causado.',
    naturaleza: 'Norma constitucional — vinculante, jerarquía superior',
    vigencia: 'Vigente.',
  },
  {
    id: 'cpeum-8-peticion',
    unidad: 2,
    ordenamiento: 'Constitución Política de los Estados Unidos Mexicanos',
    articulo: 'Art. 8.º',
    titulo: 'Derecho de petición',
    resumen:
      'Los funcionarios y empleados públicos deben respetar el derecho de petición cuando se formule por escrito, de manera pacífica y respetuosa. A toda petición debe recaer un acuerdo escrito de la autoridad, que está obligada a hacerlo conocer al peticionario en breve término. Precisión frecuente mal entendida: este artículo obliga a las AUTORIDADES, no a las empresas privadas; frente a un particular, el derecho equivalente se ejerce como solicitud ARCO.',
    naturaleza: 'Norma constitucional — vinculante, jerarquía superior',
    vigencia: 'Vigente.',
  },

  // ─────────────── LFPDPPP 2025 ───────────────
  {
    id: 'lfpdppp-2025-aviso',
    unidad: 2,
    ordenamiento: 'Ley Federal de Protección de Datos Personales en Posesión de los Particulares',
    articulo: 'Aviso de privacidad',
    titulo: 'Qué debe decir un aviso de privacidad para ser válido',
    resumen:
      'El aviso debe identificar al responsable del tratamiento, señalar qué datos se recaban, las finalidades (distinguiendo las necesarias de las que no lo son), las transferencias que se realizan, y los medios para ejercer los derechos ARCO y para revocar el consentimiento. Debe ponerse a disposición del titular antes del tratamiento. Un aviso genérico, copiado o que oculte finalidades no cumple: es tan inválido como no tenerlo.',
    naturaleza: 'Ley federal — vinculante',
    vigencia: 'Vigente desde el 21/03/2025.',
    verificacion: 'pendiente',
  },
  {
    id: 'lfpdppp-2025-sensibles',
    unidad: 2,
    ordenamiento: 'Ley Federal de Protección de Datos Personales en Posesión de los Particulares',
    articulo: 'Datos personales sensibles',
    titulo: 'Los datos sensibles exigen consentimiento expreso',
    resumen:
      'Son sensibles los datos que afectan la esfera más íntima del titular o cuyo uso indebido puede originar discriminación o un riesgo grave: origen racial o étnico, estado de salud presente y futuro, información genética, creencias religiosas, filosóficas y morales, opiniones políticas y preferencia sexual. Su tratamiento requiere consentimiento expreso y no pueden crearse bases de datos sensibles sin justificar una finalidad legítima y concreta.',
    naturaleza: 'Ley federal — vinculante',
    vigencia: 'Vigente desde el 21/03/2025.',
    verificacion: 'pendiente',
  },
  {
    id: 'lfpdppp-2025-seguridad',
    unidad: 2,
    ordenamiento: 'Ley Federal de Protección de Datos Personales en Posesión de los Particulares',
    articulo: 'Deber de seguridad y vulneraciones',
    titulo: 'Seguridad de los datos y aviso de vulneración',
    resumen:
      'El responsable debe establecer y mantener medidas de seguridad administrativas, físicas y técnicas que protejan los datos contra daño, pérdida, alteración, destrucción o uso no autorizado, considerando el riesgo y la sensibilidad de la información. Las vulneraciones ocurridas que afecten de forma significativa los derechos patrimoniales o morales del titular deben informársele sin dilación, para que pueda tomar medidas.',
    naturaleza: 'Ley federal — vinculante',
    vigencia: 'Vigente desde el 21/03/2025.',
    verificacion: 'pendiente',
  },
  {
    id: 'lfpdppp-2025-transferencias',
    unidad: 2,
    ordenamiento: 'Ley Federal de Protección de Datos Personales en Posesión de los Particulares',
    articulo: 'Transferencias y encargados',
    titulo: 'Transferir no es lo mismo que contratar a un encargado',
    resumen:
      'Hay TRANSFERENCIA cuando los datos se comunican a un tercero distinto del responsable, lo que exige informarla en el aviso y, por regla general, obtener consentimiento; el receptor asume las mismas obligaciones. Hay REMISIÓN cuando un ENCARGADO trata los datos por cuenta y bajo instrucciones del responsable —un proveedor de nube, por ejemplo—, y entonces no se requiere consentimiento, pero sí un contrato que delimite el tratamiento.',
    naturaleza: 'Ley federal — vinculante',
    vigencia: 'Vigente desde el 21/03/2025.',
    verificacion: 'pendiente',
  },

  // ─────────────── Derecho de autor y software ───────────────
  {
    id: 'lfda-software',
    unidad: 2,
    ordenamiento: 'Ley Federal del Derecho de Autor',
    articulo: 'Arts. 101 a 106',
    titulo: 'El software se protege como obra literaria',
    resumen:
      'Un programa de computación es la expresión original, en cualquier forma, lenguaje o código, de un conjunto de instrucciones dirigidas a que una computadora realice una tarea. Se protege en los mismos términos que las obras literarias, incluyendo el código fuente y el objeto. La protección no alcanza a las ideas, algoritmos ni principios subyacentes: lo protegido es la expresión concreta, no la función que realiza.',
    naturaleza: 'Ley federal — vinculante',
    vigencia: 'Vigente.',
  },
  {
    id: 'lfda-moral-patrimonial',
    unidad: 2,
    ordenamiento: 'Ley Federal del Derecho de Autor',
    articulo: 'Arts. 18 a 29',
    titulo: 'Derechos morales y derechos patrimoniales',
    resumen:
      'El derecho MORAL corresponde siempre al autor, es inalienable, imprescriptible, irrenunciable e inembargable: comprende el reconocimiento de la paternidad de la obra y el respeto a su integridad. El derecho PATRIMONIAL sí se cede y permite explotar la obra económicamente. Consecuencia práctica: una empresa puede adquirir los derechos patrimoniales del código, pero jamás el derecho a que se borre el nombre de quien lo escribió.',
    naturaleza: 'Ley federal — vinculante',
    vigencia: 'Vigente.',
  },
  {
    id: 'indautor-registro-declarativo',
    unidad: 2,
    ordenamiento: 'Ley Federal del Derecho de Autor — INDAUTOR',
    articulo: 'Art. 162 y Registro Público del Derecho de Autor',
    titulo: 'El registro ante INDAUTOR es declarativo, no constitutivo',
    resumen:
      'Las obras quedan protegidas desde el momento en que se fijan en un soporte material, aun cuando no se registren. El Registro Público del Derecho de Autor sirve para dar seguridad jurídica y constituir un medio de prueba de la autoría y la fecha, no para crear el derecho. Diferencia esencial frente a las marcas, donde el registro ante el IMPI sí es constitutivo del derecho exclusivo.',
    naturaleza: 'Ley federal — vinculante',
    vigencia: 'Vigente.',
  },

  // ─────────────── Propiedad industrial ───────────────
  {
    id: 'lfppi-marcas-impi',
    unidad: 2,
    ordenamiento: 'Ley Federal de Protección a la Propiedad Industrial',
    articulo: 'Marcas y signos distintivos',
    titulo: 'El derecho exclusivo sobre una marca nace con el registro',
    resumen:
      'La marca distingue productos o servicios de otros de su misma especie. El derecho a su uso exclusivo se obtiene mediante el registro ante el Instituto Mexicano de la Propiedad Industrial, bajo el principio de que quien solicita primero tiene mejor derecho. Usar un signo sin registrarlo no genera exclusividad frente a terceros y expone a que un competidor lo registre antes y pueda exigir el cese del uso.',
    naturaleza: 'Ley federal — vinculante',
    vigencia: 'Vigente desde el 05/11/2020.',
  },
  {
    id: 'lfppi-secreto-industrial',
    unidad: 2,
    ordenamiento: 'Ley Federal de Protección a la Propiedad Industrial',
    articulo: 'Secretos industriales',
    titulo: 'El secreto industrial sólo existe si se protege',
    resumen:
      'Es la información de aplicación industrial o comercial que una persona guarda con carácter confidencial, que le significa obtener o mantener una ventaja competitiva, y respecto de la cual ha adoptado los medios o sistemas suficientes para preservar su confidencialidad y el acceso restringido. El requisito operativo es decisivo: sin convenios de confidencialidad, control de accesos y clasificación, no hay secreto que la ley pueda proteger.',
    naturaleza: 'Ley federal — vinculante',
    vigencia: 'Vigente desde el 05/11/2020.',
  },
  {
    id: 'lfppi-software-no-patentable',
    unidad: 2,
    ordenamiento: 'Ley Federal de Protección a la Propiedad Industrial',
    articulo: 'Supuestos que no se consideran invenciones',
    titulo: 'En México el software, como tal, no se patenta',
    resumen:
      'La ley excluye expresamente a los programas de computación del concepto de invención patentable, junto con los métodos matemáticos, los principios teóricos y las formas de presentar información. La vía de protección del software en México es el derecho de autor, no la patente. Puede llegar a patentarse una invención implementada por computadora que resuelva un problema técnico, pero no el programa en sí mismo.',
    naturaleza: 'Ley federal — vinculante',
    vigencia: 'Vigente desde el 05/11/2020.',
    verificacion: 'pendiente',
  },

  // ─────────────── Revisión y auditoría de código ───────────────
  {
    id: 'auditoria-codigo-licencias',
    unidad: 2,
    ordenamiento: 'Revisión y auditoría legal de código fuente',
    articulo: 'Buenas prácticas — SCA e inventario de componentes',
    titulo: 'Auditar el código es verificar de quién es cada línea',
    resumen:
      'La revisión legal de código comprueba la procedencia y la licencia de cada dependencia, no sólo su calidad técnica. Se apoya en análisis de composición de software y en un inventario de componentes que registre, por cada biblioteca, su versión, su licencia y su compatibilidad con el modelo de distribución del producto. Sin ese inventario, la empresa no puede demostrar la licitud de lo que distribuye ni acreditar diligencia.',
    naturaleza: 'Marco metodológico — no vinculante',
    vigencia: 'Permanente.',
  },
]
