/**
 * ACTO II — «El lanzamiento» · Unidad II
 * Datos personales y derecho de la propiedad · 20 puntos de la rúbrica
 *
 * Cobertura: marco constitucional (Arts. 6.º, 7.º, 8.º y 16), derecho a la
 * información, libertad de expresión, derecho de petición, LFPDPPP 2025,
 * datos sensibles, derechos ARCO, seguridad y vulneraciones, transferencias,
 * derecho de autor sobre software, INDAUTOR, LFPPI/IMPI y auditoría de código.
 */

export const ARTEFACTOS_ACTO2 = [
  // ═══════════════════════════ U2-01 ═══════════════════════════
  {
    id: 'U2-01',
    acto: 2,
    unidad: 2,
    temas: ['proteccion-datos', 'aviso-privacidad', 'cumplimiento-normativo'],
    tipo: 'correo',
    etiquetaTipo: 'Correo — Mercadotecnia',
    remitente: { nombre: 'Paola Esquivel', puesto: 'Gerente de Mercadotecnia', iniciales: 'PE', rol: 'rh', expresion: 'urgente' },
    asunto: 'Aviso de privacidad para el lanzamiento (urge)',
    cuerpo:
      'Para el lanzamiento necesito el aviso de privacidad hoy. Encontré uno de una fintech que se ve muy completo; le cambio el nombre y listo. Son dos párrafos, ingeniero, no compliquemos esto.',
    adjunto: { etiqueta: 'aviso_fintech_copia.docx', detalle: 'Documento de otra empresa, sin autorización' },
    costoTiempo: 1,
    fichasConsultables: ['lfpdppp-2025-aviso', 'lfpdppp-2025-autoridad', 'lfda-moral-patrimonial'],
    acciones: [
      {
        id: 'U2-01-a',
        verbo: 'COPIAR',
        etiqueta: 'Usar el aviso de la fintech cambiando el nombre.',
        efectos: { reputacion: 2, riesgoLegal: 18, finanzas: 3, equipo: -3 },
        siembra: ['aviso_copiado'],
        dictamen: {
          veredicto: 'incorrecta',
          consecuencia:
            'El aviso se publica el viernes. Describe finalidades que Sigma no realiza y omite las dos que sí: el perfilamiento de uso y la analítica con un tercero. El documento que debía proteger a la empresa ahora prueba que trató datos sin informarlo.',
          fundamento: ['lfpdppp-2025-aviso', 'lfpdppp-2025-autoridad', 'lfda-moral-patrimonial'],
          matiz:
            'Dos faltas en un solo clic. La primera: un aviso que no corresponde al tratamiento real no informa nada, y la ley exige que señale las finalidades concretas antes de tratar los datos. La segunda: ese documento es obra ajena protegida por derecho de autor, así que copiarlo es también una infracción.',
        },
      },
      {
        id: 'U2-01-b',
        verbo: 'REDACTAR',
        etiqueta: 'Mapear qué datos recaba la app y redactar el aviso real.',
        efectos: { reputacion: 6, riesgoLegal: -14, finanzas: -5, equipo: 6 },
        siembra: ['aviso_propio', 'inventario_de_datos'],
        dictamen: {
          veredicto: 'correcta',
          consecuencia:
            'El mapeo tarda día y medio y descubre tres campos que nadie sabía que se guardaban. El aviso sale con el responsable identificado, las finalidades separadas entre necesarias y accesorias, y el medio para ejercer ARCO. El lanzamiento se mueve un día.',
          fundamento: ['lfpdppp-2025-aviso', 'lfpdppp-2025-autoridad'],
          matiz:
            'No se puede redactar un aviso sin saber antes qué recaba el sistema: el inventario es el trabajo, el documento es sólo la salida. Ese mapeo te servirá después para atender solicitudes ARCO y para responder una vulneración, porque ya sabrás exactamente qué datos tienes y dónde.',
        },
      },
      {
        id: 'U2-01-c',
        verbo: 'APLAZAR',
        etiqueta: 'Lanzar sin aviso y publicarlo la semana entrante.',
        efectos: { reputacion: 0, riesgoLegal: 15, finanzas: 4, equipo: -4 },
        siembra: ['tratamiento_sin_aviso'],
        dictamen: {
          veredicto: 'incorrecta',
          consecuencia:
            'La app recibe 1,400 registros en cinco días sin aviso de privacidad. Cuando por fin se publica, ya hay mil cuatrocientas personas cuyos datos se recabaron sin que supieran para qué.',
          fundamento: ['lfpdppp-2025-aviso', 'cpeum-16-datos'],
          matiz:
            'El aviso debe ponerse a disposición del titular ANTES del tratamiento, no después. Publicarlo más tarde no sanea lo ya recabado: esos mil cuatrocientos consentimientos nacieron viciados y la única forma limpia de arreglarlo es volver a pedirlos.',
        },
      },
    ],
    omision: {
      efectos: { reputacion: -3, riesgoLegal: 16, finanzas: 0, equipo: -3 },
      siembra: ['tratamiento_sin_aviso'],
      consecuencia:
        'Mercadotecnia no esperó. Publicó el aviso de la fintech con el nombre cambiado y lo anunció en la junta como un pendiente resuelto por tu área.',
    },
  },

  // ═══════════════════════════ U2-02 ═══════════════════════════
  {
    id: 'U2-02',
    acto: 2,
    unidad: 2,
    temas: ['datos-sensibles', 'consentimiento', 'proteccion-datos'],
    tipo: 'ticket',
    etiquetaTipo: 'Ticket #5102',
    remitente: { nombre: 'Verónica Alcalá', puesto: 'Coordinadora de Capital Humano', iniciales: 'VA', rol: 'rh', expresion: 'neutral' },
    asunto: 'Agregar campos de salud al portal del empleado',
    cuerpo:
      'Necesitamos que el portal pida tipo de sangre, padecimientos crónicos y religión. Lo del tipo de sangre es por emergencias y lo demás nos sirve para los eventos de la empresa. ¿Lo agregas este sprint?',
    adjunto: { etiqueta: 'mockup_portal_v3.png', detalle: 'Formulario con 6 campos nuevos' },
    costoTiempo: 1,
    fichasConsultables: ['lfpdppp-2025-sensibles', 'lfpdppp-2025-aviso', 'cpeum-16-datos'],
    acciones: [
      {
        id: 'U2-02-a',
        verbo: 'IMPLEMENTAR',
        etiqueta: 'Agregar los seis campos como obligatorios.',
        efectos: { reputacion: 0, riesgoLegal: 22, finanzas: 0, equipo: -8 },
        siembra: ['datos_sensibles_sin_base'],
        dictamen: {
          veredicto: 'incorrecta',
          consecuencia:
            'El portal ahora exige declarar padecimientos y religión para poder entrar a la nómina. Dos empleados se niegan y quedan bloqueados del sistema. Recursos Humanos te pide que les fuerces el registro.',
          fundamento: ['lfpdppp-2025-sensibles', 'cpeum-16-datos'],
          matiz:
            'Salud y creencias religiosas son datos sensibles: exigen consentimiento expreso y una finalidad legítima y concreta, no «nos sirve para los eventos». Hacerlos obligatorios para acceder a la nómina convierte el consentimiento en coacción, y un consentimiento forzado no es consentimiento.',
        },
      },
      {
        id: 'U2-02-b',
        verbo: 'DEPURAR',
        etiqueta: 'Dejar sólo tipo de sangre, opcional, con consentimiento expreso.',
        efectos: { reputacion: 5, riesgoLegal: -12, finanzas: -2, equipo: 8 },
        siembra: ['minimizacion_aplicada'],
        dictamen: {
          veredicto: 'correcta',
          consecuencia:
            'Queda un solo campo, marcado como opcional, con casilla de consentimiento expreso y la finalidad escrita al lado: atención médica de emergencia. Capital Humano protesta dos días y luego reconoce que religión nunca tuvo para qué estar ahí.',
          fundamento: ['lfpdppp-2025-sensibles', 'lfpdppp-2025-aviso'],
          matiz:
            'Aplicaste minimización: de seis campos sensibles sobrevive el único con finalidad legítima demostrable. El tipo de sangre sigue siendo dato sensible, así que requiere consentimiento expreso y debe ser voluntario; la diferencia es que ahora existe una razón que puedes sostener frente a la autoridad.',
        },
      },
      {
        id: 'U2-02-c',
        verbo: 'DELEGAR',
        etiqueta: 'Implementarlo y que Capital Humano asuma la responsabilidad.',
        efectos: { reputacion: -3, riesgoLegal: 16, finanzas: 0, equipo: -5 },
        siembra: ['datos_sensibles_sin_base'],
        dictamen: {
          veredicto: 'incorrecta',
          consecuencia:
            'Mandas un correo deslindándote y lo implementas igual. El correo queda guardado. El formulario también, y con tu usuario en el commit.',
          fundamento: ['lfpdppp-2025-sensibles'],
          matiz:
            'El responsable del tratamiento es la empresa, no un área: el deslinde interno no reparte responsabilidad hacia afuera. Y quien tiene el conocimiento técnico para advertir el riesgo y aun así lo construye no se exonera avisando por correo que no está de acuerdo.',
        },
      },
    ],
    omision: {
      efectos: { reputacion: -2, riesgoLegal: 12, finanzas: 0, equipo: -4 },
      siembra: ['datos_sensibles_sin_base'],
      consecuencia:
        'El ticket venció sin respuesta. Un practicante del equipo lo tomó, implementó los seis campos tal cual venían en el mockup y lo cerró como resuelto.',
    },
  },

  // ═══════════════════════════ U2-03 ═══════════════════════════
  {
    id: 'U2-03',
    acto: 2,
    unidad: 2,
    temas: ['derechos-arco', 'acceso', 'proteccion-datos'],
    tipo: 'correo',
    etiquetaTipo: 'Correo — Titular de datos',
    remitente: { nombre: 'Rogelio Fuentes', puesto: 'Usuario de la plataforma', iniciales: 'RF', rol: 'default', expresion: 'neutral' },
    asunto: 'Solicito acceso a mis datos personales',
    cuerpo:
      'Buen día. Quiero saber qué datos míos tiene Sigma, de dónde los obtuvieron y a quién se los han compartido. Adjunto mi identificación. Entiendo que tengo derecho a esto y espero su respuesta.',
    adjunto: { etiqueta: 'ine_anverso_reverso.pdf', detalle: 'Identificación del titular, acreditando personalidad' },
    costoTiempo: 1,
    fichasConsultables: ['lfpdppp-2025-arco', 'cpeum-16-datos', 'lfpdppp-2025-aviso'],
    acciones: [
      {
        id: 'U2-03-a',
        verbo: 'IGNORAR',
        etiqueta: 'No contestar; no hay obligación de responderle a un usuario.',
        efectos: { reputacion: -8, riesgoLegal: 20, finanzas: 0, equipo: -3 },
        siembra: ['arco_desatendido'],
        dictamen: {
          veredicto: 'incorrecta',
          consecuencia:
            'Rogelio espera tres semanas y luego presenta una queja ante la autoridad. El expediente comienza con un hecho simple y difícil de explicar: solicitó, acreditó su identidad y nadie le respondió nunca.',
          fundamento: ['lfpdppp-2025-arco', 'cpeum-16-datos'],
          matiz:
            'El acceso es un derecho de rango constitucional previsto en el artículo 16, no una cortesía comercial. Frente al responsable del tratamiento, el titular puede exigirlo y éste debe responder; el silencio no es una respuesta neutra, es un incumplimiento documentado con fecha de recepción.',
        },
      },
      {
        id: 'U2-03-b',
        verbo: 'RESPONDER',
        etiqueta: 'Entregar el reporte de sus datos, origen y transferencias.',
        efectos: { reputacion: 7, riesgoLegal: -12, finanzas: -3, equipo: 4 },
        siembra: ['arco_atendido', 'procedimiento_arco'],
        dictamen: {
          veredicto: 'correcta',
          consecuencia:
            'Le respondes en formato legible: los once campos que la empresa tiene, el formulario de origen y las dos transferencias vigentes. Rogelio agradece. Y tú acabas de descubrir que el procedimiento no existía y ahora sí: lo documentas para el siguiente.',
          fundamento: ['lfpdppp-2025-arco', 'lfpdppp-2025-aviso'],
          matiz:
            'Atender bien la primera solicitud ARCO vale más que la solicitud misma, porque obliga a construir el procedimiento. El derecho de acceso comprende saber qué datos se tratan, su origen y a quién se transfieren: responder «sí tenemos sus datos» sin ese detalle no satisface el derecho.',
        },
      },
      {
        id: 'U2-03-c',
        verbo: 'CONDICIONAR',
        etiqueta: 'Pedirle que acuda a oficinas en horario laboral a firmar.',
        efectos: { reputacion: -4, riesgoLegal: 10, finanzas: 1, equipo: 0 },
        siembra: ['arco_obstaculizado'],
        dictamen: {
          veredicto: 'insuficiente',
          consecuencia:
            'Rogelio vive en otro estado. No va. El derecho queda formalmente «disponible» y materialmente cancelado, que era justo el resultado que Dirección esperaba sin decirlo.',
          fundamento: ['lfpdppp-2025-arco'],
          matiz:
            'Verificar la identidad del solicitante es correcto y obligatorio; convertir esa verificación en una barrera desproporcionada no lo es. Si el titular ya acreditó su personalidad por un medio idóneo, exigir presencia física sin justificación es obstaculizar el ejercicio del derecho por una vía indirecta.',
        },
      },
    ],
    omision: {
      efectos: { reputacion: -6, riesgoLegal: 18, finanzas: 0, equipo: -2 },
      siembra: ['arco_desatendido'],
      consecuencia:
        'La solicitud se quedó en la bandeja. Rogelio reenvió el correo dos veces más, con copia a Dirección General, antes de dejar de escribir.',
    },
  },

  // ═══════════════════════════ U2-04 ═══════════════════════════
  {
    id: 'U2-04',
    acto: 2,
    unidad: 2,
    temas: ['derechos-arco', 'cancelacion', 'cumplimiento-normativo'],
    tipo: 'ticket',
    etiquetaTipo: 'Ticket #5140 — ARCO',
    remitente: { nombre: 'Fernanda Ríos', puesto: 'Oficial de Protección de Datos', iniciales: 'FR', rol: 'abogado', expresion: 'neutral' },
    asunto: 'Cancelación solicitada, pero hay facturas de por medio',
    cuerpo:
      'Un cliente exige que borremos todos sus datos. El problema: tiene facturas de los últimos dos años y contabilidad dice que debemos conservarlas. ¿Borramos todo, no borramos nada, o cómo resolvemos esto?',
    adjunto: { etiqueta: 'solicitud_cancelacion.pdf', detalle: 'Solicitud firmada, identidad acreditada' },
    costoTiempo: 1,
    fichasConsultables: ['lfpdppp-2025-arco', 'cpeum-16-datos', 'lfpdppp-2025-aviso'],
    acciones: [
      {
        id: 'U2-04-a',
        verbo: 'BORRAR',
        etiqueta: 'Eliminar absolutamente todo, incluida la facturación.',
        efectos: { reputacion: 2, riesgoLegal: 14, finanzas: -10, equipo: 0 },
        siembra: ['registros_fiscales_destruidos'],
        dictamen: {
          veredicto: 'incorrecta',
          consecuencia:
            'Se purgan también los comprobantes fiscales de dos ejercicios. Contabilidad lo detecta en la conciliación de fin de mes, cuando ya no hay respaldo que restaurar.',
          fundamento: ['lfpdppp-2025-arco'],
          matiz:
            'La cancelación no es un derecho absoluto: cede cuando existe una obligación legal de conservación, como la fiscal o la contable. Cumplir un derecho destruyendo documentación que otra ley obliga a conservar no es cumplimiento, es sustituir un incumplimiento por otro más caro.',
        },
      },
      {
        id: 'U2-04-b',
        verbo: 'BLOQUEAR',
        etiqueta: 'Cancelar lo cancelable, bloquear lo que debe conservarse y explicarlo.',
        efectos: { reputacion: 7, riesgoLegal: -15, finanzas: -2, equipo: 5 },
        siembra: ['bloqueo_documentado', 'procedimiento_arco'],
        dictamen: {
          veredicto: 'correcta',
          consecuencia:
            'Eliminas el perfil, las preferencias y el historial de navegación. Los comprobantes fiscales pasan a bloqueo: conservados, inaccesibles para uso comercial y marcados para supresión al vencer el plazo. Le respondes al cliente explicando exactamente qué se borró y qué no, y por qué.',
          fundamento: ['lfpdppp-2025-arco', 'cpeum-16-datos'],
          matiz:
            'El bloqueo es la figura exacta para este conflicto: los datos se conservan únicamente para cumplir la obligación legal, se les impide cualquier otro tratamiento y se suprimen al terminar el plazo. Y negar parcialmente una solicitud ARCO obliga a motivar la negativa, no sólo a comunicarla.',
        },
      },
      {
        id: 'U2-04-c',
        verbo: 'NEGAR',
        etiqueta: 'Negar la cancelación completa por la obligación fiscal.',
        efectos: { reputacion: -3, riesgoLegal: 8, finanzas: 1, equipo: 0 },
        siembra: ['arco_obstaculizado'],
        dictamen: {
          veredicto: 'insuficiente',
          consecuencia:
            'Le dices que no procede porque hay facturas. El cliente contesta que él no pidió borrar sus facturas, sino su perfil y su historial de compras. Tiene razón, y ahora empiezas de nuevo con menos credibilidad.',
          fundamento: ['lfpdppp-2025-arco'],
          matiz:
            'Usaste una excepción legítima como negativa total. La obligación de conservación alcanza sólo a los datos necesarios para cumplirla; todo lo demás sí era cancelable. Negar el conjunto por una excepción parcial convierte un límite razonable en un pretexto.',
        },
      },
    ],
    omision: {
      efectos: { reputacion: -4, riesgoLegal: 12, finanzas: 0, equipo: -2 },
      siembra: ['arco_desatendido'],
      consecuencia:
        'Fernanda no obtuvo criterio y decidió no hacer nada, por temor a borrar de más. El cliente sigue esperando y su perfil sigue activo.',
    },
  },

  // ═══════════════════════════ U2-05 ═══════════════════════════
  {
    id: 'U2-05',
    acto: 2,
    unidad: 2,
    temas: ['seguridad', 'vulneracion', 'proteccion-datos'],
    tipo: 'chat',
    etiquetaTipo: 'Mensaje directo — Prioridad crítica',
    remitente: { nombre: 'Joaquín Ramírez', puesto: 'Administrador de Sistemas', iniciales: 'JR', rol: 'auditor', expresion: 'urgente' },
    asunto: 'Encontré un respaldo abierto a internet',
    cuerpo:
      'Jefe, hay un bucket con respaldos de la base de usuarios sin contraseña, público desde hace cinco semanas. Son 23 mil registros con nombre, correo, teléfono y domicilio. Ya lo cerré. ¿Avisamos o no?',
    adjunto: { etiqueta: 'log_accesos_bucket.csv', detalle: '48 descargas desde 11 direcciones IP distintas' },
    costoTiempo: 2,
    fichasConsultables: ['lfpdppp-2025-seguridad', 'lfpdppp-2025-autoridad', 'cpeum-16-datos'],
    acciones: [
      {
        id: 'U2-05-a',
        verbo: 'SILENCIAR',
        etiqueta: 'Cerrarlo y no decir nada; ya quedó contenido.',
        efectos: { reputacion: 3, riesgoLegal: 28, finanzas: 2, equipo: -10 },
        siembra: ['fuga_no_notificada'],
        dictamen: {
          veredicto: 'incorrecta',
          consecuencia:
            'El hueco queda cerrado y nadie fuera de tres personas se entera. Cuarenta y ocho descargas siguen en manos desconocidas, y veintitrés mil personas no saben que deben vigilar su teléfono y su domicilio.',
          fundamento: ['lfpdppp-2025-seguridad', 'lfpdppp-2025-autoridad'],
          matiz:
            'La ley obliga a informar al titular las vulneraciones que afecten de forma significativa sus derechos patrimoniales o morales, precisamente para que pueda protegerse. Ocultarla no reduce el daño, sólo traslada el riesgo a quien no puede defenderse, y convierte un incidente técnico en una decisión deliberada de encubrimiento.',
        },
      },
      {
        id: 'U2-05-b',
        verbo: 'NOTIFICAR',
        etiqueta: 'Documentar el incidente, notificar a los titulares y corregir la causa raíz.',
        efectos: { reputacion: -4, riesgoLegal: -22, finanzas: -12, equipo: 10 },
        siembra: ['notificacion_oportuna', 'protocolo_incidentes'],
        dictamen: {
          veredicto: 'correcta',
          consecuencia:
            'La notificación cuesta tres días de prensa incómoda y una caída en el indicador de reputación. También produce un informe de causa raíz, una revisión de todos los buckets y un protocolo de incidentes que no existía. Nadie te lo agradece este mes.',
          fundamento: ['lfpdppp-2025-seguridad', 'cpeum-16-datos'],
          matiz:
            'Notificar es lo correcto y además lo barato: el daño reputacional de avisar siempre es menor que el de que se sepa después, con la agravante de que se ocultó. Cerrar el bucket atiende el síntoma; el deber de seguridad exige medidas que impidan que vuelva a abrirse.',
        },
      },
      {
        id: 'U2-05-c',
        verbo: 'EVALUAR',
        etiqueta: 'Notificar sólo a la autoridad, sin avisar a los usuarios.',
        efectos: { reputacion: 0, riesgoLegal: 6, finanzas: -4, equipo: 0 },
        siembra: ['notificacion_parcial'],
        dictamen: {
          veredicto: 'insuficiente',
          consecuencia:
            'El reporte entra al expediente administrativo. Los veintitrés mil titulares siguen sin saberlo, que era justo la parte con utilidad práctica.',
          fundamento: ['lfpdppp-2025-seguridad'],
          matiz:
            'Invertiste el orden de importancia. El aviso al titular tiene una función concreta e inmediata: permitirle tomar medidas para proteger su patrimonio y su persona. Cumplir con la autoridad y no con el afectado satisface el trámite y deja intacto el riesgo real.',
        },
      },
    ],
    omision: {
      efectos: { reputacion: -5, riesgoLegal: 26, finanzas: 0, equipo: -12 },
      siembra: ['fuga_no_notificada'],
      consecuencia:
        'Joaquín cerró el bucket por su cuenta y esperó instrucciones que no llegaron. Guardó el log de las cuarenta y ocho descargas en su carpeta personal, por si algún día alguien pregunta.',
    },
  },

  // ═══════════════════════════ U2-06 ═══════════════════════════
  {
    id: 'U2-06',
    acto: 2,
    unidad: 2,
    temas: ['transferencias', 'encargado', 'proteccion-datos'],
    tipo: 'contrato',
    etiquetaTipo: 'Documento — Revisión contractual',
    remitente: { nombre: 'Ximena Rubio', puesto: 'Abogada corporativa', iniciales: 'XR', rol: 'abogado', expresion: 'neutral' },
    asunto: 'Contrato con la plataforma de analítica',
    cuerpo:
      'Dirección quiere contratar una plataforma de analítica que procesará los datos de nuestros usuarios en sus servidores. Me pasaron el contrato para firma. ¿Esto es una transferencia o son un encargado? Cambia todo lo que tengo que redactar.',
    adjunto: { etiqueta: 'contrato_analytics_v1.pdf', detalle: '14 páginas, sin cláusula de tratamiento de datos' },
    costoTiempo: 1,
    fichasConsultables: ['lfpdppp-2025-transferencias', 'lfpdppp-2025-aviso', 'lfpdppp-2025-seguridad'],
    acciones: [
      {
        id: 'U2-06-a',
        verbo: 'FIRMAR',
        etiqueta: 'Firmar tal cual; es un proveedor más.',
        efectos: { reputacion: 1, riesgoLegal: 18, finanzas: 3, equipo: -3 },
        siembra: ['encargado_sin_contrato'],
        dictamen: {
          veredicto: 'incorrecta',
          consecuencia:
            'El contrato se firma sin una sola línea sobre protección de datos. El proveedor comienza a procesar la base y, tres meses después, anuncia que usará los datos agregados para entrenar su propio modelo. No hay cláusula que lo impida.',
          fundamento: ['lfpdppp-2025-transferencias', 'lfpdppp-2025-seguridad'],
          matiz:
            'Un proveedor que trata datos por cuenta del responsable es un encargado, y la relación debe quedar delimitada por contrato: finalidades permitidas, prohibición de usos propios, medidas de seguridad y destino de los datos al terminar. Sin esas cláusulas, el encargado puede hacer lo que la ausencia de texto no le prohíba.',
        },
      },
      {
        id: 'U2-06-b',
        verbo: 'DELIMITAR',
        etiqueta: 'Clasificarlo como encargado y exigir cláusula de tratamiento.',
        efectos: { reputacion: 5, riesgoLegal: -16, finanzas: -4, equipo: 6 },
        siembra: ['contrato_encargado'],
        dictamen: {
          veredicto: 'correcta',
          consecuencia:
            'La negociación suma dos semanas y una cláusula de tres páginas: tratamiento sólo conforme a instrucciones, prohibición de uso propio, subcontratación sujeta a autorización y devolución o supresión al término. El proveedor acepta casi todo y rechaza una cosa, que ahora sabes que debes vigilar.',
          fundamento: ['lfpdppp-2025-transferencias', 'lfpdppp-2025-seguridad'],
          matiz:
            'Identificaste bien la figura: hay remisión a un encargado, no transferencia a un tercero, porque el proveedor trata los datos por cuenta y bajo instrucciones de Sigma. Por eso no se requiere consentimiento de los titulares, pero sí el contrato que fije los límites. Confundir ambas figuras lleva a pedir consentimientos innecesarios y a omitir el contrato indispensable.',
        },
      },
      {
        id: 'U2-06-c',
        verbo: 'CONSULTAR',
        etiqueta: 'Pedir consentimiento a los 23 mil usuarios antes de contratar.',
        efectos: { reputacion: 2, riesgoLegal: -4, finanzas: -14, equipo: -4 },
        siembra: [],
        dictamen: {
          veredicto: 'insuficiente',
          consecuencia:
            'La campaña de reconsentimiento tarda un mes, responde el 9 % de los usuarios y paraliza el proyecto. El contrato sigue sin cláusula de tratamiento de datos.',
          fundamento: ['lfpdppp-2025-transferencias'],
          matiz:
            'Pediste lo que no hacía falta y omitiste lo que sí. La remisión a un encargado no requiere consentimiento porque el tratamiento se mantiene bajo el control del responsable; lo exigible es el contrato. Un exceso de formalismo mal dirigido cuesta dinero y deja intacto el riesgo real.',
        },
      },
    ],
    omision: {
      efectos: { reputacion: 0, riesgoLegal: 14, finanzas: 2, equipo: -2 },
      siembra: ['encargado_sin_contrato'],
      consecuencia:
        'Ximena no recibió respuesta técnica y Dirección firmó el contrato tal como venía, para no retrasar el proyecto.',
    },
  },

  // ═══════════════════════════ U2-07 ═══════════════════════════
  {
    id: 'U2-07',
    acto: 2,
    unidad: 2,
    temas: ['derecho-peticion', 'marco-constitucional', 'derecho-informacion'],
    tipo: 'correo',
    etiquetaTipo: 'Correo — Ciudadano',
    remitente: { nombre: 'Alfonso Carvajal', puesto: 'Ciudadano', iniciales: 'AC', rol: 'default', expresion: 'enojado' },
    asunto: 'Ejerzo mi derecho de petición conforme al artículo 8.º constitucional',
    cuerpo:
      'Con fundamento en el artículo 8.º de la Constitución exijo que me informen cuánto le cobraron al municipio por el sistema de parquímetros y quién autorizó el contrato. Tienen obligación de responderme en breve término.',
    adjunto: null,
    costoTiempo: 1,
    fichasConsultables: ['cpeum-8-peticion', 'cpeum-6-informacion', 'lfpdppp-2025-arco'],
    acciones: [
      {
        id: 'U2-07-a',
        verbo: 'DESCARTAR',
        etiqueta: 'Responder que el artículo 8.º no aplica y cerrar el asunto.',
        efectos: { reputacion: -6, riesgoLegal: 4, finanzas: 0, equipo: -2 },
        siembra: ['peticion_mal_respondida'],
        dictamen: {
          veredicto: 'insuficiente',
          consecuencia:
            'Tu respuesta es jurídicamente correcta y socialmente desastrosa. Alfonso publica la captura con el texto «empresa que cobra con dinero público se niega a informar» y acumula cuatro mil interacciones en dos días.',
          fundamento: ['cpeum-8-peticion', 'cpeum-6-informacion'],
          matiz:
            'Acertaste en la figura y fallaste en el fondo. El artículo 8.º obliga a funcionarios y empleados públicos, no a las empresas privadas. Pero la información que pide sí es pública por otra vía: se trata de recursos públicos y debe solicitarla al municipio, que es sujeto obligado. Decir «no aplica» sin indicarle el camino correcto es técnicamente exacto e institucionalmente torpe.',
        },
      },
      {
        id: 'U2-07-b',
        verbo: 'ORIENTAR',
        etiqueta: 'Explicar la vía correcta y canalizar la solicitud al municipio.',
        efectos: { reputacion: 8, riesgoLegal: -8, finanzas: -1, equipo: 4 },
        siembra: ['transparencia_proactiva'],
        dictamen: {
          veredicto: 'correcta',
          consecuencia:
            'Le respondes que Sigma es un particular y no sujeto obligado, pero que el contrato es información pública y le indicas la plataforma de transparencia del municipio, con el número de expediente. Alfonso obtiene su respuesta en once días y publica que la empresa lo orientó.',
          fundamento: ['cpeum-8-peticion', 'cpeum-6-informacion'],
          matiz:
            'La distinción fina que vale la calificación: el derecho de petición del artículo 8.º se ejerce frente a autoridades; el derecho de acceso a la información del artículo 6.º alcanza a los recursos públicos aunque los ejerza un particular. Reconocer que no eres sujeto obligado y aun así facilitar el acceso es cumplimiento normativo bien entendido.',
        },
      },
      {
        id: 'U2-07-c',
        verbo: 'ENTREGAR',
        etiqueta: 'Mandarle directamente el contrato completo con todos sus anexos.',
        efectos: { reputacion: 3, riesgoLegal: 14, finanzas: -3, equipo: -3 },
        siembra: ['confidencialidad_rota'],
        dictamen: {
          veredicto: 'incorrecta',
          consecuencia:
            'El contrato lleva anexos con la arquitectura del sistema, las credenciales de integración y los datos de contacto de tres funcionarios. Todo circula en redes esa misma tarde.',
          fundamento: ['lfpdppp-2025-arco', 'cpeum-6-informacion'],
          matiz:
            'La transparencia no es volcar documentos sin revisarlos. El acceso a la información pública tiene como contrapeso expreso la protección de los datos personales y de la información reservada: antes de entregar hay que clasificar y testar lo que no es público. Pasaste de opaco a imprudente sin detenerte en el punto correcto.',
        },
      },
    ],
    omision: {
      efectos: { reputacion: -5, riesgoLegal: 2, finanzas: 0, equipo: 0 },
      siembra: ['peticion_mal_respondida'],
      consecuencia:
        'Nadie contestó. Alfonso presentó una denuncia ciudadana ante el cabildo y adjuntó el correo sin respuesta como prueba de la opacidad del proveedor.',
    },
  },

  // ═══════════════════════════ U2-08 ═══════════════════════════
  {
    id: 'U2-08',
    acto: 2,
    unidad: 2,
    temas: ['libertad-expresion', 'marco-constitucional', 'dilemas-eticos'],
    tipo: 'correo',
    etiquetaTipo: 'Correo — Dirección General',
    remitente: { nombre: 'Arturo Lascuráin', puesto: 'Director General', iniciales: 'AL', rol: 'ceo', expresion: 'enojado' },
    asunto: 'Bajen eso de internet hoy mismo',
    cuerpo:
      'Un usuario publicó un hilo diciendo que nuestra app es insegura. Quiero que lo bloqueen de la plataforma, borren sus reseñas y manden un requerimiento para que elimine el hilo. No podemos permitir que digan eso.',
    adjunto: { etiqueta: 'captura_hilo.png', detalle: 'Publicación con 2,100 interacciones' },
    costoTiempo: 1,
    fichasConsultables: ['cpeum-7-libertad-difusion', 'cpeum-6-informacion', 'acmieee-p1-publico'],
    acciones: [
      {
        id: 'U2-08-a',
        verbo: 'SUPRIMIR',
        etiqueta: 'Bloquear la cuenta, borrar sus reseñas y requerirle que baje el hilo.',
        efectos: { reputacion: -12, riesgoLegal: 16, finanzas: -4, equipo: -8 },
        siembra: ['censura_previa'],
        dictamen: {
          veredicto: 'incorrecta',
          consecuencia:
            'El usuario publica la captura del bloqueo y del requerimiento. El hilo pasa de dos mil a cuarenta mil interacciones en un día, ahora con un titular mejor: la empresa que censura a quien reporta fallas.',
          fundamento: ['cpeum-7-libertad-difusion', 'cpeum-6-informacion'],
          matiz:
            'La libertad de difundir información es inviolable y ninguna autoridad ni particular puede coartarla por vías indirectas: bloquear la cuenta y borrar las reseñas es exactamente una vía indirecta. Si una publicación daña injustamente, la vía es la responsabilidad ulterior ante un juez, no la supresión preventiva.',
        },
      },
      {
        id: 'U2-08-b',
        verbo: 'VERIFICAR',
        etiqueta: 'Revisar si el reporte es cierto y responder públicamente con hechos.',
        efectos: { reputacion: 10, riesgoLegal: -10, finanzas: -5, equipo: 8 },
        siembra: ['respuesta_transparente', 'hallazgo_verificado'],
        dictamen: {
          veredicto: 'correcta',
          consecuencia:
            'La revisión confirma que el usuario tenía razón en dos de los tres puntos. Publicas un comunicado reconociéndolos, con fecha de corrección comprometida. El hilo original se actualiza con una nota del propio autor diciendo que la empresa respondió bien.',
          fundamento: ['cpeum-7-libertad-difusion', 'acmieee-p1-publico'],
          matiz:
            'Dos razones convergen. La jurídica: la crítica a un producto está protegida y no es difamación por el hecho de ser incómoda. La deontológica: el principio del interés público obliga a atender un reporte de seguridad verificable antes que a proteger la imagen. Quien reporta una falla real te está haciendo una auditoría gratuita.',
        },
      },
      {
        id: 'U2-08-c',
        verbo: 'IGNORAR',
        etiqueta: 'No hacer nada y esperar a que el tema se enfríe solo.',
        efectos: { reputacion: -4, riesgoLegal: 6, finanzas: 0, equipo: -3 },
        siembra: ['hallazgo_ignorado'],
        dictamen: {
          veredicto: 'insuficiente',
          consecuencia:
            'El hilo se enfría en una semana. La vulnerabilidad que describía sigue abierta y ahora está documentada públicamente, con capturas, para cualquiera que quiera usarla.',
          fundamento: ['acmieee-p1-publico', 'cpeum-7-libertad-difusion'],
          matiz:
            'Evitar la censura fue correcto; confundir no censurar con no actuar, no. El contenido de la denuncia era técnico y verificable: el deber frente al público no era responder al tuit, era revisar si el fallo existe. Dejaste pasar la parte que sí te correspondía.',
        },
      },
    ],
    omision: {
      efectos: { reputacion: -8, riesgoLegal: 12, finanzas: -3, equipo: -6 },
      siembra: ['censura_previa'],
      consecuencia:
        'Sin respuesta tuya, Dirección pidió el bloqueo directamente al equipo de soporte. La cuenta fue suspendida esa noche y la captura ya circula.',
    },
  },

  // ═══════════════════════════ U2-09 ═══════════════════════════
  {
    id: 'U2-09',
    acto: 2,
    unidad: 2,
    temas: ['derecho-informacion', 'marco-constitucional', 'cumplimiento-normativo'],
    tipo: 'correo',
    etiquetaTipo: 'Correo — Unidad de Transparencia',
    remitente: { nombre: 'Ximena Rubio', puesto: 'Abogada corporativa', iniciales: 'XR', rol: 'abogado', expresion: 'urgente' },
    asunto: 'El municipio nos pide información para una solicitud de transparencia',
    cuerpo:
      'La Unidad de Transparencia del municipio recibió una solicitud sobre el sistema que les vendimos y nos pide los entregables técnicos. Dirección dice que es secreto comercial y que no entreguemos nada. ¿Qué les contesto?',
    adjunto: { etiqueta: 'oficio_UT_0417.pdf', detalle: 'Requerimiento formal con plazo de 5 días hábiles' },
    costoTiempo: 1,
    fichasConsultables: ['cpeum-6-informacion', 'lfppi-secreto-industrial', 'lfpdppp-2025-arco'],
    acciones: [
      {
        id: 'U2-09-a',
        verbo: 'OBSTRUIR',
        etiqueta: 'Negarse a entregar nada alegando secreto comercial.',
        efectos: { reputacion: -8, riesgoLegal: 16, finanzas: -6, equipo: -3 },
        siembra: ['transparencia_obstruida'],
        dictamen: {
          veredicto: 'incorrecta',
          consecuencia:
            'El municipio responde al solicitante que el proveedor se negó. El nombre de Sigma queda en la resolución pública, y en la siguiente licitación un competidor la cita como antecedente de incumplimiento.',
          fundamento: ['cpeum-6-informacion', 'lfppi-secreto-industrial'],
          matiz:
            'El principio rector del acceso a la información es la máxima publicidad, y la información generada con recursos públicos no deja de serlo porque la haya producido un particular. El secreto industrial protege información concreta con ventaja competitiva y medidas de resguardo, no un paquete completo de entregables invocado en bloque.',
        },
      },
      {
        id: 'U2-09-b',
        verbo: 'CLASIFICAR',
        etiqueta: 'Entregar los entregables y señalar qué partes concretas son reservadas.',
        efectos: { reputacion: 7, riesgoLegal: -14, finanzas: -3, equipo: 5 },
        siembra: ['transparencia_proactiva', 'clasificacion_documental'],
        dictamen: {
          veredicto: 'correcta',
          consecuencia:
            'Entregas los entregables con una tabla de clasificación: público el alcance, los plazos y el costo; reservado el diagrama de arquitectura de seguridad y las credenciales de integración, con la justificación de cada caso. El municipio acepta la clasificación y responde a tiempo.',
          fundamento: ['cpeum-6-informacion', 'lfppi-secreto-industrial'],
          matiz:
            'La clasificación se hace por partes y se motiva una por una: esa es la diferencia entre reservar y ocultar. Entregar lo público y justificar lo reservado protege el secreto real y preserva el derecho de acceso, en lugar de sacrificar uno por el otro.',
        },
      },
      {
        id: 'U2-09-c',
        verbo: 'ENTREGAR',
        etiqueta: 'Mandar el paquete completo sin revisarlo para evitar problemas.',
        efectos: { reputacion: 0, riesgoLegal: 12, finanzas: -8, equipo: -4 },
        siembra: ['confidencialidad_rota'],
        dictamen: {
          veredicto: 'insuficiente',
          consecuencia:
            'Entre los entregables van los diagramas de red con direcciones internas y el esquema de autenticación. Todo queda publicado en el portal de transparencia, accesible para cualquiera.',
          fundamento: ['cpeum-6-informacion', 'lfppi-secreto-industrial'],
          matiz:
            'Pasaste del exceso de reserva al exceso de apertura sin hacer el trabajo intermedio, que era clasificar. El derecho de acceso tiene límites legítimos: la seguridad de los sistemas y los datos personales lo son. Entregar sin revisar no es transparencia, es ausencia de criterio.',
        },
      },
    ],
    omision: {
      efectos: { reputacion: -6, riesgoLegal: 14, finanzas: -4, equipo: -2 },
      siembra: ['transparencia_obstruida'],
      consecuencia:
        'El plazo de cinco días se venció sin respuesta. El municipio reportó la falta de colaboración del proveedor y el expediente quedó abierto.',
    },
  },

  // ═══════════════════════════ U2-10 ═══════════════════════════
  {
    id: 'U2-10',
    acto: 2,
    unidad: 2,
    temas: ['derechos-autor', 'software', 'etica-empleados-usuarios'],
    tipo: 'chat',
    etiquetaTipo: 'Mensaje directo',
    remitente: { nombre: 'Mariana Ocampo', puesto: 'Desarrolladora Jr.', iniciales: 'MO', rol: 'dev', expresion: 'neutral' },
    asunto: 'Sobre los créditos del motor de reglas',
    cuerpo:
      'Vi que el motor de reglas se presentó en el congreso con el nombre del director y el mío no aparece en ningún lado. Entiendo que el código es de la empresa, pero lo escribí yo. ¿Está bien que me borren así?',
    adjunto: { etiqueta: 'historial_commits.txt', detalle: '214 commits, 91 % de autoría' },
    costoTiempo: 1,
    fichasConsultables: ['lfda-moral-patrimonial', 'lfda-software', 'acmieee-p7-colegas'],
    acciones: [
      {
        id: 'U2-10-a',
        verbo: 'DESESTIMAR',
        etiqueta: 'Explicarle que la empresa es dueña del código y no hay nada que reclamar.',
        efectos: { reputacion: -3, riesgoLegal: 12, finanzas: 0, equipo: -14 },
        siembra: ['credito_autoral_negado'],
        dictamen: {
          veredicto: 'incorrecta',
          consecuencia:
            'Mariana deja de proponer mejoras y empieza a documentar su trabajo fuera del repositorio. Dos meses después, el reconocimiento de autoría aparece como punto en una queja formal.',
          fundamento: ['lfda-moral-patrimonial', 'lfda-software'],
          matiz:
            'Confundiste las dos caras del derecho de autor. La empresa puede ser titular de los derechos patrimoniales y explotar el software libremente; el derecho moral de paternidad pertenece siempre al autor y es irrenunciable, inalienable e imprescriptible. Ni un contrato laboral puede transmitirlo: no es negociable porque la ley lo sustrae del comercio.',
        },
      },
      {
        id: 'U2-10-b',
        verbo: 'RECONOCER',
        etiqueta: 'Incluir la autoría en la documentación y en el repositorio.',
        efectos: { reputacion: 5, riesgoLegal: -12, finanzas: -1, equipo: 14 },
        siembra: ['credito_autoral_reconocido'],
        dictamen: {
          veredicto: 'correcta',
          consecuencia:
            'Agregas un archivo de autoría al repositorio y pides la corrección en la ficha del congreso. Cuesta un correo incómodo con Dirección y una errata en la memoria del evento. Mariana vuelve a proponer mejoras la semana siguiente.',
          fundamento: ['lfda-moral-patrimonial', 'lfda-software', 'acmieee-p7-colegas'],
          matiz:
            'Reconocer la paternidad no le quita nada a la empresa: los derechos patrimoniales siguen intactos y el software se sigue explotando igual. Lo que cambia es que deja de existir una violación de un derecho irrenunciable, y de paso se cumple el deber profesional de dar crédito al trabajo ajeno.',
        },
      },
      {
        id: 'U2-10-c',
        verbo: 'COMPENSAR',
        etiqueta: 'Ofrecerle un bono a cambio de que no insista con los créditos.',
        efectos: { reputacion: 0, riesgoLegal: 10, finanzas: -6, equipo: -5 },
        siembra: ['credito_autoral_negado'],
        dictamen: {
          veredicto: 'incorrecta',
          consecuencia:
            'Mariana acepta el bono y no vuelve a mencionarlo. El equipo entiende el mensaje: aquí la autoría se compra. En la siguiente entrega nadie firma nada.',
          fundamento: ['lfda-moral-patrimonial', 'acmieee-p7-colegas'],
          matiz:
            'Intentaste comprar un derecho que la ley declara irrenunciable: el acuerdo es inválido aunque ella lo acepte, porque el derecho moral no está disponible para las partes. Y aun si fuera válido, convertir el reconocimiento profesional en una transacción destruye el incentivo que sostiene a un equipo técnico.',
        },
      },
    ],
    omision: {
      efectos: { reputacion: -2, riesgoLegal: 10, finanzas: 0, equipo: -12 },
      siembra: ['credito_autoral_negado'],
      consecuencia:
        'Mariana no insistió. La memoria del congreso se publicó con el nombre del director como autor único y así quedó en el registro del evento.',
    },
  },

  // ═══════════════════════════ U2-11 ═══════════════════════════
  {
    id: 'U2-11',
    acto: 2,
    unidad: 2,
    temas: ['propiedad-intelectual', 'propiedad-industrial', 'software'],
    tipo: 'correo',
    etiquetaTipo: 'Correo — Dirección General',
    remitente: { nombre: 'Arturo Lascuráin', puesto: 'Director General', iniciales: 'AL', rol: 'ceo', expresion: 'neutral' },
    asunto: '¿Patentamos el motor de reglas?',
    cuerpo:
      'Quiero patentar el motor de reglas antes de que alguien nos copie. Dicen que una patente vale más que el derecho de autor y que así nadie puede usar nuestro algoritmo. Tramítalo con el IMPI esta semana.',
    adjunto: null,
    costoTiempo: 1,
    fichasConsultables: ['lfppi-software-no-patentable', 'indautor-registro-declarativo', 'lfda-software', 'lfppi-2020'],
    acciones: [
      {
        id: 'U2-11-a',
        verbo: 'TRAMITAR',
        etiqueta: 'Presentar la solicitud de patente del software ante el IMPI.',
        efectos: { reputacion: -4, riesgoLegal: 6, finanzas: -12, equipo: -3 },
        siembra: ['patente_fallida'],
        dictamen: {
          veredicto: 'incorrecta',
          consecuencia:
            'Cuatro meses de trámite y honorarios para recibir una negativa: los programas de computación no se consideran invenciones. Mientras tanto el código siguió sin registrar y sin convenios de confidencialidad.',
          fundamento: ['lfppi-software-no-patentable', 'lfda-software'],
          matiz:
            'La ley de propiedad industrial excluye expresamente a los programas de computación del concepto de invención patentable, junto con los métodos matemáticos. En México el software se protege por derecho de autor. Elegir la figura equivocada no sólo cuesta dinero: deja el activo desprotegido durante todo el tiempo del trámite inútil.',
        },
      },
      {
        id: 'U2-11-b',
        verbo: 'PROTEGER',
        etiqueta: 'Registrar el código en INDAUTOR y blindar el algoritmo como secreto industrial.',
        efectos: { reputacion: 6, riesgoLegal: -14, finanzas: -3, equipo: 6 },
        siembra: ['registro_indautor', 'secreto_protegido'],
        dictamen: {
          veredicto: 'correcta',
          consecuencia:
            'El registro ante INDAUTOR se resuelve en semanas y te da una fecha cierta oponible. En paralelo, el algoritmo queda documentado como secreto industrial con acceso restringido y convenios firmados. Dos capas, cada una en su figura correcta.',
          fundamento: ['indautor-registro-declarativo', 'lfda-software', 'lfppi-secreto-industrial'],
          matiz:
            'Separaste bien lo que protege cada figura. El derecho de autor cubre la expresión del código, y el registro —aunque sea sólo declarativo, porque la protección nace con la creación— aporta prueba de autoría y fecha. El secreto industrial cubre la idea y la lógica, que el derecho de autor deja fuera, y existe únicamente si se adoptan medidas reales de resguardo.',
        },
      },
      {
        id: 'U2-11-c',
        verbo: 'POSPONER',
        etiqueta: 'Dejarlo para después; el código ya está protegido por el solo hecho de existir.',
        efectos: { reputacion: 0, riesgoLegal: 8, finanzas: 1, equipo: -2 },
        siembra: ['secreto_sin_proteger'],
        dictamen: {
          veredicto: 'insuficiente',
          consecuencia:
            'No se hace nada. Seis meses después, en un litigio por copia, la empresa tiene que probar desde cero cuándo escribió cada línea y con qué testigos.',
          fundamento: ['indautor-registro-declarativo', 'lfppi-secreto-industrial'],
          matiz:
            'La premisa es cierta y la conclusión no se sigue. La obra sí queda protegida desde su creación sin necesidad de registro, pero el registro existe para dar seguridad jurídica y servir de prueba. Tener el derecho y no poder acreditarlo equivale, en un juicio, a no tenerlo.',
        },
      },
    ],
    omision: {
      efectos: { reputacion: -2, riesgoLegal: 6, finanzas: -8, equipo: -2 },
      siembra: ['patente_fallida'],
      consecuencia:
        'Sin tu opinión técnica, Dirección contrató a un despacho que presentó la solicitud de patente. La negativa llegó cuatro meses después, con la factura ya pagada.',
    },
  },

  // ═══════════════════════════ U2-12 ═══════════════════════════
  {
    id: 'U2-12',
    acto: 2,
    unidad: 2,
    temas: ['propiedad-industrial', 'marcas', 'cumplimiento-normativo'],
    tipo: 'correo',
    etiquetaTipo: 'Correo — Despacho externo',
    remitente: { nombre: 'Said Moreno', puesto: 'Consultor en propiedad industrial', iniciales: 'SM', rol: 'auditor', expresion: 'urgente' },
    asunto: 'El nombre del producto ya está registrado',
    cuerpo:
      'Mala noticia: «SigmaPay» ya está registrado ante el IMPI por otra empresa en la misma clase, desde hace dos años. Ustedes llevan ocho meses usándolo en la app y en toda la campaña. Hay que decidir rápido.',
    adjunto: { etiqueta: 'busqueda_fonetica_impi.pdf', detalle: 'Registro previo vigente en la misma clase' },
    costoTiempo: 1,
    fichasConsultables: ['lfppi-marcas-impi', 'lfppi-2020', 'lfppi-delitos-industrial'],
    acciones: [
      {
        id: 'U2-12-a',
        verbo: 'PERSISTIR',
        etiqueta: 'Seguir usando el nombre; nosotros lo hicimos famoso primero.',
        efectos: { reputacion: -5, riesgoLegal: 24, finanzas: -10, equipo: -4 },
        siembra: ['marca_en_conflicto'],
        dictamen: {
          veredicto: 'incorrecta',
          consecuencia:
            'El titular registrado envía un requerimiento y luego solicita la declaración administrativa de infracción ante el IMPI. Sigma enfrenta el cese de uso, la retirada de la campaña y una posible indemnización, ocho meses más tarde que si hubiera actuado hoy.',
          fundamento: ['lfppi-marcas-impi', 'lfppi-delitos-industrial'],
          matiz:
            'En marcas rige el registro, no el uso ni la notoriedad adquirida: el derecho exclusivo nace con la inscripción ante el IMPI y corresponde a quien solicitó primero. Haber invertido en posicionar un signo ajeno no genera derechos; agrava el daño, porque multiplica el costo del cambio forzado.',
        },
      },
      {
        id: 'U2-12-b',
        verbo: 'REPLANTEAR',
        etiqueta: 'Cambiar el nombre, registrar el nuevo y hacer búsqueda previa de ahora en adelante.',
        efectos: { reputacion: -2, riesgoLegal: -18, finanzas: -8, equipo: 6 },
        siembra: ['marca_registrada', 'busqueda_previa_obligatoria'],
        dictamen: {
          veredicto: 'correcta',
          consecuencia:
            'El rebranding cuesta ocho semanas y buena parte del presupuesto de campaña. El nuevo signo pasa búsqueda fonética, se solicita el mismo día y la política interna se actualiza: ningún nombre comercial sale sin búsqueda previa.',
          fundamento: ['lfppi-marcas-impi', 'lfppi-2020'],
          matiz:
            'Asumir el costo ahora es la decisión barata: el riesgo de seguir usando el signo crece con cada peso invertido en difundirlo. La lección operativa es la búsqueda previa, que cuesta una fracción mínima de lo que acaba de costar su ausencia.',
        },
      },
      {
        id: 'U2-12-c',
        verbo: 'NEGOCIAR',
        etiqueta: 'Contactar al titular para intentar comprar o licenciar la marca.',
        efectos: { reputacion: 2, riesgoLegal: -4, finanzas: -6, equipo: 2 },
        siembra: ['negociacion_marca'],
        dictamen: {
          veredicto: 'insuficiente',
          consecuencia:
            'El titular responde en tres semanas y pide una cifra alta. Mientras se negocia, la app sigue publicada con el signo ajeno y el uso indebido continúa acumulándose día a día.',
          fundamento: ['lfppi-marcas-impi'],
          matiz:
            'La vía es legítima y puede terminar bien, pero no suspende la infracción mientras se negocia. Lo correcto era abrir la negociación y simultáneamente dejar de usar el signo o acordar una licencia provisional por escrito; negociar desde la infracción en curso debilita tu posición y aumenta la exposición.',
        },
      },
    ],
    omision: {
      efectos: { reputacion: -4, riesgoLegal: 20, finanzas: -8, equipo: -3 },
      siembra: ['marca_en_conflicto'],
      consecuencia:
        'El correo quedó sin respuesta y la campaña siguió su curso. El requerimiento del titular llegó tres semanas después, dirigido a Dirección General.',
    },
  },

  // ═══════════════════════════ U2-13 ═══════════════════════════
  {
    id: 'U2-13',
    acto: 2,
    unidad: 2,
    temas: ['secreto-industrial', 'propiedad-industrial', 'etica-empleados-usuarios'],
    tipo: 'ticket',
    etiquetaTipo: 'Ticket #5233 — Seguridad',
    remitente: { nombre: 'Joaquín Ramírez', puesto: 'Administrador de Sistemas', iniciales: 'JR', rol: 'auditor', expresion: 'urgente' },
    asunto: 'Descarga masiva antes de una renuncia',
    cuerpo:
      'Un desarrollador que renuncia el viernes descargó el repositorio completo y la documentación del motor de reglas a un disco personal. Se va a la competencia. ¿Qué hacemos? Nunca firmó convenio de confidencialidad.',
    adjunto: { etiqueta: 'log_descargas.csv', detalle: '3.4 GB en dos sesiones nocturnas' },
    costoTiempo: 2,
    fichasConsultables: ['lfppi-secreto-industrial', 'cpf-210-211-secretos', 'lfda-software'],
    acciones: [
      {
        id: 'U2-13-a',
        verbo: 'AMENAZAR',
        etiqueta: 'Mandarle un requerimiento penal inmediato por robo de secretos.',
        efectos: { reputacion: -4, riesgoLegal: 12, finanzas: -5, equipo: -8 },
        siembra: ['amenaza_sin_sustento'],
        dictamen: {
          veredicto: 'incorrecta',
          consecuencia:
            'Su abogado contesta en dos días con una pregunta simple: qué medidas adoptó Sigma para preservar la confidencialidad de esa información. No hay convenio, no hay clasificación, no hay control de accesos. El requerimiento se desinfla.',
          fundamento: ['lfppi-secreto-industrial', 'cpf-210-211-secretos'],
          matiz:
            'El secreto industrial sólo existe jurídicamente si el titular adoptó medios suficientes para preservar su confidencialidad y restringir el acceso. Sin convenios ni control documentado, la información es valiosa pero no es secreto protegido, y una amenaza penal que no puede sostenerse debilita la posición de la empresa.',
        },
      },
      {
        id: 'U2-13-b',
        verbo: 'ASEGURAR',
        etiqueta: 'Documentar el incidente, revocar accesos, formalizar la entrevista de salida y blindar el secreto hacia adelante.',
        efectos: { reputacion: 4, riesgoLegal: -16, finanzas: -4, equipo: 7 },
        siembra: ['secreto_protegido', 'control_accesos_salida'],
        dictamen: {
          veredicto: 'correcta',
          consecuencia:
            'Se levanta acta con los registros de descarga, se revocan credenciales el mismo día y en la entrevista de salida firma reconocimiento del deber de reserva. En paralelo, arranca la clasificación de información y los convenios para toda la plantilla.',
          fundamento: ['lfppi-secreto-industrial', 'cpf-210-211-secretos', 'lfda-software'],
          matiz:
            'La prueba que faltaba se construye ahora: el acta y los registros acreditan la conducta, y el deber de reserva del empleado sobre lo conocido por razón de su puesto existe con independencia del convenio. Lo urgente es el caso, lo importante es que el próximo incidente encuentre a la empresa con el secreto efectivamente protegido.',
        },
      },
      {
        id: 'U2-13-c',
        verbo: 'OMITIR',
        etiqueta: 'Dejarlo ir sin hacer ruido para no complicar su salida.',
        efectos: { reputacion: 0, riesgoLegal: 16, finanzas: -6, equipo: -6 },
        siembra: ['secreto_sin_proteger', 'fuga_de_conocimiento'],
        dictamen: {
          veredicto: 'incorrecta',
          consecuencia:
            'Se va el viernes con los 3.4 GB. Cinco meses después, la competencia lanza un producto sospechosamente parecido y no hay un solo documento que permita sostener nada.',
          fundamento: ['lfppi-secreto-industrial'],
          matiz:
            'La omisión no es neutral: consolida la pérdida. Ni siquiera hacía falta iniciar un conflicto, bastaba documentar el hecho y revocar accesos para conservar la posibilidad de actuar después. Sin registro del incidente, la empresa renunció a toda acción futura sin haberlo decidido conscientemente.',
        },
      },
    ],
    omision: {
      efectos: { reputacion: -2, riesgoLegal: 18, finanzas: -6, equipo: -7 },
      siembra: ['secreto_sin_proteger', 'fuga_de_conocimiento'],
      consecuencia:
        'Nadie revocó los accesos. El desarrollador conservó su cuenta activa durante nueve días después de su último día laboral.',
    },
  },

  // ═══════════════════════════ U2-14 ═══════════════════════════
  {
    id: 'U2-14',
    acto: 2,
    unidad: 2,
    temas: ['auditoria-codigo', 'licenciamiento', 'propiedad-intelectual'],
    tipo: 'pr',
    etiquetaTipo: 'Revisión de código — Due diligence',
    remitente: { nombre: 'Said Moreno', puesto: 'Auditor externo de licenciamiento', iniciales: 'SM', rol: 'auditor', expresion: 'neutral' },
    asunto: 'Hallazgos de la auditoría legal de código',
    cuerpo:
      'El inversionista pide inventario de componentes antes de cerrar la ronda. Encontré 312 dependencias, 41 sin licencia declarada y una biblioteca copyleft fuerte dentro del módulo que ustedes distribuyen como propietario.',
    adjunto: { etiqueta: 'hallazgos_sca.csv', detalle: '312 dependencias · 41 sin licencia · 1 copyleft en módulo distribuido' },
    costoTiempo: 2,
    fichasConsultables: ['auditoria-codigo-licencias', 'licencias-copyleft', 'lfda-software'],
    acciones: [
      {
        id: 'U2-14-a',
        verbo: 'MAQUILLAR',
        etiqueta: 'Entregar el inventario sin mencionar la biblioteca copyleft.',
        efectos: { reputacion: 3, riesgoLegal: 26, finanzas: 8, equipo: -10 },
        siembra: ['gpl_oculta_en_due_diligence'],
        dictamen: {
          veredicto: 'incorrecta',
          consecuencia:
            'La ronda cierra en seis semanas. El equipo técnico del inversionista corre su propio análisis cuatro meses después, encuentra la biblioteca y activa la cláusula de declaraciones falsas del contrato de inversión.',
          fundamento: ['auditoria-codigo-licencias', 'licencias-copyleft'],
          matiz:
            'Ocultar un hallazgo en una due diligence transforma un problema de licenciamiento —resoluble— en una declaración falsa frente al inversionista, que ya no lo es. Y el incumplimiento de la licencia copyleft sigue intacto debajo: incorporar ese código a un producto propietario que se distribuye obliga a liberar el código fuente correspondiente.',
        },
      },
      {
        id: 'U2-14-b',
        verbo: 'REMEDIAR',
        etiqueta: 'Declarar todo, sustituir la biblioteca copyleft y establecer control permanente de licencias.',
        efectos: { reputacion: 8, riesgoLegal: -20, finanzas: -10, equipo: 8 },
        siembra: ['sbom_implementado', 'licencias_saneadas'],
        dictamen: {
          veredicto: 'correcta',
          consecuencia:
            'Sustituir la biblioteca cuesta tres semanas de desarrollo y resolver las 41 dependencias sin licencia, dos más. El inventario entra al pipeline: ninguna dependencia nueva se integra sin licencia declarada y compatible. El inversionista baja la valuación un poco y cierra igual.',
          fundamento: ['auditoria-codigo-licencias', 'licencias-copyleft', 'lfda-software'],
          matiz:
            'La auditoría legal de código no es un trámite previo a la ronda, es un control continuo: por eso lo decisivo fue meter el inventario al pipeline y no sólo limpiar una vez. Y declarar el hallazgo con su plan de remediación es lo que convierte un pasivo oculto en un riesgo gestionado.',
        },
      },
      {
        id: 'U2-14-c',
        verbo: 'MINIMIZAR',
        etiqueta: 'Sustituir sólo la copyleft y dejar las 41 sin licencia como están.',
        efectos: { reputacion: 2, riesgoLegal: 8, finanzas: -4, equipo: 2 },
        siembra: ['licencias_pendientes'],
        dictamen: {
          veredicto: 'insuficiente',
          consecuencia:
            'Se resuelve el hallazgo más visible. Las 41 dependencias sin licencia declarada siguen en producción y nadie sabe qué obligaciones traen; dos de ellas resultarán incompatibles en la siguiente revisión.',
          fundamento: ['auditoria-codigo-licencias'],
          matiz:
            'Atendiste el riesgo identificado y dejaste intacto el riesgo desconocido, que suele ser mayor. Una dependencia sin licencia declarada no es una dependencia libre: es una cuya licencia la empresa no ha verificado, y mientras no lo haga no puede afirmar que distribuye software lícito.',
        },
      },
    ],
    omision: {
      efectos: { reputacion: -4, riesgoLegal: 22, finanzas: -6, equipo: -5 },
      siembra: ['gpl_oculta_en_due_diligence'],
      consecuencia:
        'El inventario se entregó tal como lo generó la herramienta, sin revisión ni plan de remediación. El inversionista marcó el expediente como hallazgo abierto.',
    },
  },
]
