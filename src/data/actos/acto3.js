/**
 * ACTO III — «El incidente» · Unidad III
 * Delitos informáticos · 20 puntos de la rúbrica
 *
 * Cobertura: responsabilidad social y ambiental (RAEE, LGPGIR, NOM-161),
 * clasificación y tipificación de delitos informáticos (CPF 211 bis 1 al 7),
 * delitos contra el patrimonio (fraude, phishing, carding, ransomware),
 * delitos contra la propiedad intelectual, las TI como medio delictivo,
 * estatus de México ante el Convenio de Budapest, regulación internacional
 * de IA (Reglamento UE 2024/1689) y compliance penal (CNPP art. 421).
 */

export const ARTEFACTOS_ACTO3 = [
  // ═══════════════════════════ U3-01 ═══════════════════════════
  {
    id: 'U3-01',
    acto: 3,
    unidad: 3,
    temas: ['responsabilidad-ambiental', 'raee', 'cumplimiento-normativo'],
    tipo: 'correo',
    etiquetaTipo: 'Correo — Administración',
    remitente: { nombre: 'Verónica Alcalá', puesto: 'Coordinadora Administrativa', iniciales: 'VA', rol: 'rh', expresion: 'neutral' },
    asunto: 'Baja de 80 equipos del inventario',
    cuerpo:
      'Ya tenemos los 80 equipos viejos en el almacén. Un señor pasa los jueves y se los lleva gratis, dice que les saca las piezas. Así nos ahorramos el flete. ¿Autorizas que se los entregue mañana?',
    adjunto: { etiqueta: 'inventario_bajas.xlsx', detalle: '80 equipos: 52 laptops, 19 servidores, 9 impresoras' },
    costoTiempo: 1,
    fichasConsultables: ['lgpgir-raee', 'nom-161-plan-manejo', 'lfpdppp-2025-seguridad'],
    acciones: [
      {
        id: 'U3-01-a',
        verbo: 'ENTREGAR',
        etiqueta: 'Autorizar que el recolector informal se los lleve mañana.',
        efectos: { reputacion: -6, riesgoLegal: 20, finanzas: 4, equipo: -4 },
        siembra: ['raee_sin_plan_manejo'],
        dictamen: {
          veredicto: 'incorrecta',
          consecuencia:
            'Los 80 equipos salen sin manifiesto, sin destinatario autorizado y sin constancia. Dos meses después, PROFEPA inspecciona a un acopiador irregular y encuentra discos con el logotipo de Sigma.',
          fundamento: ['lgpgir-raee', 'nom-161-plan-manejo'],
          matiz:
            'Los residuos tecnológicos son residuos de manejo especial: no son chatarra ni basura común y deben entregarse a un prestador de servicios autorizado, con plan de manejo y trazabilidad documentada. La responsabilidad del generador no termina cuando el equipo sale del almacén, termina cuando puede acreditar su destino final.',
        },
      },
      {
        id: 'U3-01-b',
        verbo: 'FORMALIZAR',
        etiqueta: 'Contratar un gestor autorizado con plan de manejo y manifiestos.',
        efectos: { reputacion: 7, riesgoLegal: -16, finanzas: -8, equipo: 5 },
        siembra: ['plan_manejo_raee'],
        dictamen: {
          veredicto: 'correcta',
          consecuencia:
            'El gestor autorizado cobra el flete y emite manifiesto por cada lote, con certificado de destrucción y desglose de materiales recuperados. El expediente queda completo y sirve de precedente para las bajas futuras.',
          fundamento: ['lgpgir-raee', 'nom-161-plan-manejo'],
          matiz:
            'El plan de manejo no es un trámite ambiental aislado: es la prueba documental de que la empresa cumplió su responsabilidad como generador. Sin manifiestos, el día que esos equipos aparezcan en un tiradero no habrá manera de demostrar que se entregaron correctamente.',
        },
      },
      {
        id: 'U3-01-c',
        verbo: 'ALMACENAR',
        etiqueta: 'Dejarlos en el almacén hasta que haya presupuesto.',
        efectos: { reputacion: -2, riesgoLegal: 8, finanzas: 0, equipo: -3 },
        siembra: ['raee_acumulado'],
        dictamen: {
          veredicto: 'insuficiente',
          consecuencia:
            'Los equipos se quedan diez meses apilados junto al tablero eléctrico. Protección Civil levanta observación en la visita anual y los discos siguen ahí, con datos y sin borrar.',
          fundamento: ['lgpgir-raee', 'lfpdppp-2025-seguridad'],
          matiz:
            'Posponer evita el error de entregar mal, pero crea dos riesgos nuevos: el almacenamiento prolongado de residuos de manejo especial sin condiciones adecuadas, y la permanencia de datos personales en discos que ya nadie custodia. No decidir no es una posición neutra, sólo cambia el tipo de incumplimiento.',
        },
      },
    ],
    omision: {
      efectos: { reputacion: -5, riesgoLegal: 18, finanzas: 3, equipo: -3 },
      siembra: ['raee_sin_plan_manejo'],
      consecuencia:
        'Al no recibir respuesta, Administración entregó los 80 equipos al recolector del jueves y cerró la baja en el inventario.',
    },
  },

  // ═══════════════════════════ U3-02 ═══════════════════════════
  {
    id: 'U3-02',
    acto: 3,
    unidad: 3,
    temas: ['responsabilidad-social', 'raee', 'proteccion-datos'],
    tipo: 'ticket',
    etiquetaTipo: 'Ticket #6011',
    remitente: { nombre: 'Beto Cardona', puesto: 'Mesa de Ayuda', iniciales: 'BC', rol: 'qa', expresion: 'neutral' },
    asunto: 'Donación de 30 laptops a la secundaria',
    cuerpo:
      'Dirección quiere donar 30 laptops a una secundaria para la foto de responsabilidad social. Les di formato rápido y ya están listas. Solo les borré los archivos y vacié la papelera. ¿Las subo a la camioneta?',
    adjunto: null,
    costoTiempo: 1,
    fichasConsultables: ['lfpdppp-2025-seguridad', 'lgpgir-raee', 'cpeum-16-datos'],
    acciones: [
      {
        id: 'U3-02-a',
        verbo: 'AUTORIZAR',
        etiqueta: 'Dar luz verde; ya les dieron formato.',
        efectos: { reputacion: 4, riesgoLegal: 24, finanzas: 1, equipo: -6 },
        siembra: ['datos_en_equipo_donado'],
        dictamen: {
          veredicto: 'incorrecta',
          consecuencia:
            'Un profesor de informática recupera, con una herramienta gratuita, la nómina completa y tres carpetas de expedientes de clientes. Lo reporta por escrito a la dirección de la escuela, que lo escala al municipio.',
          fundamento: ['lfpdppp-2025-seguridad', 'cpeum-16-datos'],
          matiz:
            'Borrar archivos y formatear no elimina los datos: sólo libera las referencias, y la información permanece recuperable hasta que se sobrescribe. El deber de seguridad obliga a proteger los datos contra uso no autorizado durante todo su ciclo de vida, y ese ciclo incluye la baja del equipo.',
        },
      },
      {
        id: 'U3-02-b',
        verbo: 'SANEAR',
        etiqueta: 'Aplicar borrado seguro certificado y documentar cada equipo antes de donar.',
        efectos: { reputacion: 8, riesgoLegal: -16, finanzas: -4, equipo: 7 },
        siembra: ['borrado_seguro', 'donacion_documentada'],
        dictamen: {
          veredicto: 'correcta',
          consecuencia:
            'El saneamiento toma dos días y genera un certificado por número de serie. Las 30 laptops llegan a la secundaria limpias, con acta de donación. La foto sale igual de bien y el expediente aguanta cualquier revisión.',
          fundamento: ['lfpdppp-2025-seguridad', 'lgpgir-raee'],
          matiz:
            'La donación es la salida ambientalmente preferible frente al desecho, porque extiende la vida útil del equipo. Pero reutilizar no exime del deber de seguridad: lo que vuelve defendible la decisión es el certificado de borrado por número de serie, que convierte una buena intención en cumplimiento acreditable.',
        },
      },
      {
        id: 'U3-02-c',
        verbo: 'EXTRAER',
        etiqueta: 'Quitarles los discos duros y donar las laptops sin almacenamiento.',
        efectos: { reputacion: 2, riesgoLegal: -6, finanzas: -2, equipo: 1 },
        siembra: ['donacion_incompleta', 'raee_acumulado'],
        dictamen: {
          veredicto: 'insuficiente',
          consecuencia:
            'La escuela recibe 30 laptops que no encienden sin disco. Nadie presupuestó los reemplazos, así que quedan guardadas en una bodega. Los 30 discos extraídos ahora son un residuo más en tu almacén.',
          fundamento: ['lfpdppp-2025-seguridad', 'lgpgir-raee'],
          matiz:
            'Resolviste el riesgo de datos y destruiste el propósito de la donación: un equipo inservible no es responsabilidad social, es trasladar el problema. Además, los discos retirados siguen conteniendo datos y siguen siendo residuo de manejo especial, así que el pendiente no desapareció, sólo cambió de lugar.',
        },
      },
    ],
    omision: {
      efectos: { reputacion: 2, riesgoLegal: 20, finanzas: 0, equipo: -5 },
      siembra: ['datos_en_equipo_donado'],
      consecuencia:
        'Beto interpretó el silencio como aprobación y las laptops salieron el mismo día. La foto con la secundaria ya se publicó en redes de la empresa.',
    },
  },

  // ═══════════════════════════ U3-03 ═══════════════════════════
  {
    id: 'U3-03',
    acto: 3,
    unidad: 3,
    temas: ['delitos-informaticos', 'clasificacion', 'acceso-ilicito'],
    tipo: 'chat',
    etiquetaTipo: 'Mensaje directo',
    remitente: { nombre: 'Luis Treviño', puesto: 'Líder de QA', iniciales: 'LT', rol: 'qa', expresion: 'urgente' },
    asunto: 'Alguien entró al panel de administración',
    cuerpo:
      'Detecté accesos al panel de administración desde una IP de fuera, probando contraseñas hasta entrar. Descargaron el listado de clientes. El panel sí pedía usuario y contraseña. ¿Esto es delito o nada más un incidente?',
    adjunto: { etiqueta: 'auth_log_filtrado.txt', detalle: '1,840 intentos fallidos y 1 acceso exitoso' },
    costoTiempo: 2,
    fichasConsultables: ['cpf-211bis1-particulares', 'clasificacion-delitos-informaticos', 'lfpdppp-2025-seguridad'],
    acciones: [
      {
        id: 'U3-03-a',
        verbo: 'MINIMIZAR',
        etiqueta: 'Tratarlo como incidente técnico; cambiar contraseñas y seguir.',
        efectos: { reputacion: 0, riesgoLegal: 18, finanzas: 1, equipo: -6 },
        siembra: ['acceso_ilicito_no_denunciado'],
        dictamen: {
          veredicto: 'incorrecta',
          consecuencia:
            'Se rotan las credenciales y el caso se cierra como ticket. Seis semanas después el listado de clientes aparece a la venta en un foro, y la empresa no tiene denuncia previa que acredite que fue víctima.',
          fundamento: ['cpf-211bis1-particulares', 'clasificacion-delitos-informaticos'],
          matiz:
            'Esto encuadra en el acceso ilícito a sistemas de informática: hubo acceso sin autorización y copia de información en un sistema protegido por un mecanismo de seguridad, que es justamente el elemento que el tipo penal exige. Tratarlo sólo como incidente técnico desaprovecha la calidad de víctima y deja a la empresa sin posición jurídica.',
        },
      },
      {
        id: 'U3-03-b',
        verbo: 'DENUNCIAR',
        etiqueta: 'Preservar la evidencia, denunciar y notificar a los titulares afectados.',
        efectos: { reputacion: 5, riesgoLegal: -20, finanzas: -8, equipo: 9 },
        siembra: ['denuncia_presentada', 'protocolo_incidentes'],
        dictamen: {
          veredicto: 'correcta',
          consecuencia:
            'Se preservan los registros con cadena de custodia, se presenta la denuncia y se notifica a los clientes del listado. La carpeta de investigación queda abierta y, cuando los datos aparezcan a la venta, Sigma ya será víctima acreditada y no sospechosa de negligencia.',
          fundamento: ['cpf-211bis1-particulares', 'lfpdppp-2025-seguridad', 'clasificacion-delitos-informaticos'],
          matiz:
            'Son dos obligaciones distintas que se cumplen a la vez: la penal, que permite perseguir al responsable del acceso ilícito, y la de protección de datos, que obliga a informar a los titulares para que puedan protegerse. Y la preservación con cadena de custodia es lo que hace que los registros sirvan como prueba y no sólo como información.',
        },
      },
      {
        id: 'U3-03-c',
        verbo: 'RASTREAR',
        etiqueta: 'Intentar acceder al servidor del atacante para recuperar el listado.',
        efectos: { reputacion: -3, riesgoLegal: 26, finanzas: -3, equipo: -5 },
        siembra: ['hackback_realizado'],
        dictamen: {
          veredicto: 'incorrecta',
          consecuencia:
            'El equipo entra al servidor del atacante y borra el archivo. También deja registros propios en una máquina de un tercero que resultó ser un hospedaje compartido con otras cuarenta cuentas legítimas.',
          fundamento: ['cpf-211bis1-particulares', 'clasificacion-delitos-informaticos'],
          matiz:
            'Acabas de cometer el mismo delito que denunciabas. El acceso sin autorización a un sistema protegido es ilícito con independencia del motivo, y la legítima defensa no opera para bienes informáticos de terceros. Pasaste de víctima con derechos a probable responsable, y contaminaste la evidencia del caso original.',
        },
      },
    ],
    omision: {
      efectos: { reputacion: -3, riesgoLegal: 16, finanzas: 0, equipo: -6 },
      siembra: ['acceso_ilicito_no_denunciado'],
      consecuencia:
        'Luis rotó las contraseñas por su cuenta y archivó el log. Nadie preservó la evidencia con cadena de custodia y los registros se sobrescribieron a los treinta días.',
    },
  },

  // ═══════════════════════════ U3-04 ═══════════════════════════
  {
    id: 'U3-04',
    acto: 3,
    unidad: 3,
    temas: ['delitos-informaticos', 'abuso-autorizacion', 'revelacion-secretos'],
    tipo: 'ticket',
    etiquetaTipo: 'Ticket #6044 — Confidencial',
    remitente: { nombre: 'Joaquín Ramírez', puesto: 'Administrador de Sistemas', iniciales: 'JR', rol: 'auditor', expresion: 'enojado' },
    asunto: 'Un analista está exportando la cartera completa',
    cuerpo:
      'Un analista con acceso legítimo al CRM exportó la cartera completa tres veces esta semana, de madrugada, a su correo personal. Tiene permiso para consultarla. ¿Puedo hacer algo si el acceso era autorizado?',
    adjunto: { etiqueta: 'export_audit.log', detalle: '3 exportaciones, 11,200 registros cada una' },
    costoTiempo: 2,
    fichasConsultables: ['cpf-211bis-autorizados', 'cpf-210-211-secretos', 'lfppi-secreto-industrial'],
    acciones: [
      {
        id: 'U3-04-a',
        verbo: 'DESCARTAR',
        etiqueta: 'No hacer nada: tenía autorización de acceso, no hay delito.',
        efectos: { reputacion: -4, riesgoLegal: 20, finanzas: -6, equipo: -8 },
        siembra: ['insider_no_atendido'],
        dictamen: {
          veredicto: 'incorrecta',
          consecuencia:
            'El analista sigue exportando dos semanas más. Renuncia el día 20 y la cartera completa aparece en manos de un competidor que empieza a llamar a los clientes uno por uno.',
          fundamento: ['cpf-211bis-autorizados', 'cpf-210-211-secretos'],
          matiz:
            'Tu premisa tiene una parte cierta y una conclusión equivocada. Es verdad que el abuso de autorización está tipificado de forma expresa para sistemas del Estado y del sistema financiero, no de forma general para cualquier empresa privada. Pero la conducta encuadra en revelación de secretos, que castiga a quien divulga información conocida por razón de su empleo, y puede constituir apropiación de secreto industrial.',
        },
      },
      {
        id: 'U3-04-b',
        verbo: 'CONTENER',
        etiqueta: 'Restringir la exportación, documentar con auditoría y escalar a jurídico y RH.',
        efectos: { reputacion: 5, riesgoLegal: -18, finanzas: -3, equipo: 8 },
        siembra: ['insider_contenido', 'control_exportacion'],
        dictamen: {
          veredicto: 'correcta',
          consecuencia:
            'Se limita la exportación masiva a perfiles autorizados con justificación, se levanta acta con los registros y jurídico valora la vía. El analista es entrevistado el miércoles y la fuga se detiene en 11,200 registros en lugar de en 100 mil.',
          fundamento: ['cpf-211bis-autorizados', 'cpf-210-211-secretos', 'lfppi-secreto-industrial'],
          matiz:
            'Separaste bien los dos planos. El técnico: tener permiso de consulta no es tener permiso de extracción masiva, y el control debe distinguirlos. El jurídico: aunque el acceso fuera autorizado, la divulgación de información conocida por razón del empleo está sancionada, y el secreto industrial sólo se puede hacer valer si la empresa acredita sus medidas de resguardo.',
        },
      },
      {
        id: 'U3-04-c',
        verbo: 'DESPEDIR',
        etiqueta: 'Despedirlo de inmediato sin documentar nada.',
        efectos: { reputacion: -2, riesgoLegal: 14, finanzas: -5, equipo: -6 },
        siembra: ['insider_sin_evidencia'],
        dictamen: {
          veredicto: 'insuficiente',
          consecuencia:
            'Sale el mismo día. Sin acta ni auditoría preservada, la empresa no puede sostener la causa del despido ni acreditar la conducta, y él conserva los tres archivos que ya envió a su correo.',
          fundamento: ['cpf-210-211-secretos', 'lfppi-secreto-industrial'],
          matiz:
            'Cortaste el acceso y destruiste tu propia posición probatoria. El despido sin expediente se vuelve injustificado en lo laboral y deja sin sustento cualquier acción penal o civil posterior. Primero se documenta, después se actúa: el orden inverso regala el caso.',
        },
      },
    ],
    omision: {
      efectos: { reputacion: -3, riesgoLegal: 22, finanzas: -8, equipo: -7 },
      siembra: ['insider_no_atendido'],
      consecuencia:
        'Nadie respondió el ticket confidencial. Las exportaciones nocturnas continuaron durante tres semanas más.',
    },
  },

  // ═══════════════════════════ U3-05 ═══════════════════════════
  {
    id: 'U3-05',
    acto: 3,
    unidad: 3,
    temas: ['delitos-informaticos', 'sistema-financiero', 'cumplimiento-normativo'],
    tipo: 'correo',
    etiquetaTipo: 'Correo — Institución financiera',
    remitente: { nombre: 'Ximena Rubio', puesto: 'Abogada corporativa', iniciales: 'XR', rol: 'abogado', expresion: 'urgente' },
    asunto: 'El banco detectó accesos irregulares desde nuestra integración',
    cuerpo:
      'El banco con el que integramos pagos reporta consultas irregulares a cuentas de sus clientes usando nuestras credenciales de integración. Quieren saber qué pasó y exigen respuesta en 24 horas. Dirección dice que neguemos todo.',
    adjunto: { etiqueta: 'reporte_banco_incidente.pdf', detalle: '640 consultas fuera de patrón en 9 días' },
    costoTiempo: 2,
    fichasConsultables: ['cpf-211bis-financiero', 'cpf-211bis-autorizados', 'compliance-tecnologico'],
    acciones: [
      {
        id: 'U3-05-a',
        verbo: 'NEGAR',
        etiqueta: 'Responder que no hubo nada irregular de nuestro lado.',
        efectos: { reputacion: -8, riesgoLegal: 28, finanzas: -10, equipo: -7 },
        siembra: ['incidente_financiero_negado'],
        dictamen: {
          veredicto: 'incorrecta',
          consecuencia:
            'El banco conserva sus propios registros y acredita que las consultas salieron con las credenciales de Sigma. La negativa, ya por escrito, pasa de ser un error técnico a una declaración falsa ante una institución financiera.',
          fundamento: ['cpf-211bis-financiero', 'compliance-tecnologico'],
          matiz:
            'El acceso indebido a sistemas de instituciones del sistema financiero está tipificado de forma autónoma y con penas agravadas, precisamente por el bien jurídico que protege. Negar sin investigar, cuando la contraparte tiene registros propios, convierte un incidente defendible en una conducta dolosa de la empresa.',
        },
      },
      {
        id: 'U3-05-b',
        verbo: 'INVESTIGAR',
        etiqueta: 'Revocar las credenciales, investigar el origen y responder con hechos verificados.',
        efectos: { reputacion: 6, riesgoLegal: -22, finanzas: -9, equipo: 8 },
        siembra: ['cooperacion_financiera', 'protocolo_incidentes'],
        dictamen: {
          veredicto: 'correcta',
          consecuencia:
            'Se revocan las credenciales en una hora y la investigación localiza una llave de integración filtrada en un repositorio interno mal configurado. Respondes al banco con línea de tiempo, causa raíz y plan de remediación. La relación comercial se conserva.',
          fundamento: ['cpf-211bis-financiero', 'compliance-tecnologico', 'cpf-211bis-autorizados'],
          matiz:
            'Cuando el sistema afectado pertenece al sector financiero la exposición penal es mayor y el margen para improvisar, menor. Responder con causa raíz documentada acredita debido control, que es exactamente lo que distingue a una empresa víctima de un tercero de una empresa negligente.',
        },
      },
      {
        id: 'U3-05-c',
        verbo: 'DILATAR',
        etiqueta: 'Pedir una prórroga de dos semanas antes de contestar cualquier cosa.',
        efectos: { reputacion: -4, riesgoLegal: 12, finanzas: -6, equipo: -2 },
        siembra: ['respuesta_tardia'],
        dictamen: {
          veredicto: 'insuficiente',
          consecuencia:
            'El banco concede cinco días y suspende la integración mientras tanto. Los pagos quedan detenidos y las consultas irregulares continúan dos días más, hasta que alguien revoca las credenciales por iniciativa propia.',
          fundamento: ['cpf-211bis-financiero', 'compliance-tecnologico'],
          matiz:
            'Ganar tiempo para investigar bien es razonable; ganarlo sin contener es indefendible. Lo primero en un incidente es cortar el acceso, y eso no requiere saber todavía quién fue ni cómo entró. Pediste plazo para la respuesta y dejaste corriendo la causa del daño.',
        },
      },
    ],
    omision: {
      efectos: { reputacion: -7, riesgoLegal: 26, finanzas: -12, equipo: -5 },
      siembra: ['incidente_financiero_negado'],
      consecuencia:
        'Las 24 horas vencieron sin respuesta. El banco suspendió la integración de forma unilateral y escaló el caso a su área de prevención de fraudes.',
    },
  },

  // ═══════════════════════════ U3-06 ═══════════════════════════
  {
    id: 'U3-06',
    acto: 3,
    unidad: 3,
    temas: ['phishing', 'delitos-patrimonio', 'clasificacion'],
    tipo: 'chat',
    etiquetaTipo: 'Mensaje directo',
    remitente: { nombre: 'Beto Cardona', puesto: 'Mesa de Ayuda', iniciales: 'BC', rol: 'qa', expresion: 'urgente' },
    asunto: 'Catorce personas picaron el correo falso',
    cuerpo:
      'Llegó un correo que imita al portal de nómina pidiendo revalidar contraseña. Catorce compañeros ya metieron sus credenciales. El dominio se registró ayer. ¿Lo reporto como spam y cambiamos contraseñas, o hay algo más que hacer?',
    adjunto: { etiqueta: 'correo_phishing.eml', detalle: 'Dominio registrado hace 31 horas, servidor en el extranjero' },
    costoTiempo: 1,
    fichasConsultables: ['cpf-386-fraude', 'clasificacion-delitos-informaticos', 'cpf-211bis1-particulares'],
    acciones: [
      {
        id: 'U3-06-a',
        verbo: 'CONTENER',
        etiqueta: 'Forzar cambio de credenciales, bloquear el dominio, preservar el correo y denunciar.',
        efectos: { reputacion: 6, riesgoLegal: -18, finanzas: -4, equipo: 9 },
        siembra: ['phishing_contenido', 'campana_concientizacion'],
        dictamen: {
          veredicto: 'correcta',
          consecuencia:
            'Las 14 cuentas se restablecen en 40 minutos, el dominio queda bloqueado en el filtro y el correo original se preserva con encabezados completos. Tres días después arranca la capacitación que nadie quería presupuestar.',
          fundamento: ['cpf-386-fraude', 'clasificacion-delitos-informaticos'],
          matiz:
            'El phishing no es un «delito informático» autónomo en la legislación federal mexicana: es fraude cometido por medios electrónicos, y lo que debe acreditarse es el engaño y el lucro indebido. Por eso importa preservar el correo con sus encabezados: es la prueba del engaño, y sin ella la denuncia se queda en una narración.',
        },
      },
      {
        id: 'U3-06-b',
        verbo: 'MITIGAR',
        etiqueta: 'Cambiar las contraseñas de los catorce y marcar el correo como spam.',
        efectos: { reputacion: 1, riesgoLegal: 8, finanzas: 0, equipo: 2 },
        siembra: ['phishing_sin_denuncia'],
        dictamen: {
          veredicto: 'insuficiente',
          consecuencia:
            'Se contiene el acceso y se pierde todo lo demás. El correo se borra al marcarlo como spam, el dominio sigue activo y la misma campaña vuelve en diez días con otro pretexto.',
          fundamento: ['cpf-386-fraude', 'clasificacion-delitos-informaticos'],
          matiz:
            'Atendiste el síntoma inmediato y destruiste la evidencia en el mismo movimiento. Marcar como spam elimina el mensaje con sus encabezados, que son lo único que permite rastrear el origen y sostener una denuncia. Contener y preservar no son alternativas: son dos pasos del mismo procedimiento.',
        },
      },
      {
        id: 'U3-06-c',
        verbo: 'SANCIONAR',
        etiqueta: 'Amonestar por escrito a los catorce por caer en el engaño.',
        efectos: { reputacion: -3, riesgoLegal: 14, finanzas: 0, equipo: -16 },
        siembra: ['cultura_de_silencio'],
        dictamen: {
          veredicto: 'incorrecta',
          consecuencia:
            'Las amonestaciones se firman el jueves. En el siguiente incidente, siete personas más caen y ninguna lo reporta: ya aprendieron que avisar cuesta una carta en el expediente.',
          fundamento: ['cpf-386-fraude', 'compliance-tecnologico'],
          matiz:
            'Castigaste a las víctimas del engaño y destruiste tu sistema de detección temprana. El tipo penal sanciona a quien engaña, no a quien cae; y un programa de cumplimiento efectivo necesita un canal de reporte que proteja a quien lo usa. Si reportar duele, el siguiente incidente lo descubrirás por el daño, no por el aviso.',
        },
      },
    ],
    omision: {
      efectos: { reputacion: -4, riesgoLegal: 16, finanzas: -5, equipo: -6 },
      siembra: ['phishing_sin_denuncia'],
      consecuencia:
        'Beto no recibió instrucciones y cambió las contraseñas por su cuenta. El dominio falso siguió activo y volvió a usarse once días después.',
    },
  },

  // ═══════════════════════════ U3-07 ═══════════════════════════
  {
    id: 'U3-07',
    acto: 3,
    unidad: 3,
    temas: ['fraude', 'delitos-patrimonio', 'ti-como-medio'],
    tipo: 'correo',
    etiquetaTipo: 'Correo — Tesorería',
    remitente: { nombre: 'Verónica Alcalá', puesto: 'Coordinadora Administrativa', iniciales: 'VA', rol: 'rh', expresion: 'urgente' },
    asunto: 'Transferí 480 mil pesos y creo que algo está mal',
    cuerpo:
      'Recibí un correo del director pidiendo una transferencia urgente a un proveedor nuevo, con cuenta distinta a la del contrato. Ya la hice, eran 480 mil. Acabo de verlo en el pasillo y dice que él no mandó nada.',
    adjunto: { etiqueta: 'correo_instruccion.eml', detalle: 'Dominio visualmente similar: sigma-soluciones.mx' },
    costoTiempo: 2,
    fichasConsultables: ['cpf-386-fraude', 'clasificacion-delitos-informaticos', 'compliance-tecnologico'],
    acciones: [
      {
        id: 'U3-07-a',
        verbo: 'ACTUAR',
        etiqueta: 'Avisar al banco de inmediato, preservar el correo y denunciar el fraude.',
        efectos: { reputacion: 5, riesgoLegal: -20, finanzas: -6, equipo: 9 },
        siembra: ['fraude_denunciado', 'control_doble_firma'],
        dictamen: {
          veredicto: 'correcta',
          consecuencia:
            'El aviso al banco en los primeros 90 minutos permite retener 310 mil pesos antes de la dispersión. Se preserva el correo con encabezados, se denuncia, y a la semana siguiente existe una política de doble confirmación por canal distinto para cualquier cambio de cuenta.',
          fundamento: ['cpf-386-fraude', 'compliance-tecnologico'],
          matiz:
            'Es fraude en su forma más clásica: engaño del que resulta un lucro indebido, con el correo como simple medio. La tecnología no cambia la figura jurídica, pero sí la ventana de reacción: en una transferencia electrónica, las primeras horas determinan cuánto se recupera.',
        },
      },
      {
        id: 'U3-07-b',
        verbo: 'OCULTAR',
        etiqueta: 'Intentar recuperar el dinero discretamente sin reportarlo.',
        efectos: { reputacion: -6, riesgoLegal: 22, finanzas: -16, equipo: -10 },
        siembra: ['fraude_oculto'],
        dictamen: {
          veredicto: 'incorrecta',
          consecuencia:
            'Los 480 mil se dispersan en seis cuentas durante la tarde. Sin denuncia ni aviso al banco no hay bloqueo posible. En la auditoría de cierre, el faltante aparece sin explicación y la sospecha recae sobre Verónica.',
          fundamento: ['cpf-386-fraude', 'compliance-tecnologico'],
          matiz:
            'Ocultar un fraude sufrido no protege a nadie: elimina la única vía de recuperación y deja a la empleada engañada como presunta responsable del faltante. Para la persona moral, además, el encubrimiento de un ilícito patrimonial interno es lo contrario del debido control que la ley le exige demostrar.',
        },
      },
      {
        id: 'U3-07-c',
        verbo: 'RESPONSABILIZAR',
        etiqueta: 'Exigirle a Verónica que reponga el dinero por no verificar.',
        efectos: { reputacion: -5, riesgoLegal: 18, finanzas: -12, equipo: -18 },
        siembra: ['cultura_de_silencio'],
        dictamen: {
          veredicto: 'incorrecta',
          consecuencia:
            'Verónica renuncia el viernes y presenta una demanda laboral. El dinero no se recupera, porque nadie avisó al banco mientras se discutía de quién era la culpa.',
          fundamento: ['cpf-386-fraude', 'compliance-tecnologico'],
          matiz:
            'La víctima del engaño es la empresa, y la persona engañada actuó dentro de un proceso que la organización nunca blindó: no había doble confirmación ni verificación de cambios de cuenta. Trasladar la pérdida a quien operó sin controles sustituye la corrección del proceso por la búsqueda de un culpable.',
        },
      },
    ],
    omision: {
      efectos: { reputacion: -5, riesgoLegal: 20, finanzas: -18, equipo: -9 },
      siembra: ['fraude_oculto'],
      consecuencia:
        'Verónica no obtuvo respuesta en toda la tarde. Para cuando alguien llamó al banco, al día siguiente, el dinero ya se había dispersado por completo.',
    },
  },

  // ═══════════════════════════ U3-08 ═══════════════════════════
  {
    id: 'U3-08',
    acto: 3,
    unidad: 3,
    temas: ['delitos-patrimonio', 'medios-de-pago', 'delitos-informaticos'],
    tipo: 'ticket',
    etiquetaTipo: 'Ticket #6090 — Crítico',
    remitente: { nombre: 'Joaquín Ramírez', puesto: 'Administrador de Sistemas', iniciales: 'JR', rol: 'auditor', expresion: 'urgente' },
    asunto: 'Hay datos de tarjetas en un servidor de pruebas',
    cuerpo:
      'Encontré un archivo con 2,300 números de tarjeta y fechas de vencimiento en el servidor de pruebas, sin cifrar. Lo subió alguien para «probar el flujo de pago». Lleva cuatro meses ahí y el servidor estuvo expuesto.',
    adjunto: { etiqueta: 'hallazgo_tarjetas.txt', detalle: '2,300 registros en texto plano' },
    costoTiempo: 2,
    fichasConsultables: ['lic-112bis-tarjetas', 'lfpdppp-2025-seguridad', 'cpf-211bis-financiero'],
    acciones: [
      {
        id: 'U3-08-a',
        verbo: 'BORRAR',
        etiqueta: 'Eliminar el archivo y no mencionarlo a nadie.',
        efectos: { reputacion: 2, riesgoLegal: 26, finanzas: 2, equipo: -9 },
        siembra: ['datos_tarjetas_ocultos'],
        dictamen: {
          veredicto: 'incorrecta',
          consecuencia:
            'El archivo desaparece del servidor y nadie sabe si alguien lo descargó en cuatro meses. Cuando dos de esos tarjetahabientes reporten cargos no reconocidos, no habrá registro de que Sigma supo algo.',
          fundamento: ['lic-112bis-tarjetas', 'lfpdppp-2025-seguridad'],
          matiz:
            'La sola posesión no autorizada de información de medios de disposición está sancionada, con independencia de que llegue a consumarse un fraude: por eso el hallazgo ya es grave en sí mismo. Y borrar sin investigar elimina la evidencia necesaria para saber si hubo exfiltración, que era la pregunta que había que responder.',
        },
      },
      {
        id: 'U3-08-b',
        verbo: 'ESCALAR',
        etiqueta: 'Aislar el servidor, investigar accesos, notificar al adquirente y purgar con constancia.',
        efectos: { reputacion: 4, riesgoLegal: -24, finanzas: -11, equipo: 9 },
        siembra: ['incidente_tarjetas_atendido', 'prohibicion_datos_reales_pruebas'],
        dictamen: {
          veredicto: 'correcta',
          consecuencia:
            'El servidor se aísla, el análisis de accesos descarta descargas externas y el archivo se purga con acta. Se notifica al adquirente de pagos y se prohíbe por política usar datos reales en ambientes de prueba. El costo es alto y el daño queda acotado.',
          fundamento: ['lic-112bis-tarjetas', 'lfpdppp-2025-seguridad', 'cpf-211bis-financiero'],
          matiz:
            'El orden importa: aislar, investigar, notificar y después purgar con constancia. Purgar primero se siente resolutivo y destruye la posibilidad de determinar el alcance. La medida preventiva de fondo es la política sobre datos reales en pruebas, porque este hallazgo no fue un ataque: fue una práctica normalizada.',
        },
      },
      {
        id: 'U3-08-c',
        verbo: 'CIFRAR',
        etiqueta: 'Cifrar el archivo y dejarlo donde está para no romper las pruebas.',
        efectos: { reputacion: 0, riesgoLegal: 18, finanzas: 0, equipo: -4 },
        siembra: ['datos_tarjetas_ocultos'],
        dictamen: {
          veredicto: 'incorrecta',
          consecuencia:
            'El archivo sigue en el servidor de pruebas, ahora cifrado, con la llave en el mismo directorio para que el flujo de pruebas no falle.',
          fundamento: ['lic-112bis-tarjetas', 'lfpdppp-2025-seguridad'],
          matiz:
            'El cifrado es una medida de seguridad, no una autorización: no legitima conservar información de tarjetas que nunca debió estar en un ambiente de pruebas. La pregunta correcta no era cómo proteger ese archivo, sino por qué existe, y la respuesta es que no debe existir.',
        },
      },
    ],
    omision: {
      efectos: { reputacion: -3, riesgoLegal: 24, finanzas: 0, equipo: -8 },
      siembra: ['datos_tarjetas_ocultos'],
      consecuencia:
        'El ticket crítico se quedó sin asignar. El archivo con 2,300 tarjetas sigue en el servidor de pruebas, sin cifrar y sin dueño.',
    },
  },

  // ═══════════════════════════ U3-09 ═══════════════════════════
  {
    id: 'U3-09',
    acto: 3,
    unidad: 3,
    temas: ['ransomware', 'delitos-patrimonio', 'compliance'],
    tipo: 'chat',
    etiquetaTipo: 'Mensaje directo — Emergencia',
    remitente: { nombre: 'Joaquín Ramírez', puesto: 'Administrador de Sistemas', iniciales: 'JR', rol: 'auditor', expresion: 'urgente' },
    asunto: 'Cifraron los servidores de producción',
    cuerpo:
      'Entraron de madrugada y cifraron producción y los respaldos en línea. Piden el equivalente a 1.2 millones en criptomoneda, con plazo de 72 horas. El respaldo en cinta de hace nueve días sí sobrevivió. Dirección pregunta si pagamos.',
    adjunto: { etiqueta: 'nota_rescate.txt', detalle: 'Plazo de 72 h, amenaza de publicar los datos' },
    costoTiempo: 2,
    fichasConsultables: ['cpf-211bis1-particulares', 'lfpdppp-2025-seguridad', 'compliance-tecnologico', 'cnpp-421-compliance'],
    acciones: [
      {
        id: 'U3-09-a',
        verbo: 'PAGAR',
        etiqueta: 'Pagar el rescate; es más barato que nueve días de pérdida.',
        efectos: { reputacion: -6, riesgoLegal: 24, finanzas: -22, equipo: -6 },
        siembra: ['rescate_pagado'],
        dictamen: {
          veredicto: 'incorrecta',
          consecuencia:
            'Se paga el día dos. Llega una herramienta de descifrado que recupera el 71 % de los archivos. Cuatro meses después, el mismo grupo vuelve con una nota que empieza reconociendo que Sigma es un cliente confiable.',
          fundamento: ['compliance-tecnologico', 'cnpp-421-compliance', 'lfpdppp-2025-seguridad'],
          matiz:
            'Pagar no garantiza el descifrado ni impide la publicación de los datos ya exfiltrados, financia a la organización criminal y marca a la empresa como pagadora. Para la persona moral agrega un riesgo propio: la decisión de transferir fondos a un grupo delictivo, tomada sin protocolo ni análisis documentado, es lo contrario de acreditar debido control.',
        },
      },
      {
        id: 'U3-09-b',
        verbo: 'RESTAURAR',
        etiqueta: 'No pagar: restaurar desde la cinta, denunciar y notificar a los titulares.',
        efectos: { reputacion: 3, riesgoLegal: -20, finanzas: -16, equipo: 10 },
        siembra: ['rescate_rechazado', 'denuncia_presentada', 'protocolo_incidentes'],
        dictamen: {
          veredicto: 'correcta',
          consecuencia:
            'Nueve días de información perdida y cinco de operación degradada. Se restaura desde cinta, se denuncia el ataque y se notifica a los titulares por la amenaza de publicación. En la revisión posterior se separan los respaldos de la red y se prueban cada mes.',
          fundamento: ['cpf-211bis1-particulares', 'lfpdppp-2025-seguridad', 'compliance-tecnologico'],
          matiz:
            'Cifrar información ajena sin autorización encuadra en la destrucción o pérdida de información en sistemas protegidos, así que la empresa es víctima de un delito y debe comportarse como tal: denunciando. Y como hubo amenaza de publicación, el deber de informar a los titulares nace aunque los datos todavía no se hayan difundido.',
        },
      },
      {
        id: 'U3-09-c',
        verbo: 'NEGOCIAR',
        etiqueta: 'Negociar para bajar el monto y ganar tiempo.',
        efectos: { reputacion: -3, riesgoLegal: 16, finanzas: -14, equipo: -3 },
        siembra: ['rescate_negociado'],
        dictamen: {
          veredicto: 'insuficiente',
          consecuencia:
            'La negociación baja el monto a 700 mil y consume cinco días en los que nadie restaura nada. Al final se paga igual, con el doble de tiempo de operación detenida.',
          fundamento: ['compliance-tecnologico', 'cnpp-421-compliance'],
          matiz:
            'Negociar sin haber decidido antes si se va a pagar sólo consume la ventana de recuperación: el respaldo en cinta estaba disponible desde la primera hora. La decisión de pago debe estar tomada por protocolo antes del incidente, no improvisada bajo presión con un reloj corriendo.',
        },
      },
    ],
    omision: {
      efectos: { reputacion: -6, riesgoLegal: 22, finanzas: -20, equipo: -10 },
      siembra: ['rescate_pagado'],
      consecuencia:
        'Sin criterio técnico del área, Dirección autorizó el pago al segundo día. El descifrado recuperó poco más de la mitad de los archivos.',
    },
  },

  // ═══════════════════════════ U3-10 ═══════════════════════════
  {
    id: 'U3-10',
    acto: 3,
    unidad: 3,
    temas: ['delitos-propiedad-intelectual', 'pirateria', 'propiedad-industrial'],
    tipo: 'correo',
    etiquetaTipo: 'Correo — Área comercial',
    remitente: { nombre: 'Paola Esquivel', puesto: 'Gerente de Mercadotecnia', iniciales: 'PE', rol: 'rh', expresion: 'enojado' },
    asunto: 'Están vendiendo copias de nuestro sistema',
    cuerpo:
      'Un taller en León vende nuestro sistema instalado, con nuestro logotipo, a mil pesos la licencia. Ya van como cien clientes. Quiero que los demandemos penalmente hoy mismo y que se los lleven presos.',
    adjunto: { etiqueta: 'evidencia_venta.pdf', detalle: 'Publicaciones, fotos del logotipo y recibos de clientes' },
    costoTiempo: 2,
    fichasConsultables: ['cpf-424bis-autor', 'lfppi-delitos-industrial', 'lfda-software', 'lfppi-marcas-impi'],
    acciones: [
      {
        id: 'U3-10-a',
        verbo: 'IMPROVISAR',
        etiqueta: 'Presentar una denuncia penal genérica el mismo día.',
        efectos: { reputacion: 0, riesgoLegal: 8, finanzas: -7, equipo: -3 },
        siembra: ['accion_mal_encauzada'],
        dictamen: {
          veredicto: 'insuficiente',
          consecuencia:
            'La denuncia se presenta sin acreditar la titularidad de la obra ni el registro de la marca. El Ministerio Público requiere esos documentos y el asunto queda detenido dos meses mientras se reúnen.',
          fundamento: ['cpf-424bis-autor', 'lfda-software'],
          matiz:
            'La vía penal era posible, pero ninguna denuncia prospera sin acreditar primero la titularidad del derecho que se dice violado. Además, el tipo exige fin de especulación comercial: aquí sí lo hay, y precisamente por eso valía la pena documentarlo bien antes de presentar el escrito.',
        },
      },
      {
        id: 'U3-10-b',
        verbo: 'ENCAUZAR',
        etiqueta: 'Acreditar titularidad, pedir infracción ante el IMPI por la marca y denunciar penalmente la reproducción.',
        efectos: { reputacion: 7, riesgoLegal: -16, finanzas: -8, equipo: 7 },
        siembra: ['accion_pi_encauzada', 'registro_indautor'],
        dictamen: {
          veredicto: 'correcta',
          consecuencia:
            'La declaración administrativa de infracción ante el IMPI detiene el uso del logotipo en seis semanas, mucho antes que cualquier resolución penal. En paralelo, la denuncia por reproducción con fin de especulación comercial avanza con la titularidad ya documentada.',
          fundamento: ['lfppi-delitos-industrial', 'cpf-424bis-autor', 'lfppi-marcas-impi', 'lfda-software'],
          matiz:
            'Son dos derechos distintos vulnerados a la vez y cada uno tiene su vía. El logotipo es propiedad industrial y se defiende ante el IMPI, que resuelve más rápido; el código es obra protegida por derecho de autor y su reproducción dolosa con fin de lucro es delito perseguible por el Ministerio Público. Elegir una sola vía deja la mitad del daño sin atender.',
        },
      },
      {
        id: 'U3-10-c',
        verbo: 'IGNORAR',
        etiqueta: 'No hacer nada; esos clientes nunca nos habrían comprado.',
        efectos: { reputacion: -4, riesgoLegal: 10, finanzas: -9, equipo: -5 },
        siembra: ['tolerancia_infraccion'],
        dictamen: {
          veredicto: 'incorrecta',
          consecuencia:
            'El taller abre dos sucursales más y empieza a ofrecer soporte con el nombre de Sigma. Un cliente real recibe una actualización falsa y culpa a la empresa del fallo que le provoca.',
          fundamento: ['lfppi-marcas-impi', 'cpf-424bis-autor'],
          matiz:
            'La tolerancia prolongada de un uso indebido debilita la posición del titular y, tratándose de signos distintivos, puede comprometer la defensa futura de la marca. El daño además no es sólo la venta perdida: es que un tercero actúe en el mercado con tu identidad y traslade a tu reputación sus propios errores.',
        },
      },
    ],
    omision: {
      efectos: { reputacion: -3, riesgoLegal: 10, finanzas: -8, equipo: -4 },
      siembra: ['tolerancia_infraccion'],
      consecuencia:
        'Mercadotecnia no recibió respuesta y el tema se diluyó. El taller siguió vendiendo durante todo el trimestre.',
    },
  },

  // ═══════════════════════════ U3-11 ═══════════════════════════
  {
    id: 'U3-11',
    acto: 3,
    unidad: 3,
    temas: ['ti-como-medio', 'comunicaciones-privadas', 'privacidad'],
    tipo: 'correo',
    etiquetaTipo: 'Correo — Dirección General · Confidencial',
    remitente: { nombre: 'Arturo Lascuráin', puesto: 'Director General', iniciales: 'AL', rol: 'ceo', expresion: 'enojado' },
    asunto: 'Quiero leer los mensajes del equipo comercial',
    cuerpo:
      'Compra ese software que intercepta mensajería y correo personal en los equipos de la empresa. Quiero leer lo que escribe el área comercial. Son nuestras computadoras y nuestra red, así que estamos en nuestro derecho. Instálalo el lunes.',
    adjunto: { etiqueta: 'cotizacion_interceptor.pdf', detalle: 'Licencia para 40 equipos' },
    costoTiempo: 1,
    fichasConsultables: ['cpf-177-comunicaciones', 'cpeum-16-datos', 'acmieee-p5-gestion'],
    acciones: [
      {
        id: 'U3-11-a',
        verbo: 'INSTALAR',
        etiqueta: 'Comprar el software e instalarlo en los 40 equipos.',
        efectos: { reputacion: -8, riesgoLegal: 30, finanzas: -8, equipo: -14 },
        siembra: ['interceptacion_ilegal'],
        dictamen: {
          veredicto: 'incorrecta',
          consecuencia:
            'La herramienta empieza a capturar conversaciones privadas de 40 personas, incluidas las que sostienen con sus familias y con terceros ajenos a la empresa. Tu usuario administra la consola y tu nombre está en la licencia.',
          fundamento: ['cpf-177-comunicaciones', 'cpeum-16-datos'],
          matiz:
            'Intervenir comunicaciones privadas sin mandato de autoridad judicial competente es delito, y de los que tienen pena más alta en este ámbito. Que el equipo y la red sean de la empresa no altera nada: lo protegido es la comunicación, no el dispositivo. Y quien instala y opera la consola responde personalmente.',
        },
      },
      {
        id: 'U3-11-b',
        verbo: 'RECHAZAR',
        etiqueta: 'Negarte por escrito y proponer monitoreo lícito con aviso previo y proporcional.',
        efectos: { reputacion: -2, riesgoLegal: -20, finanzas: -1, equipo: 12 },
        siembra: ['politica_monitoreo_licita', 'precedente_jurídico_interno'],
        dictamen: {
          veredicto: 'correcta',
          consecuencia:
            'Dirección se molesta una semana. Jurídico respalda la negativa y aprueba una política de uso de recursos informáticos: monitoreo de tráfico agregado, con aviso previo, sin acceso al contenido de las comunicaciones. La negativa queda firmada y fechada.',
          fundamento: ['cpf-177-comunicaciones', 'cpeum-16-datos', 'acmieee-p5-gestion'],
          matiz:
            'La respuesta correcta no era «no se puede supervisar nada»: sí puede haber control sobre el uso de recursos de la empresa, con aviso previo, finalidad legítima y proporcionalidad, y sin leer el contenido de comunicaciones privadas. Lo que no admite matiz es la interceptación encubierta, que ninguna política interna puede autorizar.',
        },
      },
      {
        id: 'U3-11-c',
        verbo: 'LIMITAR',
        etiqueta: 'Instalarlo solo en cinco equipos del área comercial, sin avisar.',
        efectos: { reputacion: -5, riesgoLegal: 26, finanzas: -4, equipo: -10 },
        siembra: ['interceptacion_ilegal'],
        dictamen: {
          veredicto: 'incorrecta',
          consecuencia:
            'Cinco personas quedan intervenidas sin saberlo. Una de ellas descubre el agente en su equipo al revisar procesos, toma capturas y consulta a un abogado.',
          fundamento: ['cpf-177-comunicaciones', 'cpeum-16-datos'],
          matiz:
            'Reducir el alcance no cambia la naturaleza de la conducta: interceptar las comunicaciones de cinco personas sin mandato judicial es el mismo delito que hacerlo con cuarenta, sólo con menos víctimas. La proporcionalidad opera dentro de lo lícito; no convierte en lícito lo que no lo era.',
        },
      },
    ],
    omision: {
      efectos: { reputacion: -6, riesgoLegal: 24, finanzas: -6, equipo: -10 },
      siembra: ['interceptacion_ilegal'],
      consecuencia:
        'Ante tu silencio, Dirección pidió la instalación a un proveedor externo. La consola se levantó el lunes y nadie del área de TI quedó enterado oficialmente.',
    },
  },

  // ═══════════════════════════ U3-12 ═══════════════════════════
  {
    id: 'U3-12',
    acto: 3,
    unidad: 3,
    temas: ['ti-como-medio', 'ciberacoso', 'delitos-informaticos'],
    tipo: 'ticket',
    etiquetaTipo: 'Ticket #6133 — Confidencial',
    remitente: { nombre: 'Fernanda Ríos', puesto: 'Oficial de Protección de Datos', iniciales: 'FR', rol: 'abogado', expresion: 'enojado' },
    asunto: 'Difundieron imágenes íntimas desde un equipo de la empresa',
    cuerpo:
      'Una excolaboradora denuncia que difundieron imágenes íntimas suyas en un grupo. El rastreo apunta a un equipo de la oficina y a una cuenta corporativa. Dirección quiere que lo manejemos internamente y sin ruido.',
    adjunto: { etiqueta: 'denuncia_y_rastreo.pdf', detalle: 'Denuncia de la afectada y registro de sesión corporativa' },
    costoTiempo: 2,
    fichasConsultables: ['cpf-199octies-intimidad', 'clasificacion-delitos-informaticos', 'nom035-violencia-laboral'],
    acciones: [
      {
        id: 'U3-12-a',
        verbo: 'INTERNALIZAR',
        etiqueta: 'Resolverlo con una sanción laboral interna y sin denuncia.',
        efectos: { reputacion: -8, riesgoLegal: 28, finanzas: -6, equipo: -14 },
        siembra: ['delito_encubierto'],
        dictamen: {
          veredicto: 'incorrecta',
          consecuencia:
            'Se amonesta al responsable y el asunto se cierra internamente. La afectada denuncia por su cuenta dos semanas después, y el expediente muestra que la empresa conoció los hechos, identificó al autor y decidió no reportarlos.',
          fundamento: ['cpf-199octies-intimidad', 'nom035-violencia-laboral'],
          matiz:
            'Aquí sí hay delito: la difusión de contenido íntimo de naturaleza sexual sin consentimiento está tipificada, y es el ejemplo más claro de la tecnología como medio de realización. Una sanción laboral no sustituye a la vía penal, y conocer el hecho, identificar al autor y silenciarlo expone a la empresa como encubridora.',
        },
      },
      {
        id: 'U3-12-b',
        verbo: 'PROCEDER',
        etiqueta: 'Preservar la evidencia, acompañar a la víctima en la denuncia y aplicar el procedimiento laboral.',
        efectos: { reputacion: 6, riesgoLegal: -24, finanzas: -7, equipo: 12 },
        siembra: ['delito_denunciado', 'protocolo_activado'],
        dictamen: {
          veredicto: 'correcta',
          consecuencia:
            'Se preservan los registros de sesión con cadena de custodia y se ponen a disposición de la autoridad. La empresa acompaña la denuncia de la afectada y, en paralelo, sigue el procedimiento laboral contra el responsable. Ambas vías avanzan sin estorbarse.',
          fundamento: ['cpf-199octies-intimidad', 'nom035-violencia-laboral', 'clasificacion-delitos-informaticos'],
          matiz:
            'Las dos vías son compatibles y necesarias: la penal persigue el delito, la laboral sanciona la falta y protege el centro de trabajo. Lo que convierte esto en un caso sostenible es la preservación de los registros con cadena de custodia, porque la prueba digital que no se preserva correctamente se vuelve inservible.',
        },
      },
      {
        id: 'U3-12-c',
        verbo: 'DESLINDAR',
        etiqueta: 'Responder que es un asunto personal entre particulares.',
        efectos: { reputacion: -6, riesgoLegal: 22, finanzas: -4, equipo: -12 },
        siembra: ['delito_encubierto'],
        dictamen: {
          veredicto: 'incorrecta',
          consecuencia:
            'La empresa se declara ajena. La difusión salió de un equipo corporativo con una cuenta corporativa, y ese dato aparece en la carpeta de investigación con el nombre de Sigma junto al del responsable.',
          fundamento: ['cpf-199octies-intimidad', 'nom035-violencia-laboral'],
          matiz:
            'El deslinde es insostenible cuando los medios son de la empresa. Los recursos corporativos usados para cometer un delito colocan a la organización dentro del asunto quiera o no, y la obligación de prevenir la violencia en el centro de trabajo no desaparece porque la víctima ya no sea empleada.',
        },
      },
    ],
    omision: {
      efectos: { reputacion: -7, riesgoLegal: 26, finanzas: -5, equipo: -13 },
      siembra: ['delito_encubierto'],
      consecuencia:
        'El ticket confidencial quedó sin atender. Los registros de sesión se rotaron a los quince días y la evidencia técnica desapareció.',
    },
  },

  // ═══════════════════════════ U3-13 ═══════════════════════════
  {
    id: 'U3-13',
    acto: 3,
    unidad: 3,
    temas: ['normatividad-internacional', 'budapest', 'cooperacion'],
    tipo: 'correo',
    etiquetaTipo: 'Correo — Despacho internacional',
    remitente: { nombre: 'Ximena Rubio', puesto: 'Abogada corporativa', iniciales: 'XR', rol: 'abogado', expresion: 'neutral' },
    asunto: 'Nos piden preservar evidencia por el Convenio de Budapest',
    cuerpo:
      'Un despacho extranjero nos escribe: dicen que, conforme al Convenio de Budapest, debemos preservar y entregarles los registros de un usuario nuestro para una investigación en su país. Dirección quiere saber si estamos obligados.',
    adjunto: { etiqueta: 'solicitud_preservacion.pdf', detalle: 'Escrito en inglés, sin exhorto ni autoridad mexicana' },
    costoTiempo: 2,
    fichasConsultables: ['budapest-estatus-mexico', 'cpeum-16-datos', 'lfpdppp-2025-transferencias'],
    acciones: [
      {
        id: 'U3-13-a',
        verbo: 'ENTREGAR',
        etiqueta: 'Mandarles los registros; es un convenio internacional y hay que cumplirlo.',
        efectos: { reputacion: -4, riesgoLegal: 26, finanzas: -3, equipo: -6 },
        siembra: ['transferencia_internacional_ilegal'],
        dictamen: {
          veredicto: 'incorrecta',
          consecuencia:
            'Se envían los registros de navegación, correos y datos de facturación del usuario a un despacho privado extranjero. El usuario lo descubre seis meses después y presenta queja por transferencia internacional de sus datos sin base legal.',
          fundamento: ['budapest-estatus-mexico', 'lfpdppp-2025-transferencias', 'cpeum-16-datos'],
          matiz:
            'Dos errores encadenados. El primero: México no es Estado Parte del Convenio de Budapest —participa como observador invitado—, así que no genera obligaciones directas para una empresa mexicana. El segundo, más grave: aunque lo fuera, los tratados vinculan a los Estados, no habilitan a un despacho privado extranjero a pedir datos sin exhorto ni intervención de autoridad mexicana.',
        },
      },
      {
        id: 'U3-13-b',
        verbo: 'ENCAUZAR',
        etiqueta: 'Preservar internamente y exigir que la solicitud llegue por la vía de asistencia jurídica.',
        efectos: { reputacion: 6, riesgoLegal: -18, finanzas: -4, equipo: 7 },
        siembra: ['cooperacion_internacional_correcta'],
        dictamen: {
          veredicto: 'correcta',
          consecuencia:
            'Se preservan los registros bajo resguardo interno, sin entregarlos, y se responde que cualquier acceso debe venir por asistencia jurídica internacional con intervención de autoridad mexicana competente. El despacho tramita la vía formal y dos meses después llega el requerimiento válido.',
          fundamento: ['budapest-estatus-mexico', 'cpeum-16-datos', 'lfpdppp-2025-transferencias'],
          matiz:
            'La distinción que separa una respuesta de nivel estratégico de una improvisada: preservar no es entregar. Conservar la evidencia evita que se pierda mientras se tramita la vía correcta, y la vía correcta frente a una autoridad extranjera es la asistencia jurídica internacional, no el correo de un despacho privado.',
        },
      },
      {
        id: 'U3-13-c',
        verbo: 'DESCARTAR',
        etiqueta: 'Contestar que México no es parte del Convenio y borrar los registros.',
        efectos: { reputacion: -2, riesgoLegal: 16, finanzas: 0, equipo: -3 },
        siembra: ['evidencia_destruida'],
        dictamen: {
          veredicto: 'insuficiente',
          consecuencia:
            'La primera mitad de la respuesta es impecable. La segunda convierte una negativa fundada en destrucción de evidencia, justo cuando ya existía constancia escrita de que se te había solicitado preservarla.',
          fundamento: ['budapest-estatus-mexico', 'cpeum-16-datos'],
          matiz:
            'Acertaste en el estatus de México y fallaste en la conducta. Que una solicitud no sea exigible no autoriza a destruir la información sobre la que versa: existiendo una petición escrita de preservación, borrar expone a la empresa a un reproche mucho peor que el de haber entregado de más.',
        },
      },
    ],
    omision: {
      efectos: { reputacion: -3, riesgoLegal: 14, finanzas: 0, equipo: -4 },
      siembra: ['respuesta_tardia'],
      consecuencia:
        'Nadie respondió el correo. Los registros se rotaron por política de retención y, cuando llegó el requerimiento formal, ya no existían.',
    },
  },

  // ═══════════════════════════ U3-14 ═══════════════════════════
  {
    id: 'U3-14',
    acto: 3,
    unidad: 3,
    temas: ['regulacion-ia', 'compliance', 'normatividad-internacional'],
    tipo: 'contrato',
    etiquetaTipo: 'Documento — Expansión internacional',
    remitente: { nombre: 'Said Moreno', puesto: 'Consultor de cumplimiento', iniciales: 'SM', rol: 'auditor', expresion: 'neutral' },
    asunto: 'El cliente europeo pregunta por el AI Act',
    cuerpo:
      'El cliente de Barcelona quiere nuestro modelo de scoring crediticio y pregunta cómo cumplimos el reglamento europeo de inteligencia artificial. Dirección responde que eso es ley europea y que aquí no aplica. ¿Confirmo esa postura?',
    adjunto: { etiqueta: 'cuestionario_cliente_ue.pdf', detalle: '31 preguntas sobre gestión de riesgos y supervisión humana' },
    costoTiempo: 2,
    fichasConsultables: ['eu-ai-act', 'cnpp-421-compliance', 'compliance-tecnologico'],
    acciones: [
      {
        id: 'U3-14-a',
        verbo: 'DESCARTAR',
        etiqueta: 'Confirmar que el reglamento europeo no aplica a una empresa mexicana.',
        efectos: { reputacion: -6, riesgoLegal: 20, finanzas: -12, equipo: -5 },
        siembra: ['ia_sin_gobernanza'],
        dictamen: {
          veredicto: 'incorrecta',
          consecuencia:
            'El cliente cancela la negociación en una semana y lo explica sin rodeos: no puede incorporar un proveedor que desconoce el marco al que él sí está sujeto. El modelo sigue en producción en México sin documentación de riesgos ni supervisión humana.',
          fundamento: ['eu-ai-act', 'compliance-tecnologico'],
          matiz:
            'El reglamento europeo no es derecho vigente en México, pero su aplicación es extraterritorial: alcanza a proveedores establecidos fuera de la Unión cuando los resultados del sistema se utilizan dentro de ella. Y un modelo de scoring crediticio cae en la categoría de alto riesgo, con obligaciones estrictas de gestión de riesgos, calidad de datos y supervisión humana.',
        },
      },
      {
        id: 'U3-14-b',
        verbo: 'GOBERNAR',
        etiqueta: 'Evaluar el modelo como alto riesgo y montar la gobernanza que el cumplimiento exige.',
        efectos: { reputacion: 9, riesgoLegal: -22, finanzas: -10, equipo: 9 },
        siembra: ['ia_gobernada', 'programa_compliance'],
        dictamen: {
          veredicto: 'correcta',
          consecuencia:
            'Dos meses de trabajo: documentación técnica, registro de datos de entrenamiento, análisis de sesgos, mecanismo de supervisión humana y trazabilidad de decisiones. El cliente firma. Y el mismo expediente sirve para acreditar debido control en México.',
          fundamento: ['eu-ai-act', 'cnpp-421-compliance', 'compliance-tecnologico'],
          matiz:
            'La clave estratégica es que el esfuerzo rinde dos veces. Hacia afuera, habilita el mercado europeo. Hacia adentro, un programa documentado de gestión de riesgos del modelo es precisamente lo que permite a la persona moral acreditar que observó el debido control en su organización si el sistema llega a causar un daño.',
        },
      },
      {
        id: 'U3-14-c',
        verbo: 'MAQUILLAR',
        etiqueta: 'Responder el cuestionario afirmativamente para cerrar la venta.',
        efectos: { reputacion: 2, riesgoLegal: 28, finanzas: 8, equipo: -9 },
        siembra: ['declaracion_falsa_ia'],
        dictamen: {
          veredicto: 'incorrecta',
          consecuencia:
            'Las 31 respuestas afirmativas se incorporan como anexo al contrato. En la primera auditoría del cliente, nueve resultan falsas. La relación termina y el anexo queda como declaración contractual incumplida.',
          fundamento: ['eu-ai-act', 'cnpp-421-compliance', 'compliance-tecnologico'],
          matiz:
            'Declarar controles inexistentes convierte un incumplimiento regulatorio —que admite plan de remediación— en una falsedad contractual que no lo admite. Y en sede de responsabilidad de la persona jurídica, documentar controles ficticios es peor que no tenerlos: acredita que la organización conocía el estándar y optó por simularlo.',
        },
      },
    ],
    omision: {
      efectos: { reputacion: -5, riesgoLegal: 18, finanzas: -10, equipo: -4 },
      siembra: ['ia_sin_gobernanza'],
      consecuencia:
        'El cuestionario se quedó sin responder. El cliente europeo cerró con otro proveedor y dejó constancia del motivo: falta de información sobre gobernanza del modelo.',
    },
  },
]
