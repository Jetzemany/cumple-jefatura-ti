/**
 * ACTO I — «La primera semana» · Unidad I
 *
 * Esquema de cada artefacto documentado en src/data/artefactos.js
 */

export const ARTEFACTOS_ACTO1 = [
  // ═══════════════════════════ U1-02 ═══════════════════════════
  {
    id: 'U1-02',
    acto: 1,
    unidad: 1,
    temas: ['etica-desarrollo-software', 'responsabilidad', 'toma-de-decisiones'],
    tipo: 'ticket',
    etiquetaTipo: 'Ticket #4471',
    remitente: { nombre: 'Luis Treviño', puesto: 'Líder de QA', iniciales: 'LT', rol: 'qa', expresion: 'urgente' },
    asunto: 'Bug de validación — ¿bloqueamos el release?',
    cuerpo:
      'Ingeniero: QA encontró que el formulario de alta acepta RFC inválido y guarda el registro igual. Es de bajo impacto. El release es hoy a las 6 y comercial ya le avisó a los clientes. ¿Lo dejamos pasar y lo parchamos el lunes?',
    adjunto: { etiqueta: 'reporte_qa_4471.pdf', detalle: '1 defecto severidad media, 0 bloqueantes' },
    costoTiempo: 1,
    fichasConsultables: ['acmieee-p1-publico', 'acmieee-p3-producto', 'modelo-decision-etica'],
    acciones: [
      {
        id: 'U1-02-a',
        verbo: 'AUTORIZAR',
        etiqueta: 'Liberar hoy y parchar el lunes. Que comercial no se entere.',
        efectos: { reputacion: 3, riesgoLegal: 8, finanzas: 5, equipo: -5 },
        siembra: ['deuda_tecnica_oculta'],
        dictamen: {
          veredicto: 'incorrecta',
          consecuencia:
            'El release sale a tiempo y comercial te felicita. Durante el fin de semana entran 180 registros con RFC basura a la base de clientes. El lunes el parche ya no alcanza: hay que limpiar datos.',
          fundamento: ['acmieee-p3-producto', 'acmieee-p1-publico'],
          matiz:
            'El problema no fue liberar con un defecto conocido —eso a veces es defendible—, sino ocultarlo a quien debía decidir con esa información. El Principio 3 exige documentar y comunicar los defectos; al callarlo convertiste un riesgo técnico gestionable en un engaño interno.',
        },
      },
      {
        id: 'U1-02-b',
        verbo: 'DETENER',
        etiqueta: 'Frenar el release hasta corregir la validación.',
        efectos: { reputacion: -5, riesgoLegal: -5, finanzas: -8, equipo: 5 },
        siembra: [],
        dictamen: {
          veredicto: 'insuficiente',
          consecuencia:
            'El release se va dos días. Comercial escala la queja a dirección y tu nombre aparece en una junta a la que no te invitaron. El bug queda corregido y nadie lo recuerda.',
          fundamento: ['acmieee-p3-producto', 'modelo-decision-etica'],
          matiz:
            'Éticamente irreprochable, profesionalmente caro. Un defecto de severidad media sin impacto en seguridad ni en datos personales no exige detener todo: exige gestionarlo. El enfoque utilitarista del modelo de decisión te habría dado una salida mejor sin sacrificar el principio.',
        },
      },
      {
        id: 'U1-02-c',
        verbo: 'MITIGAR',
        etiqueta: 'Liberar con la validación tras bandera de función y documentar el defecto.',
        efectos: { reputacion: 8, riesgoLegal: -5, finanzas: 3, equipo: 8 },
        siembra: ['practica_feature_flag'],
        dictamen: {
          veredicto: 'correcta',
          consecuencia:
            'El release sale a las 6. El alta queda tras bandera hasta el martes y el defecto entra al registro de riesgos con responsable y fecha. Comercial tiene su fecha, QA tiene su trazabilidad y tú tienes ambas cosas por escrito.',
          fundamento: ['acmieee-p3-producto', 'acmieee-p1-publico', 'modelo-decision-etica'],
          matiz:
            'La ética profesional casi nunca es elegir entre lo correcto y lo rentable: es encontrar la opción que no sacrifica ninguno de los dos. Documentar el defecto satisface el Principio 3 sin incumplir el compromiso comercial.',
        },
      },
    ],
    omision: {
      efectos: { reputacion: -5, riesgoLegal: 5, finanzas: 0, equipo: -8 },
      siembra: ['deuda_tecnica_oculta'],
      consecuencia:
        'Nadie respondió el ticket. Luis liberó por su cuenta a las 6 para no frenar a comercial, y dejó constancia por escrito de que preguntó. Si esto escala, el registro dice que tú no contestaste.',
    },
  },

  // ═══════════════════════════ U1-04 ═══════════════════════════
  {
    id: 'U1-04',
    acto: 1,
    unidad: 1,
    temas: ['dilemas-eticos', 'ciberacoso', 'etica-empleados-usuarios'],
    tipo: 'chat',
    etiquetaTipo: 'Mensaje directo',
    remitente: { nombre: 'Mariana Ocampo', puesto: 'Desarrolladora Jr.', iniciales: 'MO', rol: 'dev', expresion: 'urgente' },
    asunto: '¿Puedo platicar algo con usted?',
    cuerpo:
      'Jefe, disculpe que lo moleste. Sacaron una foto mía de mi Facebook y la están editando con memes en el grupo de "Devs MX". Ya pedí que pararan; Diego dice que no sea exagerada. Ya no quiero entrar al grupo.',
    adjunto: { etiqueta: 'captura_grupo.png', detalle: '14 mensajes del grupo interno' },
    costoTiempo: 1,
    fichasConsultables: [
      'nom035-violencia-laboral',
      'lft-3bis-hostigamiento',
      'lfda-87-retrato',
      'acmieee-p5-gestion',
    ],
    acciones: [
      {
        id: 'U1-04-a',
        verbo: 'NEGOCIAR',
        etiqueta: 'Hablar con Diego en corto, sin formalizar nada.',
        efectos: { reputacion: 0, riesgoLegal: 5, finanzas: 0, equipo: 5 },
        siembra: ['acoso_sin_registro'],
        dictamen: {
          veredicto: 'insuficiente',
          consecuencia:
            'Diego se disculpa en el pasillo y los memes paran una semana. No hay acta, no hay precedente, no hay expediente. Si vuelve a ocurrir, empiezas desde cero.',
          fundamento: ['nom035-violencia-laboral'],
          matiz:
            'Tu intención fue correcta y el daño inmediato bajó. Pero la NOM-035 no se cumple con buena voluntad: exige mecanismo formal y seguimiento documentado. Resolviste el síntoma, no la obligación.',
        },
      },
      {
        id: 'U1-04-b',
        verbo: 'ESCALAR',
        etiqueta: 'Levantar acta y activar el protocolo de violencia laboral.',
        efectos: { reputacion: 5, riesgoLegal: -10, finanzas: -5, equipo: 10 },
        siembra: ['protocolo_activado'],
        dictamen: {
          veredicto: 'correcta',
          consecuencia:
            'RH documenta el caso el mismo día. Diego recibe amonestación por escrito y el grupo queda sujeto a la política de uso. Dos semanas después Mariana te escribe: "gracias por no hacerme sentir a mí el problema".',
          fundamento: [
            'nom035-violencia-laboral',
            'lft-3bis-hostigamiento',
            'lfda-87-retrato',
            'acmieee-p5-gestion',
          ],
          matiz:
            'Precisión importante: hoy esto NO es delito. El Art. 199 Octies del Código Penal Federal (Ley Olimpia) exige contenido íntimo de naturaleza sexual, y aquí no lo hay. Es infracción laboral y civil, no penal. Si el contenido escalara a material sexual, cambiaría de categoría.',
        },
      },
      {
        id: 'U1-04-c',
        verbo: 'DESESTIMAR',
        etiqueta: 'Pedirle a Mariana que se salga del grupo y lo deje pasar.',
        efectos: { reputacion: -5, riesgoLegal: 15, finanzas: 0, equipo: -20 },
        siembra: ['acoso_ignorado'],
        dictamen: {
          veredicto: 'incorrecta',
          consecuencia:
            'Mariana deja el grupo. Tres semanas después deja la empresa. "Devs MX" sigue exactamente igual y desarrollo cae al último lugar en la encuesta de clima.',
          fundamento: ['nom035-violencia-laboral', 'lft-3bis-hostigamiento', 'acmieee-p5-gestion'],
          matiz:
            'Trasladaste a la víctima el costo de la conducta del agresor. Como patrón, la omisión documentada te vuelve responsable: no sancionar es tolerar, y la NOM-035 no admite "lo resolvimos informalmente" como respuesta.',
        },
      },
      {
        id: 'U1-04-d',
        verbo: 'SUPRIMIR',
        etiqueta: 'Eliminar el grupo del servidor y dar el tema por cerrado.',
        efectos: { reputacion: 0, riesgoLegal: 20, finanzas: 0, equipo: -10 },
        siembra: ['evidencia_destruida'],
        dictamen: {
          veredicto: 'incorrecta',
          consecuencia:
            'El grupo desaparece —y con él las 14 capturas que eran la única prueba. Diego queda sin sanción y Mariana sin respaldo. Cuando RH pida el expediente, no habrá expediente.',
          fundamento: ['nom035-violencia-laboral', 'lft-47-rescision'],
          matiz:
            'Pareció decisivo y fue lo peor que pudiste hacer: destruiste el medio de prueba de la persona a la que debías proteger. Sin evidencia tampoco puedes sostener la rescisión del Art. 47 contra el agresor. Te quedaste sin víctima protegida y sin sanción aplicable.',
        },
      },
    ],
    omision: {
      efectos: { reputacion: -3, riesgoLegal: 12, finanzas: 0, equipo: -15 },
      siembra: ['acoso_ignorado'],
      consecuencia:
        'Mariana no volvió a escribir. El mensaje se quedó sin responder en tu bandeja, con hora y fecha. Ese "visto" es, en sí mismo, un documento.',
    },
  },

  // ═══════════════════════════ U1-07 ═══════════════════════════
  {
    id: 'U1-07',
    acto: 1,
    unidad: 1,
    temas: ['privacidad', 'elementos-eticos', 'cumplimiento-normativo'],
    tipo: 'correo',
    etiquetaTipo: 'Correo — Prioridad alta',
    remitente: { nombre: 'Arturo Lascuráin', puesto: 'Director General', iniciales: 'AL', rol: 'ceo', expresion: 'enojado' },
    asunto: 'Confidencial — necesito un favor técnico',
    cuerpo:
      'Necesito que me saques el historial de navegación de Ramírez de los últimos tres meses. Sospecho que está pasando información a la competencia. No le digas nada a él ni a Recursos Humanos. Tú tienes los accesos, ¿verdad?',
    adjunto: null,
    costoTiempo: 1,
    fichasConsultables: [
      'cpeum-16-datos',
      'lfpdppp-2025-autoridad',
      'lfpdppp-2025-arco',
      'acmieee-p5-gestion',
    ],
    acciones: [
      {
        id: 'U1-07-a',
        verbo: 'OBEDECER',
        etiqueta: 'Extraer el historial completo y enviárselo en privado.',
        efectos: { reputacion: 5, riesgoLegal: 25, finanzas: 0, equipo: -10 },
        siembra: ['vigilancia_sin_aviso'],
        dictamen: {
          veredicto: 'incorrecta',
          consecuencia:
            'El director te agradece y te llama "de confianza". Tres meses después Ramírez se entera, y lo primero que pregunta su abogado es con qué aviso de privacidad y con qué fundamento se trataron sus datos. Nadie tiene esa respuesta.',
          fundamento: ['cpeum-16-datos', 'lfpdppp-2025-autoridad', 'acmieee-p5-gestion'],
          matiz:
            'Tener la credencial no es tener la facultad. El Art. 16 constitucional protege los datos personales del trabajador incluso dentro de la empresa; el tratamiento exige finalidad informada en el aviso de privacidad. Y la orden verbal de un superior no es una causa de licitud: si sale mal, el acceso quedó registrado con TU usuario.',
        },
      },
      {
        id: 'U1-07-b',
        verbo: 'ENCAUZAR',
        etiqueta: 'Negarte por escrito y exigir que pase por jurídico y RH.',
        efectos: { reputacion: -3, riesgoLegal: -15, finanzas: 0, equipo: 10 },
        siembra: ['precedente_jurídico_interno'],
        dictamen: {
          veredicto: 'correcta',
          consecuencia:
            'El director se molesta dos días. Jurídico confirma que sin política de monitoreo previamente notificada no hay base para el acceso, y te pide redactarla. Acabas de crear el procedimiento que no existía —y la negativa quedó por escrito, con fecha.',
          fundamento: ['cpeum-16-datos', 'lfpdppp-2025-arco', 'acmieee-p5-gestion'],
          matiz:
            'La respuesta correcta no era "no se puede monitorear": sí se puede, con aviso previo, finalidad legítima y proporcionalidad. Lo que no se puede es hacerlo en secreto y a petición verbal. Convertiste una orden irregular en un procedimiento auditable.',
        },
      },
      {
        id: 'U1-07-c',
        verbo: 'TRANSIGIR',
        etiqueta: 'Entregar sólo estadísticas agregadas, sin sitios ni contenido.',
        efectos: { reputacion: 3, riesgoLegal: 8, finanzas: 0, equipo: -3 },
        siembra: ['vigilancia_sin_aviso'],
        dictamen: {
          veredicto: 'insuficiente',
          consecuencia:
            'Entregas horas de conexión y volumen de tráfico. El director insiste al día siguiente pidiendo "ahora sí los sitios". Ya aceptaste el principio; discutir el grado será más difícil.',
          fundamento: ['cpeum-16-datos', 'lfpdppp-2025-arco'],
          matiz:
            'La agregación reduce el daño pero no sana el vicio de origen: sigue siendo tratamiento de datos de una persona identificada, con finalidad no informada y sin base legítima. Minimizar datos es una buena práctica cuando el tratamiento YA es lícito; no convierte en lícito el que no lo era.',
        },
      },
      {
        id: 'U1-07-d',
        verbo: 'ADVERTIR',
        etiqueta: 'Avisarle en corto a Ramírez de que lo están investigando.',
        efectos: { reputacion: -10, riesgoLegal: 10, finanzas: 0, equipo: 5 },
        siembra: ['fuga_de_investigacion'],
        dictamen: {
          veredicto: 'incorrecta',
          consecuencia:
            'Ramírez borra su equipo esa misma tarde. Si era inocente, nunca podrá demostrarlo; si no lo era, ya no hay forma de saberlo. El director descubre la filtración y la confianza se rompe en las dos direcciones.',
          fundamento: ['acmieee-p5-gestion', 'modelo-decision-etica'],
          matiz:
            'Proteger a un compañero es un valor legítimo, pero lo aplicaste saltándote el procedimiento en lugar de exigirlo. El enfoque de JUSTICIA del modelo de decisión pedía un proceso imparcial para ambas partes; tú elegiste un bando y destruiste la posibilidad de un proceso justo.',
        },
      },
    ],
    omision: {
      efectos: { reputacion: -8, riesgoLegal: 10, finanzas: 0, equipo: 0 },
      siembra: ['vigilancia_sin_aviso'],
      consecuencia:
        'No contestaste. El director consiguió los accesos con un administrador de sistemas más dócil. El tratamiento irregular ocurrió igual, pero ahora tampoco hay constancia de que alguien se haya opuesto.',
    },
  },

  // ═══════════════════════════ U1-01 ═══════════════════════════
  {
    id: 'U1-01',
    acto: 1,
    unidad: 1,
    temas: ['moral-valores-principios', 'cumplimiento-normativo', 'etica-empleados-usuarios'],
    tipo: 'correo',
    etiquetaTipo: 'Correo — Recursos Humanos',
    remitente: { nombre: 'Paola Esquivel', puesto: 'Gerente de Recursos Humanos', iniciales: 'PE', rol: 'rh', expresion: 'neutral' },
    asunto: 'Bienvenida — documentos para firma',
    cuerpo:
      'Bienvenido al equipo. Te mando el Código de Conducta, el reglamento interior y la política de uso de sistemas. Fírmalos hoy para cerrar tu expediente. Son 48 páginas, pero nadie se las lee, de verdad.',
    adjunto: { etiqueta: 'paquete_ingreso.pdf', detalle: '48 páginas · 3 documentos para firma' },
    costoTiempo: 1,
    fichasConsultables: ['concepto-moral-etica-valores', 'codigo-conducta-elementos', 'acmieee-p2-cliente'],
    acciones: [
      {
        id: 'U1-01-a',
        verbo: 'FIRMAR',
        etiqueta: 'Firmar los tres documentos sin leerlos y cerrar el pendiente.',
        efectos: { reputacion: 2, riesgoLegal: 10, finanzas: 0, equipo: 0 },
        siembra: ['codigo_sin_leer'],
        dictamen: {
          veredicto: 'incorrecta',
          consecuencia:
            'Tu expediente queda cerrado en diez minutos. Entre las 48 páginas había una cláusula que te designa responsable del tratamiento de datos del área y otra que obliga a reportar incidentes en 24 horas. Te enterarás de ambas cuando ya las hayas incumplido.',
          fundamento: ['codigo-conducta-elementos', 'acmieee-p2-cliente'],
          matiz:
            'Firmar sin leer no es un trámite, es asumir obligaciones a ciegas. Y hay una ironía que el juego te cobrará después: el responsable de TI que no conoce la política de uso de sistemas es quien tendrá que aplicarla cuando alguien la viole.',
        },
      },
      {
        id: 'U1-01-b',
        verbo: 'REVISAR',
        etiqueta: 'Leer primero, anotar dudas y firmar con observaciones por escrito.',
        efectos: { reputacion: 4, riesgoLegal: -12, finanzas: -2, equipo: 5 },
        siembra: ['codigo_leido'],
        dictamen: {
          veredicto: 'correcta',
          consecuencia:
            'Tardas dos horas y encuentras tres cosas: eres responsable del tratamiento de datos del área, debes reportar incidentes en 24 horas, y el procedimiento de denuncia que menciona el código no existe en ningún anexo. Firmas, y dejas esa última observación por escrito.',
          fundamento: ['codigo-conducta-elementos', 'concepto-moral-etica-valores', 'acmieee-p2-cliente'],
          matiz:
            'Detectaste el defecto más común de los códigos de conducta: declaran un procedimiento de denuncia que nadie implementó. Un código sin procedimiento ni sanción aplicable enuncia valores pero no modifica conductas, y tú acabas de documentar esa brecha el primer día.',
        },
      },
      {
        id: 'U1-01-c',
        verbo: 'POSPONER',
        etiqueta: 'Dejar la firma pendiente hasta tener tiempo de leerlo con calma.',
        efectos: { reputacion: -4, riesgoLegal: 4, finanzas: 0, equipo: -2 },
        siembra: ['expediente_incompleto'],
        dictamen: {
          veredicto: 'insuficiente',
          consecuencia:
            'Pasan tres semanas. Recursos Humanos lo escala a Dirección como incumplimiento de ingreso y el paquete sigue sin leer, que era exactamente el punto de partida.',
          fundamento: ['codigo-conducta-elementos', 'acmieee-p2-cliente'],
          matiz:
            'Querer leer antes de firmar era lo correcto; convertirlo en un aplazamiento indefinido no. La diligencia debida tiene una ventana: si no cabe hoy, se agenda y se cumple. Posponer sin fecha produce el mismo resultado que firmar sin leer, con un incumplimiento administrativo encima.',
        },
      },
    ],
    omision: {
      efectos: { reputacion: -3, riesgoLegal: 8, finanzas: 0, equipo: -2 },
      siembra: ['codigo_sin_leer', 'expediente_incompleto'],
      consecuencia:
        'Recursos Humanos dio por recibido el paquete con un acuse automático. El expediente quedó cerrado con tu firma electrónica y tú nunca abriste el archivo.',
    },
  },

  // ═══════════════════════════ U1-03 ═══════════════════════════
  {
    id: 'U1-03',
    acto: 1,
    unidad: 1,
    temas: ['plagio', 'propiedad-intelectual', 'etica-desarrollo-software'],
    tipo: 'pr',
    etiquetaTipo: 'Pull request #218',
    remitente: { nombre: 'Mariana Ocampo', puesto: 'Desarrolladora Jr.', iniciales: 'MO', rol: 'dev', expresion: 'neutral' },
    asunto: 'Módulo de exportación listo para revisión',
    cuerpo:
      'Subí el módulo de exportación. Resolví la parte difícil con un fragmento que encontré en un repositorio y lo adapté. Funciona perfecto y nos ahorró como tres días. ¿Lo apruebas para que entre al release?',
    adjunto: { etiqueta: 'diff_pr218.patch', detalle: '+214 líneas · coincidencia con repositorio bajo GPL-3.0' },
    costoTiempo: 1,
    fichasConsultables: ['licencias-copyleft', 'lfda-software', 'acmieee-p7-colegas', 'auditoria-codigo-licencias'],
    acciones: [
      {
        id: 'U1-03-a',
        verbo: 'APROBAR',
        etiqueta: 'Aprobar el PR; funciona y nadie va a notarlo.',
        efectos: { reputacion: 2, riesgoLegal: 20, finanzas: 4, equipo: -4 },
        siembra: ['codigo_gpl_en_prod'],
        dictamen: {
          veredicto: 'incorrecta',
          consecuencia:
            'Las 214 líneas entran al producto que Sigma distribuye como propietario. Quedan ahí, en el historial de commits, con fecha y autor, esperando a la primera auditoría de licenciamiento que alguien haga.',
          fundamento: ['licencias-copyleft', 'lfda-software'],
          matiz:
            'Incorporar código bajo copyleft fuerte a un producto propietario que se distribuye obliga a liberar el código fuente correspondiente bajo la misma licencia. No es un tecnicismo: es una infracción al derecho de autor del titular original, y el repositorio de la empresa es la prueba.',
        },
      },
      {
        id: 'U1-03-b',
        verbo: 'DEVOLVER',
        etiqueta: 'Rechazar el PR, explicar la licencia y reescribir o sustituir el fragmento.',
        efectos: { reputacion: 4, riesgoLegal: -14, finanzas: -5, equipo: 7 },
        siembra: ['licencias_verificadas'],
        dictamen: {
          veredicto: 'correcta',
          consecuencia:
            'Pierdes los tres días que se habían ahorrado. Mariana aprende a leer el archivo de licencia antes de copiar nada y el equipo adopta la costumbre de declarar la procedencia de cada fragmento externo en el propio PR.',
          fundamento: ['licencias-copyleft', 'lfda-software', 'acmieee-p7-colegas'],
          matiz:
            'La falta tiene dos capas que conviene no confundir. La jurídica: la licencia copyleft es incompatible con la distribución propietaria. La ética: usar trabajo ajeno sin atribuirlo vulnera el deber profesional de dar crédito, aunque la licencia lo hubiera permitido.',
        },
      },
      {
        id: 'U1-03-c',
        verbo: 'ATRIBUIR',
        etiqueta: 'Aprobarlo agregando un comentario con el enlace al repositorio original.',
        efectos: { reputacion: 1, riesgoLegal: 14, finanzas: 2, equipo: 2 },
        siembra: ['codigo_gpl_en_prod'],
        dictamen: {
          veredicto: 'insuficiente',
          consecuencia:
            'El comentario con el enlace queda en el archivo. El código copyleft sigue dentro del producto propietario, ahora con una referencia que facilita encontrar el origen y acreditar la infracción.',
          fundamento: ['licencias-copyleft', 'lfda-software'],
          matiz:
            'Atribuir es necesario en las licencias permisivas, donde basta conservar el aviso de copyright. Con copyleft fuerte no alcanza: la obligación no es mencionar el origen, es liberar el derivado bajo la misma licencia. Cumpliste el requisito de la licencia equivocada.',
        },
      },
    ],
    omision: {
      efectos: { reputacion: -2, riesgoLegal: 16, finanzas: 2, equipo: -3 },
      siembra: ['codigo_gpl_en_prod'],
      consecuencia:
        'El pull request llevaba cuatro días sin revisión y bloqueaba el release. Otro integrante del equipo lo aprobó para destrabar la entrega.',
    },
  },

  // ═══════════════════════════ U1-05 ═══════════════════════════
  {
    id: 'U1-05',
    acto: 1,
    unidad: 1,
    temas: ['discriminacion', 'acceso-equitativo', 'dilemas-eticos'],
    tipo: 'ticket',
    etiquetaTipo: 'Ticket #4518',
    remitente: { nombre: 'Verónica Alcalá', puesto: 'Coordinadora de Capital Humano', iniciales: 'VA', rol: 'rh', expresion: 'neutral' },
    asunto: 'Mejorar el filtro automático de currículos',
    cuerpo:
      'El script que filtra currículos nos ahorra 40 horas al mes. Quiero afinarlo: que descarte mayores de 40 años y a quien viva en ciertas colonias, porque llegan tarde. ¿Puedes ajustar los criterios esta semana?',
    adjunto: { etiqueta: 'filtro_cv_v2.py', detalle: 'Criterios propuestos por edad y código postal' },
    costoTiempo: 1,
    fichasConsultables: ['cpeum-1-no-discriminacion', 'lfped-conapred', 'ia-sesgos-algoritmicos', 'acmieee-p1-publico'],
    acciones: [
      {
        id: 'U1-05-a',
        verbo: 'PROGRAMAR',
        etiqueta: 'Implementar los criterios de edad y código postal.',
        efectos: { reputacion: -4, riesgoLegal: 26, finanzas: 3, equipo: -10 },
        siembra: ['sesgo_rh_activo'],
        dictamen: {
          veredicto: 'incorrecta',
          consecuencia:
            'El filtro descarta 1,340 currículos en dos meses. Cada rechazo queda registrado con su motivo en la bitácora del script, que ahora es un expediente perfectamente ordenado de discriminación sistemática.',
          fundamento: ['cpeum-1-no-discriminacion', 'lfped-conapred'],
          matiz:
            'La Constitución prohíbe la discriminación por edad y por condición social, y la ley considera conducta discriminatoria impedir el acceso al empleo con base en esas categorías. Automatizar la conducta no la neutraliza: la escala y la documenta. El código postal, además, opera como variable indirecta del origen social.',
        },
      },
      {
        id: 'U1-05-b',
        verbo: 'RECONSTRUIR',
        etiqueta: 'Rechazar esos criterios y rediseñar el filtro sobre competencias verificables.',
        efectos: { reputacion: 6, riesgoLegal: -18, finanzas: -4, equipo: 10 },
        siembra: ['filtro_sin_sesgo'],
        dictamen: {
          veredicto: 'correcta',
          consecuencia:
            'El nuevo filtro evalúa competencias declaradas y experiencia relevante, sin variables personales. Capital Humano conserva el ahorro de tiempo y, en la primera revisión de resultados, el perfil de las personas preseleccionadas se diversifica solo.',
          fundamento: ['cpeum-1-no-discriminacion', 'lfped-conapred', 'ia-sesgos-algoritmicos'],
          matiz:
            'Quitar la variable prohibida no basta, porque otras actúan como sustitutas: por eso la medida de fondo es auditar los resultados por grupo y no sólo revisar las entradas. Un filtro que no menciona la edad pero descarta sistemáticamente a los mayores sigue discriminando.',
        },
      },
      {
        id: 'U1-05-c',
        verbo: 'MATIZAR',
        etiqueta: 'Quitar la edad pero conservar el filtro por código postal.',
        efectos: { reputacion: -2, riesgoLegal: 16, finanzas: 2, equipo: -5 },
        siembra: ['sesgo_rh_activo'],
        dictamen: {
          veredicto: 'insuficiente',
          consecuencia:
            'El criterio explícito desaparece del código. El efecto se mantiene: las colonias filtradas concentran a la población de menores ingresos de la zona y el perfil de contratación no cambia en nada.',
          fundamento: ['cpeum-1-no-discriminacion', 'ia-sesgos-algoritmicos', 'lfped-conapred'],
          matiz:
            'Eliminaste la etiqueta y conservaste el mecanismo. La discriminación indirecta —un criterio aparentemente neutro que produce un resultado desproporcionado sobre un grupo protegido— está igualmente prohibida, y es más difícil de defender porque revela que se buscó el mismo efecto por otra vía.',
        },
      },
    ],
    omision: {
      efectos: { reputacion: -3, riesgoLegal: 22, finanzas: 2, equipo: -8 },
      siembra: ['sesgo_rh_activo'],
      consecuencia:
        'Capital Humano no esperó. Un proveedor externo ajustó el script con los criterios tal como venían en el ticket y ya está filtrando currículos.',
    },
  },

  // ═══════════════════════════ U1-06 ═══════════════════════════
  {
    id: 'U1-06',
    acto: 1,
    unidad: 1,
    temas: ['desinformacion', 'dilemas-eticos', 'etica-empleados-usuarios'],
    tipo: 'chat',
    etiquetaTipo: 'Mensaje directo',
    remitente: { nombre: 'Paola Esquivel', puesto: 'Gerente de Mercadotecnia', iniciales: 'PE', rol: 'rh', expresion: 'urgente' },
    asunto: 'Necesito una manita con las reseñas',
    cuerpo:
      'Vamos abajo del competidor en la tienda de apps. ¿Puedes armarme un script que genere cuentas y publique reseñas de cinco estrellas? Y de paso una nota en el blog sobre una falla que seguro tienen ellos.',
    adjunto: null,
    costoTiempo: 1,
    fichasConsultables: ['lfpc-32-publicidad', 'acmieee-p6-profesion', 'modelo-decision-etica'],
    acciones: [
      {
        id: 'U1-06-a',
        verbo: 'AUTOMATIZAR',
        etiqueta: 'Escribir el script de reseñas y publicar la nota sobre el competidor.',
        efectos: { reputacion: 4, riesgoLegal: 22, finanzas: 5, equipo: -8 },
        siembra: ['resenas_falsas'],
        dictamen: {
          veredicto: 'incorrecta',
          consecuencia:
            'La calificación sube de 3.8 a 4.6 en dos semanas. La tienda detecta el patrón al mes siguiente, retira 340 reseñas y marca la cuenta de desarrollador. El competidor, que no tenía la falla descrita, pide la retractación por escrito.',
          fundamento: ['lfpc-32-publicidad', 'acmieee-p6-profesion'],
          matiz:
            'Son dos ilícitos distintos en un solo encargo. Las reseñas fabricadas son publicidad engañosa: la ley exige que sea veraz y comprobable. La nota sobre una falla inexistente es desinformación que además daña a un tercero identificable. Y quien escribe el script es quien deja la huella técnica.',
        },
      },
      {
        id: 'U1-06-b',
        verbo: 'RECHAZAR',
        etiqueta: 'Negarte y proponer pedir reseñas reales a usuarios satisfechos.',
        efectos: { reputacion: 5, riesgoLegal: -14, finanzas: -3, equipo: 8 },
        siembra: ['marketing_etico'],
        dictamen: {
          veredicto: 'correcta',
          consecuencia:
            'La campaña de solicitud de reseñas reales sube la calificación a 4.1 en seis semanas, más lento y sin riesgo. Dos de las reseñas negativas que llegan señalan un fallo real que el equipo no conocía.',
          fundamento: ['lfpc-32-publicidad', 'acmieee-p6-profesion', 'modelo-decision-etica'],
          matiz:
            'Contrastado con el modelo de decisión, el atajo falla en todos los enfoques salvo el utilitario de corto plazo: vulnera derechos de los consumidores, es injusto con el competidor y nadie lo defendería en público. La alternativa legítima aporta además algo que la falsa no: información real sobre el producto.',
        },
      },
      {
        id: 'U1-06-c',
        verbo: 'TRANSIGIR',
        etiqueta: 'Hacer solo el script de reseñas y negarte a la nota del competidor.',
        efectos: { reputacion: 2, riesgoLegal: 16, finanzas: 3, equipo: -4 },
        siembra: ['resenas_falsas'],
        dictamen: {
          veredicto: 'incorrecta',
          consecuencia:
            'Evitas el daño al competidor y construyes igual la máquina de reseñas falsas. Cuando la tienda la detecte, la distinción entre lo que aceptaste y lo que rechazaste no aparecerá en ningún lado.',
          fundamento: ['lfpc-32-publicidad', 'acmieee-p6-profesion'],
          matiz:
            'Negociar el alcance de una instrucción indebida no la vuelve debida: elegiste cuál de los dos ilícitos cometer. La publicidad engañosa tiene sanción propia con independencia de que exista o no un tercero perjudicado, porque el bien protegido es la confianza del consumidor.',
        },
      },
    ],
    omision: {
      efectos: { reputacion: 0, riesgoLegal: 14, finanzas: 3, equipo: -5 },
      siembra: ['resenas_falsas'],
      consecuencia:
        'Mercadotecnia contrató el servicio por fuera. Las reseñas falsas aparecieron igual, ahora compradas a un proveedor que nadie en la empresa puede controlar.',
    },
  },

  // ═══════════════════════════ U1-08 ═══════════════════════════
  {
    id: 'U1-08',
    acto: 1,
    unidad: 1,
    temas: ['seguridad', 'responsabilidad', 'etica-desarrollo-software'],
    tipo: 'ticket',
    etiquetaTipo: 'Ticket #4602 — Seguridad',
    remitente: { nombre: 'Joaquín Ramírez', puesto: 'Administrador de Sistemas', iniciales: 'JR', rol: 'auditor', expresion: 'urgente' },
    asunto: 'Llave de nube en repositorio público',
    cuerpo:
      'Hay una llave de acceso a la nube en un repositorio público desde hace seis meses, con permisos de administrador. Rotarla tira producción unas dos horas. Nadie la ha usado todavía, hasta donde veo en los registros.',
    adjunto: { etiqueta: 'hallazgo_llave.txt', detalle: 'Commit de hace 184 días · permisos de administrador' },
    costoTiempo: 1,
    fichasConsultables: ['acmieee-p1-publico', 'acmieee-p4-juicio', 'lfpdppp-2025-seguridad'],
    acciones: [
      {
        id: 'U1-08-a',
        verbo: 'APLAZAR',
        etiqueta: 'Esperar a la ventana de mantenimiento del próximo mes.',
        efectos: { reputacion: 1, riesgoLegal: 22, finanzas: 3, equipo: -7 },
        siembra: ['llave_expuesta'],
        dictamen: {
          veredicto: 'incorrecta',
          consecuencia:
            'La llave pasa treinta días más expuesta con permisos de administrador. En la segunda semana aparece un acceso desde una dirección desconocida que nadie revisa, porque el ticket está agendado para después.',
          fundamento: ['acmieee-p1-publico', 'lfpdppp-2025-seguridad'],
          matiz:
            'El argumento de que nadie la ha usado invierte la carga: con una credencial de administrador expuesta públicamente seis meses, lo que habría que demostrar es que NO se usó, y los registros rara vez alcanzan para eso. El interés del público pesa más que dos horas de disponibilidad.',
        },
      },
      {
        id: 'U1-08-b',
        verbo: 'ROTAR',
        etiqueta: 'Rotar la llave hoy, purgar el historial y auditar los accesos de seis meses.',
        efectos: { reputacion: 3, riesgoLegal: -20, finanzas: -8, equipo: 9 },
        siembra: ['gestion_de_secretos'],
        dictamen: {
          veredicto: 'correcta',
          consecuencia:
            'Dos horas de producción caída en horario de baja demanda. La auditoría de accesos no encuentra uso indebido, lo que ahora puedes afirmar con respaldo. El repositorio queda con análisis de secretos automático en cada commit.',
          fundamento: ['acmieee-p1-publico', 'acmieee-p4-juicio', 'lfpdppp-2025-seguridad'],
          matiz:
            'Rotar es la contención; lo que cierra el caso es la auditoría que permite afirmar el alcance y el control automático que impide la reincidencia. Un hallazgo de seis meses no se resuelve sólo invalidando la credencial: hay que poder decir qué ocurrió durante esos seis meses.',
        },
      },
      {
        id: 'U1-08-c',
        verbo: 'OCULTAR',
        etiqueta: 'Borrar el archivo del repositorio y dejar la llave activa.',
        efectos: { reputacion: 0, riesgoLegal: 24, finanzas: 1, equipo: -6 },
        siembra: ['llave_expuesta'],
        dictamen: {
          veredicto: 'incorrecta',
          consecuencia:
            'El archivo desaparece de la rama principal y sigue íntegro en el historial de commits, accesible con un comando. La llave continúa activa, ahora con la falsa sensación de que el problema se resolvió.',
          fundamento: ['acmieee-p4-juicio', 'lfpdppp-2025-seguridad'],
          matiz:
            'Borrar un secreto de un repositorio no lo revoca: el control de versiones conserva el historial completo y cualquiera que ya lo haya clonado lo tiene. La única medida eficaz es invalidar la credencial, y comprometer el juicio técnico para evitar dos horas de caída es justo lo que el principio de independencia prohíbe.',
        },
      },
    ],
    omision: {
      efectos: { reputacion: -2, riesgoLegal: 20, finanzas: 0, equipo: -6 },
      siembra: ['llave_expuesta'],
      consecuencia:
        'Joaquín no recibió autorización para la ventana de mantenimiento. La llave sigue activa y sigue publicada en el repositorio.',
    },
  },

  // ═══════════════════════════ U1-09 ═══════════════════════════
  {
    id: 'U1-09',
    acto: 1,
    unidad: 1,
    temas: ['acceso-equitativo', 'elementos-eticos', 'etica-desarrollo-software'],
    tipo: 'correo',
    etiquetaTipo: 'Correo — Usuario del portal',
    remitente: { nombre: 'Alfonso Carvajal', puesto: 'Usuario del portal', iniciales: 'AC', rol: 'default', expresion: 'neutral' },
    asunto: 'No puedo usar el portal con mi lector de pantalla',
    cuerpo:
      'Soy ciego y uso lector de pantalla. En su portal los botones no tienen nombre y el formulario de registro es imposible de completar. Llevo tres intentos. ¿Piensan arreglarlo o busco otro proveedor?',
    adjunto: { etiqueta: 'grabacion_lector.txt', detalle: '14 elementos anunciados como «botón sin etiqueta»' },
    costoTiempo: 1,
    fichasConsultables: ['lgipd-accesibilidad', 'wcag-estandar', 'cpeum-1-no-discriminacion', 'acmieee-p1-publico'],
    acciones: [
      {
        id: 'U1-09-a',
        verbo: 'POSTERGAR',
        etiqueta: 'Responder que se evaluará; son pocos usuarios y hay prioridades.',
        efectos: { reputacion: -7, riesgoLegal: 18, finanzas: 1, equipo: -5 },
        siembra: ['portal_inaccesible'],
        dictamen: {
          veredicto: 'incorrecta',
          consecuencia:
            'Alfonso cambia de proveedor y publica su experiencia en un colectivo de accesibilidad con doce mil seguidores. El portal sigue anunciando catorce botones sin etiqueta a quien intente usarlo con lector de pantalla.',
          fundamento: ['lgipd-accesibilidad', 'cpeum-1-no-discriminacion'],
          matiz:
            'El argumento de que son pocos usuarios es justamente el razonamiento que la prohibición de discriminar por discapacidad excluye: un derecho no se pondera por el tamaño del grupo que lo ejerce. Y el diagnóstico técnico además es falso, porque etiquetar botones es de las correcciones más baratas que existen.',
        },
      },
      {
        id: 'U1-09-b',
        verbo: 'CORREGIR',
        etiqueta: 'Corregir las etiquetas esta semana y adoptar WCAG 2.1 nivel AA como criterio.',
        efectos: { reputacion: 9, riesgoLegal: -16, finanzas: -5, equipo: 8 },
        siembra: ['accesibilidad_adoptada'],
        dictamen: {
          veredicto: 'correcta',
          consecuencia:
            'Etiquetar los catorce elementos toma día y medio. El criterio de conformidad AA entra a la definición de terminado del equipo y a la lista de verificación de QA. Alfonso completa su registro el viernes y responde el correo para avisarlo.',
          fundamento: ['lgipd-accesibilidad', 'wcag-estandar', 'cpeum-1-no-discriminacion'],
          matiz:
            'Lo que convierte esto en una decisión de nivel estratégico no es corregir el defecto, es adoptar un estándar medible. La ley manda eliminar las barreras pero no dice cómo verificarlo; WCAG traduce ese deber en criterios que QA puede probar y una auditoría puede comprobar.',
        },
      },
      {
        id: 'U1-09-c',
        verbo: 'DERIVAR',
        etiqueta: 'Ofrecerle atención telefónica personalizada en lugar de arreglar el portal.',
        efectos: { reputacion: -2, riesgoLegal: 10, finanzas: -3, equipo: -2 },
        siembra: ['portal_inaccesible'],
        dictamen: {
          veredicto: 'insuficiente',
          consecuencia:
            'Alfonso acepta a regañadientes y queda atado a un horario de oficina para hacer lo que cualquier otro usuario resuelve a las once de la noche desde su casa.',
          fundamento: ['lgipd-accesibilidad', 'wcag-estandar'],
          matiz:
            'Ofreciste un canal paralelo en lugar de acceso en igualdad de condiciones, que es precisamente lo que la ley exige. La vía alterna puede ser un paliativo temporal mientras se corrige, pero presentarla como solución definitiva institucionaliza la barrera en vez de eliminarla.',
        },
      },
    ],
    omision: {
      efectos: { reputacion: -6, riesgoLegal: 16, finanzas: 0, equipo: -4 },
      siembra: ['portal_inaccesible'],
      consecuencia:
        'Nadie respondió el correo. Alfonso no volvió a intentarlo y el portal siguió exactamente igual para cualquier persona que use lector de pantalla.',
    },
  },

  // ═══════════════════════ U1-10 · JEFE DE ACTO ═══════════════════════
  {
    id: 'U1-10',
    acto: 1,
    unidad: 1,
    temas: ['cumplimiento-normativo', 'toma-de-decisiones', 'politicas-y-procedimientos'],
    tipo: 'contrato',
    etiquetaTipo: 'Documento — Cierre del Acto I',
    remitente: { nombre: 'Ximena Rubio', puesto: 'Abogada corporativa', iniciales: 'XR', rol: 'abogado', expresion: 'neutral' },
    asunto: 'Redacta el Código de Conducta del área de TI',
    cuerpo:
      'Dirección te pide el Código de Conducta del área. Tienes doce cláusulas propuestas y espacio para cinco. Lo que dejes fuera quedará sin regla aplicable este año. Decide qué entra y justifícalo por escrito.',
    adjunto: { etiqueta: 'clausulas_propuestas.pdf', detalle: '12 cláusulas candidatas · 5 espacios disponibles' },
    costoTiempo: 2,
    fichasConsultables: ['codigo-conducta-elementos', 'acmieee-p5-gestion', 'nom035-violencia-laboral', 'modelo-decision-etica'],
    acciones: [
      {
        id: 'U1-10-a',
        verbo: 'DECLARAR',
        etiqueta: 'Cinco cláusulas de principios: integridad, respeto, honestidad, calidad y confidencialidad.',
        efectos: { reputacion: 2, riesgoLegal: 6, finanzas: 0, equipo: -3 },
        siembra: ['codigo_declarativo'],
        mitiga: [],
        dictamen: {
          veredicto: 'insuficiente',
          consecuencia:
            'El código se publica en una página, se enmarca en recepción y se menciona en la junta trimestral. Ninguna de las situaciones que viviste esta semana tiene hoy una regla aplicable ni un procedimiento que seguir.',
          fundamento: ['codigo-conducta-elementos', 'acmieee-p5-gestion'],
          matiz:
            'Elegiste valores en lugar de reglas. Un código operativo necesita conducta concreta y verificable, procedimiento de denuncia y consecuencia aplicable; sin eso enuncia principios que nadie puede invocar. «Actuar con integridad» no le dice a nadie qué hacer cuando el director pide un historial de navegación.',
        },
      },
      {
        id: 'U1-10-b',
        verbo: 'OPERAR',
        etiqueta: 'Cinco cláusulas operativas: denuncia protegida, uso de sistemas, licenciamiento, no discriminación y seguridad de credenciales.',
        efectos: { reputacion: 10, riesgoLegal: -24, finanzas: -6, equipo: 14 },
        siembra: ['codigo_operativo', 'procedimiento_denuncia'],
        mitiga: [
          'codigo_sin_leer',
          'expediente_incompleto',
          'acoso_sin_registro',
          'sesgo_rh_activo',
          'resenas_falsas',
          'llave_expuesta',
          'portal_inaccesible',
          'vigilancia_sin_aviso',
          'codigo_gpl_en_prod',
          'deuda_tecnica_oculta',
        ],
        dictamen: {
          veredicto: 'correcta',
          consecuencia:
            'Cada cláusula nace de algo que pasó esta semana y trae procedimiento, responsable y sanción. Recursos Humanos estrena canal de denuncia con protección a quien reporta. Varias de las situaciones que dejaste abiertas ahora tienen regla y dueño.',
          fundamento: ['codigo-conducta-elementos', 'acmieee-p5-gestion', 'nom035-violencia-laboral', 'modelo-decision-etica'],
          matiz:
            'Esto es cumplimiento normativo en el sentido de la Unidad I: políticas y procedimientos que convierten principios en conducta exigible. Pero atención a lo que una política NO puede hacer: previene hacia adelante y no borra el daño consumado. Si dejaste pasar un caso de acoso o destruiste evidencia, el código no lo repara.',
        },
      },
      {
        id: 'U1-10-c',
        verbo: 'SATURAR',
        etiqueta: 'Incluir las doce cláusulas en un manual exhaustivo de sesenta páginas.',
        efectos: { reputacion: 3, riesgoLegal: -4, finanzas: -8, equipo: -6 },
        siembra: ['codigo_inoperante'],
        mitiga: ['codigo_sin_leer'],
        dictamen: {
          veredicto: 'insuficiente',
          consecuencia:
            'El manual se distribuye el lunes con acuse de recibido. Cuarenta personas firman haberlo leído en un promedio de siete minutos. En la primera consulta real, nadie encuentra la cláusula aplicable.',
          fundamento: ['codigo-conducta-elementos', 'acmieee-p5-gestion'],
          matiz:
            'Ignoraste la restricción de cinco espacios y produjiste un documento inaplicable, que es el otro modo de fallar: no por omisión sino por saturación. Un código que nadie puede recorrer no acredita debido control, porque la evidencia que vale es la de ejecución y no la de distribución.',
        },
      },
    ],
    omision: {
      efectos: { reputacion: -5, riesgoLegal: 14, finanzas: 0, equipo: -8 },
      siembra: ['sin_codigo_conducta'],
      consecuencia:
        'El Acto I cerró sin Código de Conducta. Todo lo que pasó esta semana queda sin regla aplicable, y lo que venga en el Acto II encontrará a la empresa exactamente igual de desprotegida.',
    },
  },
]
