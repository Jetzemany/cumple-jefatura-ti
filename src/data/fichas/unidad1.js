/**
 * Fichas del Expediente Legal — Unidad I · Fundamentos de la ética en las TIC
 * Campos obligatorios: id, unidad, ordenamiento, articulo, titulo, resumen, naturaleza, vigencia
 */

export const FICHAS_U1 = [
  {
    id: 'concepto-moral-etica-valores',
    unidad: 1,
    ordenamiento: 'Marco conceptual de la asignatura',
    articulo: 'Unidad I — Conceptos básicos',
    titulo: 'Moral, ética, valores y principios no son sinónimos',
    resumen:
      'La MORAL es el conjunto de normas que un grupo da por buenas y hereda sin cuestionar. La ÉTICA es la reflexión racional sobre esa moral: pregunta por qué algo es correcto. Los VALORES son lo que una persona u organización considera valioso (honestidad, transparencia). Los PRINCIPIOS son reglas de acción derivadas de esos valores. En TI el error típico es resolver con moral heredada ("siempre se ha hecho así") un problema que exige ética aplicada.',
    naturaleza: 'Marco conceptual — no vinculante',
    vigencia: 'Permanente.',
  },
  {
    id: 'modelo-decision-etica',
    unidad: 1,
    ordenamiento: 'Modelo de toma de decisiones éticas',
    articulo: 'Unidad I — Toma de decisiones',
    titulo: 'Los cinco enfoques para resolver un dilema',
    resumen:
      'Ante un dilema, contrasta la decisión con cinco lentes antes de actuar: UTILITARISTA (¿qué opción produce más bien y menos daño neto?), DERECHOS (¿respeta la dignidad y los derechos de cada afectado?), JUSTICIA (¿trata igual a los iguales?), BIEN COMÚN (¿favorece las condiciones que benefician a todos?) y VIRTUD (¿qué haría alguien íntegro?). Una decisión que falla en el enfoque de DERECHOS no se salva porque gane en el utilitarista: por eso "le sale más barato a la empresa" nunca cierra un dilema.',
    naturaleza: 'Marco metodológico — no vinculante',
    vigencia: 'Permanente.',
  },
  {
    id: 'nom035-violencia-laboral',
    unidad: 1,
    ordenamiento: 'NOM-035-STPS-2018',
    articulo: 'Numeral 5 (obligaciones del patrón) y Numeral 8 (medidas de prevención)',
    titulo: 'Factores de riesgo psicosocial y violencia laboral',
    resumen:
      'Obliga al patrón a establecer por escrito una política de prevención de riesgos psicosociales y violencia laboral, a identificarlos y analizarlos, y a mantener un mecanismo formal para recibir quejas y darles seguimiento documentado. Consecuencia práctica: atender un caso "de buena fe y en corto" NO cumple la norma. Sin registro, no hay cumplimiento ni prueba.',
    naturaleza: 'Norma Oficial Mexicana — vinculante',
    vigencia: 'Vigente. Obligaciones plenas desde el 23/10/2019.',
  },
  {
    id: 'lft-3bis-hostigamiento',
    unidad: 1,
    ordenamiento: 'Ley Federal del Trabajo',
    articulo: 'Art. 3º Bis',
    titulo: 'Hostigamiento y acoso en el centro de trabajo',
    resumen:
      'Define HOSTIGAMIENTO como el ejercicio del poder en una relación de subordinación real de la víctima frente al agresor en el ámbito laboral, expresado en conductas verbales, físicas o ambas. Define ACOSO como la forma de violencia en que, sin haber subordinación, existe un ejercicio abusivo del poder. Clave para el juego: entre compañeros del mismo nivel no hay subordinación, pero sí puede haber acoso.',
    naturaleza: 'Ley federal — vinculante',
    vigencia: 'Vigente.',
  },
  {
    id: 'lft-47-rescision',
    unidad: 1,
    ordenamiento: 'Ley Federal del Trabajo',
    articulo: 'Art. 47, fracción II',
    titulo: 'Rescisión sin responsabilidad para el patrón',
    resumen:
      'El patrón puede rescindir la relación laboral, sin responsabilidad, cuando el trabajador incurra en faltas de probidad u honradez, actos de violencia, amagos, injurias o malos tratamientos en contra de sus compañeros. Es la herramienta que convierte una política de conducta en algo con dientes: sin sanción aplicable, el código de conducta es decorativo.',
    naturaleza: 'Ley federal — vinculante',
    vigencia: 'Vigente.',
    verificacion: 'pendiente',
  },
  {
    id: 'lfda-87-retrato',
    unidad: 1,
    ordenamiento: 'Ley Federal del Derecho de Autor',
    articulo: 'Art. 87',
    titulo: 'Derecho a la propia imagen',
    resumen:
      'El retrato de una persona sólo puede ser usado o publicado con su consentimiento expreso. Que la fotografía estuviera visible públicamente en una red social NO otorga licencia para reproducirla, alterarla ni difundirla. El consentimiento para publicar algo en un perfil no es consentimiento para que terceros lo reutilicen.',
    naturaleza: 'Ley federal — vinculante',
    vigencia: 'Vigente.',
  },
  {
    id: 'acmieee-p1-publico',
    unidad: 1,
    ordenamiento: 'Código de Ética de Ingeniería de Software ACM/IEEE-CS',
    articulo: 'Principio 1 — PÚBLICO',
    titulo: 'El interés público está por encima del cliente y del patrón',
    resumen:
      'Los ingenieros de software deben actuar de manera congruente con el interés público. Cuando el interés del empleador y la seguridad del usuario entran en conflicto, este principio establece la jerarquía: primero el público. Es el fundamento que impide justificar un defecto conocido con "el cliente aceptó el riesgo".',
    naturaleza: 'Código deontológico — NO vinculante jurídicamente en México',
    vigencia: 'Vigente como estándar profesional internacional (versión 5.2, 1999).',
  },
  {
    id: 'acmieee-p3-producto',
    unidad: 1,
    ordenamiento: 'Código de Ética de Ingeniería de Software ACM/IEEE-CS',
    articulo: 'Principio 3 — PRODUCTO',
    titulo: 'El producto debe cumplir el estándar profesional más alto posible',
    resumen:
      'Los productos y modificaciones deben cumplir los estándares profesionales más altos posibles. Incluye el deber de identificar, documentar y comunicar defectos conocidos. Liberar con un defecto conocido no viola el principio automáticamente: lo que lo viola es NO documentarlo ni comunicarlo a quien decide.',
    naturaleza: 'Código deontológico — NO vinculante jurídicamente en México',
    vigencia: 'Vigente como estándar profesional internacional (versión 5.2, 1999).',
  },
  {
    id: 'acmieee-p5-gestion',
    unidad: 1,
    ordenamiento: 'Código de Ética de Ingeniería de Software ACM/IEEE-CS',
    articulo: 'Principio 5 — GESTIÓN',
    titulo: 'Deber ético de quien dirige',
    resumen:
      'Quien lidera o gestiona debe suscribir y promover un enfoque ético en la gestión del desarrollo y mantenimiento de software. Incluye no pedir al equipo nada que viole el código, y garantizar procedimientos justos. El deber del mando no es reaccionar bien a la queja: es sostener un entorno donde la queja no haga falta.',
    naturaleza: 'Código deontológico — NO vinculante jurídicamente en México',
    vigencia: 'Vigente como estándar profesional internacional (versión 5.2, 1999).',
  },
  {
    id: 'acmieee-p7-colegas',
    unidad: 1,
    ordenamiento: 'Código de Ética de Ingeniería de Software ACM/IEEE-CS',
    articulo: 'Principio 7 — COLEGAS',
    titulo: 'Lealtad y justicia hacia los compañeros',
    resumen:
      'Los ingenieros de software deben ser justos y solidarios con sus colegas, dar crédito al trabajo ajeno y abstenerse de atribuirse mérito que no les corresponde. Es el principio que convierte el plagio de código entre compañeros en una falta ética, con independencia de si además es una infracción a la ley de derechos de autor.',
    naturaleza: 'Código deontológico — NO vinculante jurídicamente en México',
    vigencia: 'Vigente como estándar profesional internacional (versión 5.2, 1999).',
  },
  {
    id: 'acmieee-p2-cliente',
    unidad: 1,
    ordenamiento: 'Código de Ética de Ingeniería de Software ACM/IEEE-CS',
    articulo: 'Principio 2 — CLIENTE Y EMPLEADOR',
    titulo: 'Lealtad al patrón, dentro del interés público',
    resumen:
      'El ingeniero debe actuar de forma que concilie los mejores intereses de su cliente y su empleador, siempre que ello sea congruente con el interés público. Incluye no usar software obtenido de forma ilegítima, advertir cualquier asunto que pueda causar problemas graves y no aceptar trabajos ajenos a la propia competencia. La lealtad al patrón es un deber real, pero subordinado: nunca autoriza participar en algo ilícito.',
    naturaleza: 'Código deontológico — NO vinculante jurídicamente en México',
    vigencia: 'Vigente como estándar profesional internacional (versión 5.2, 1999).',
  },
  {
    id: 'acmieee-p4-juicio',
    unidad: 1,
    ordenamiento: 'Código de Ética de Ingeniería de Software ACM/IEEE-CS',
    articulo: 'Principio 4 — JUICIO',
    titulo: 'Integridad e independencia del juicio profesional',
    resumen:
      'El ingeniero debe mantener la integridad y la independencia de su juicio técnico, sostener valores humanos en sus valoraciones y no participar en prácticas que comprometan ese juicio. Es el principio que obliga a emitir el dictamen que corresponde aunque sea el que nadie quiere escuchar, y a no firmar como válido aquello que se sabe que no lo es.',
    naturaleza: 'Código deontológico — NO vinculante jurídicamente en México',
    vigencia: 'Vigente como estándar profesional internacional (versión 5.2, 1999).',
  },
  {
    id: 'acmieee-p6-profesion',
    unidad: 1,
    ordenamiento: 'Código de Ética de Ingeniería de Software ACM/IEEE-CS',
    articulo: 'Principio 6 — PROFESIÓN',
    titulo: 'Integridad y reputación de la profesión',
    resumen:
      'El ingeniero debe promover la integridad y la reputación de la profesión de forma congruente con el interés público: no asociar su nombre a desarrollos dudosos, reportar violaciones significativas del código y evitar afirmaciones falsas o engañosas sobre el software en que trabaja. El daño de una mala práctica no termina en la empresa: erosiona la confianza del público en todo el gremio técnico.',
    naturaleza: 'Código deontológico — NO vinculante jurídicamente en México',
    vigencia: 'Vigente como estándar profesional internacional (versión 5.2, 1999).',
  },
  {
    id: 'cpeum-1-no-discriminacion',
    unidad: 1,
    ordenamiento: 'Constitución Política de los Estados Unidos Mexicanos',
    articulo: 'Art. 1.º, párrafo quinto',
    titulo: 'Prohibición constitucional de discriminar',
    resumen:
      'Queda prohibida toda discriminación motivada por origen étnico o nacional, género, edad, discapacidades, condición social, condiciones de salud, religión, opiniones, preferencias sexuales, estado civil o cualquier otra que atente contra la dignidad humana. La prohibición no distingue entre el acto humano y el automatizado: un criterio discriminatorio programado en un algoritmo sigue siendo discriminación, y además escala.',
    naturaleza: 'Norma constitucional — vinculante, jerarquía superior',
    vigencia: 'Vigente.',
  },
  {
    id: 'lfped-conapred',
    unidad: 1,
    ordenamiento: 'Ley Federal para Prevenir y Eliminar la Discriminación',
    articulo: 'Conductas discriminatorias y CONAPRED',
    titulo: 'Discriminación en el acceso al empleo',
    resumen:
      'La ley enumera como conductas discriminatorias impedir el acceso al empleo o establecer condiciones de contratación basadas en categorías protegidas, y crea el Consejo Nacional para Prevenir la Discriminación como autoridad competente para conocer quejas. Para un área de TI importa un detalle concreto: un filtro automatizado que descarta por edad o por domicilio reproduce una conducta prohibida y deja rastro documental de ella.',
    naturaleza: 'Ley federal — vinculante',
    vigencia: 'Vigente.',
    verificacion: 'pendiente',
  },
  {
    id: 'lgipd-accesibilidad',
    unidad: 1,
    ordenamiento: 'Ley General para la Inclusión de las Personas con Discapacidad',
    articulo: 'Accesibilidad y tecnologías de la información',
    titulo: 'La accesibilidad digital es un derecho, no una mejora opcional',
    resumen:
      'La ley reconoce la accesibilidad como principio rector y obliga a adoptar medidas para que las personas con discapacidad accedan en igualdad de condiciones a la información y las comunicaciones, incluidos los sistemas y tecnologías de la información. Traducido al desarrollo: un portal inoperable con lector de pantalla no tiene un defecto de usabilidad, tiene una barrera que la ley manda eliminar.',
    naturaleza: 'Ley general — vinculante',
    vigencia: 'Vigente.',
    verificacion: 'pendiente',
  },
  {
    id: 'wcag-estandar',
    unidad: 1,
    ordenamiento: 'Pautas de Accesibilidad para el Contenido Web (WCAG 2.1) — W3C',
    articulo: 'Principios POUR y niveles de conformidad A, AA y AAA',
    titulo: 'El estándar técnico que vuelve medible la accesibilidad',
    resumen:
      'Organiza la accesibilidad en cuatro principios: el contenido debe ser perceptible, operable, comprensible y robusto. Define criterios verificables agrupados en tres niveles de conformidad, siendo AA el que suelen exigir los contratos y las normativas públicas. Su utilidad práctica es convertir un deber jurídico abstracto en una lista de criterios que un equipo puede probar y una auditoría puede verificar.',
    naturaleza: 'Estándar técnico internacional — NO vinculante por sí mismo, exigible por contrato',
    vigencia: 'WCAG 2.1 vigente como recomendación del W3C.',
  },
  {
    id: 'codigo-conducta-elementos',
    unidad: 1,
    ordenamiento: 'Cumplimiento normativo — políticas y procedimientos',
    articulo: 'Unidad I — Elementos de un código de conducta',
    titulo: 'Qué distingue un código de conducta de un adorno institucional',
    resumen:
      'Un código operativo necesita principios éticos explícitos, reglas de conducta concretas y verificables, un procedimiento de denuncia que proteja a quien denuncia, medidas disciplinarias proporcionales y efectivamente aplicadas, capacitación con registro, y revisión periódica con fecha cierta. Sin procedimiento de denuncia ni consecuencia aplicada, el documento declara valores pero no modifica ninguna conducta.',
    naturaleza: 'Marco metodológico — no vinculante',
    vigencia: 'Permanente.',
  },
]
