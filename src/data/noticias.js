/**
 * TICKER DE NOTICIAS — titulares que reaccionan al estado de la partida.
 *
 * Es el espejo narrativo de las siembras: lo que decidiste en privado acaba
 * saliendo en el noticiero corporativo. Contenido puro, sin lógica de juego.
 */

/** Titulares disparados por una bandera sembrada. */
export const NOTICIAS_POR_SIEMBRA = {
  acoso_ignorado: {
    tono: 'malo',
    texto:
      'ÚLTIMA HORA: Extrabajadora del sector TI denuncia en redes un caso de violencia laboral no atendido por su empresa',
  },
  acoso_sin_registro: {
    tono: 'alerta',
    texto:
      'Especialistas advierten: la NOM-035 exige registro documentado; los acuerdos informales no acreditan cumplimiento',
  },
  evidencia_destruida: {
    tono: 'malo',
    texto:
      'ALERTA: Peritos señalan que la eliminación de registros internos agrava la posición jurídica del patrón',
  },
  protocolo_activado: {
    tono: 'bueno',
    texto:
      'Sigma Soluciones activa su protocolo de violencia laboral y suma puntos en el índice de clima organizacional',
  },
  deuda_tecnica_oculta: {
    tono: 'alerta',
    texto:
      'Reportan inconsistencias en altas de clientes de una firma de software en Morelos; la empresa no ha emitido postura',
  },
  practica_feature_flag: {
    tono: 'bueno',
    texto:
      'Buenas prácticas: equipos de desarrollo mexicanos adoptan banderas de función para liberar sin comprometer calidad',
  },
  codigo_gpl_en_prod: {
    tono: 'malo',
    texto:
      'Comunidad de software libre detecta código bajo licencia copyleft incorporado en un producto propietario',
  },
  vigilancia_sin_aviso: {
    tono: 'malo',
    texto:
      'ÚLTIMA HORA: Crecen las quejas por monitoreo de empleados sin aviso de privacidad previo en empresas del sector',
  },
  precedente_jurídico_interno: {
    tono: 'bueno',
    texto:
      'Área jurídica de Sigma formaliza su política de monitoreo laboral con aviso previo y criterio de proporcionalidad',
  },
  fuga_de_investigacion: {
    tono: 'malo',
    texto:
      'Investigación interna comprometida: fuentes señalan que el personal fue alertado antes de la revisión',
  },
  sesgo_rh_activo: {
    tono: 'malo',
    texto:
      'Organizaciones civiles documentan filtros automatizados de reclutamiento con sesgo por edad y código postal',
  },
  resenas_falsas: {
    tono: 'malo',
    texto: 'PROFECO advierte sobre reseñas fabricadas en plataformas de comercio electrónico',
  },
  llave_expuesta: {
    tono: 'alerta',
    texto:
      'Investigadores de seguridad reportan credenciales de nube expuestas en repositorios públicos del sector',
  },
  portal_inaccesible: {
    tono: 'alerta',
    texto:
      'Usuarios con discapacidad visual reportan portales corporativos inoperables con lector de pantalla',
  },

  // ─────────────── Acto II · Unidad II ───────────────
  aviso_copiado: {
    tono: 'malo',
    texto:
      'Detectan avisos de privacidad copiados entre empresas: especialistas advierten que no acreditan el tratamiento real',
  },
  aviso_propio: {
    tono: 'bueno',
    texto: 'Sigma publica un aviso de privacidad con finalidades diferenciadas y medios de contacto para derechos ARCO',
  },
  tratamiento_sin_aviso: {
    tono: 'malo',
    texto: 'ÚLTIMA HORA: Aplicación recabó datos de usuarios durante cinco días sin aviso de privacidad disponible',
  },
  datos_sensibles_sin_base: {
    tono: 'malo',
    texto: 'Trabajadores denuncian que un portal corporativo exige declarar padecimientos y religión para acceder a la nómina',
  },
  minimizacion_aplicada: {
    tono: 'bueno',
    texto: 'Buenas prácticas: empresa morelense reduce a un solo campo opcional la captura de datos sensibles de su plantilla',
  },
  arco_desatendido: {
    tono: 'malo',
    texto: 'Crecen las quejas por solicitudes de acceso a datos personales que las empresas simplemente no responden',
  },
  arco_atendido: {
    tono: 'bueno',
    texto: 'Sigma documenta su procedimiento de atención a derechos ARCO tras resolver su primera solicitud de acceso',
  },
  arco_obstaculizado: {
    tono: 'alerta',
    texto: 'Especialistas: exigir presencia física al titular que ya acreditó identidad obstaculiza el ejercicio de sus derechos',
  },
  registros_fiscales_destruidos: {
    tono: 'malo',
    texto: 'ALERTA: Empresa destruye comprobantes fiscales de dos ejercicios al atender mal una solicitud de cancelación',
  },
  bloqueo_documentado: {
    tono: 'bueno',
    texto: 'Caso de referencia: cancelación parcial con bloqueo de datos sujetos a conservación fiscal, con negativa motivada',
  },
  fuga_no_notificada: {
    tono: 'malo',
    texto: 'ÚLTIMA HORA: Reportan respaldo con 23 mil registros expuesto cinco semanas sin que se avisara a los titulares',
  },
  notificacion_oportuna: {
    tono: 'bueno',
    texto: 'Sigma notifica una vulneración de seguridad a los titulares afectados y publica su informe de causa raíz',
  },
  notificacion_parcial: {
    tono: 'alerta',
    texto: 'Analistas cuestionan a empresas que reportan incidentes a la autoridad pero no avisan a los usuarios afectados',
  },
  encargado_sin_contrato: {
    tono: 'malo',
    texto: 'Proveedor de analítica anuncia que usará datos de sus clientes para entrenar modelos propios; no había cláusula que lo impidiera',
  },
  contrato_encargado: {
    tono: 'bueno',
    texto: 'Sigma firma cláusula de tratamiento de datos con su proveedor de analítica: sin uso propio y con supresión al término',
  },
  peticion_mal_respondida: {
    tono: 'alerta',
    texto: 'Ciudadano denuncia opacidad de un proveedor municipal tras no recibir orientación sobre la vía correcta de acceso',
  },
  transparencia_proactiva: {
    tono: 'bueno',
    texto: 'Proveedor municipal orienta a un ciudadano hacia la plataforma de transparencia y facilita el acceso a la información',
  },
  transparencia_obstruida: {
    tono: 'malo',
    texto: 'URGENTE: Unidad de Transparencia reporta que un proveedor se negó a entregar entregables pagados con recursos públicos',
  },
  clasificacion_documental: {
    tono: 'bueno',
    texto: 'Entregan información pública con clasificación motivada: se reserva sólo la arquitectura de seguridad',
  },
  confidencialidad_rota: {
    tono: 'malo',
    texto: 'ALERTA: Diagramas de red y credenciales de integración terminan publicados en un portal de transparencia',
  },
  censura_previa: {
    tono: 'malo',
    texto: 'ÚLTIMA HORA: Empresa bloquea la cuenta del usuario que reportó una falla de seguridad; la publicación se viraliza',
  },
  respuesta_transparente: {
    tono: 'bueno',
    texto: 'Sigma reconoce públicamente dos de los tres fallos reportados por un usuario y compromete fecha de corrección',
  },
  hallazgo_ignorado: {
    tono: 'alerta',
    texto: 'Vulnerabilidad descrita públicamente hace semanas sigue sin corregirse en una plataforma del sector',
  },
  credito_autoral_negado: {
    tono: 'malo',
    texto: 'Desarrolladora denuncia que su autoría fue omitida en la memoria de un congreso pese a firmar el 91 % del código',
  },
  credito_autoral_reconocido: {
    tono: 'bueno',
    texto: 'Empresa corrige la atribución de autoría de su motor de reglas y suma archivo de créditos a su repositorio',
  },
  patente_fallida: {
    tono: 'alerta',
    texto: 'IMPI niega solicitudes de patente de software: los programas de computación no se consideran invenciones',
  },
  registro_indautor: {
    tono: 'bueno',
    texto: 'Aumentan los registros de programas de computación ante INDAUTOR como medio de prueba de autoría y fecha',
  },
  secreto_protegido: {
    tono: 'bueno',
    texto: 'Sigma clasifica su algoritmo como secreto industrial con accesos restringidos y convenios de confidencialidad firmados',
  },
  secreto_sin_proteger: {
    tono: 'malo',
    texto: 'Especialistas recuerdan que sin medidas de resguardo documentadas no existe secreto industrial que la ley pueda proteger',
  },
  marca_en_conflicto: {
    tono: 'malo',
    texto: 'URGENTE: Titular registrado ante el IMPI requiere el cese de uso de un signo utilizado por una empresa del sector',
  },
  marca_registrada: {
    tono: 'bueno',
    texto: 'Sigma completa el rebranding de su producto y solicita el registro marcario tras búsqueda fonética previa',
  },
  fuga_de_conocimiento: {
    tono: 'malo',
    texto: 'Competidor lanza un producto notablemente similar meses después de la salida de un desarrollador del sector',
  },
  gpl_oculta_en_due_diligence: {
    tono: 'malo',
    texto: 'ALERTA: Inversionistas activan cláusulas de declaraciones falsas al detectar código copyleft no declarado en auditorías',
  },
  sbom_implementado: {
    tono: 'bueno',
    texto: 'Sigma integra inventario de componentes a su pipeline: ninguna dependencia entra sin licencia declarada y compatible',
  },
  licencias_pendientes: {
    tono: 'alerta',
    texto: 'Auditorías detectan decenas de dependencias sin licencia declarada operando en ambientes productivos',
  },

  // ─────────────── Acto III · Unidad III ───────────────
  raee_sin_plan_manejo: {
    tono: 'malo',
    texto: 'PROFEPA inspecciona acopiador irregular: aparecen equipos de cómputo corporativos sin manifiesto de entrega',
  },
  plan_manejo_raee: {
    tono: 'bueno',
    texto: 'Sigma entrega 80 equipos a un gestor autorizado con manifiestos y certificado de destrucción por lote',
  },
  raee_acumulado: {
    tono: 'alerta',
    texto: 'Protección Civil observa almacenamiento prolongado de residuos tecnológicos en instalaciones del sector privado',
  },
  datos_en_equipo_donado: {
    tono: 'malo',
    texto: 'ÚLTIMA HORA: Recuperan nóminas y expedientes de clientes en equipos donados a una secundaria tras un simple formateo',
  },
  borrado_seguro: {
    tono: 'bueno',
    texto: 'Donación de equipo de cómputo con certificado de borrado seguro por número de serie: el modelo que piden los auditores',
  },
  acceso_ilicito_no_denunciado: {
    tono: 'malo',
    texto: 'Listado de clientes de una firma tecnológica aparece a la venta en foros; no existe denuncia previa del incidente',
  },
  denuncia_presentada: {
    tono: 'bueno',
    texto: 'Sigma preserva evidencia con cadena de custodia y denuncia el acceso ilícito a sus sistemas',
  },
  hackback_realizado: {
    tono: 'malo',
    texto: 'ALERTA: Especialistas advierten que el contraataque informático constituye el mismo delito que se pretende perseguir',
  },
  insider_no_atendido: {
    tono: 'malo',
    texto: 'Cartera completa de clientes llega a un competidor tras semanas de exportaciones nocturnas sin supervisión',
  },
  insider_contenido: {
    tono: 'bueno',
    texto: 'Empresa limita la exportación masiva de su CRM a perfiles autorizados y documenta el incidente con auditoría',
  },
  incidente_financiero_negado: {
    tono: 'malo',
    texto: 'URGENTE: Institución financiera acredita consultas irregulares con credenciales de un proveedor que negó los hechos',
  },
  cooperacion_financiera: {
    tono: 'bueno',
    texto: 'Proveedor tecnológico revoca credenciales en una hora y entrega al banco línea de tiempo y causa raíz del incidente',
  },
  phishing_contenido: {
    tono: 'bueno',
    texto: 'Sigma contiene una campaña de phishing en 40 minutos, preserva el correo y presenta denuncia por fraude',
  },
  phishing_sin_denuncia: {
    tono: 'alerta',
    texto: 'Campañas de phishing reinciden contra las mismas empresas: marcar como spam destruye la evidencia del engaño',
  },
  cultura_de_silencio: {
    tono: 'malo',
    texto: 'Expertos alertan: sancionar a quien reporta incidentes elimina la detección temprana en las organizaciones',
  },
  fraude_denunciado: {
    tono: 'bueno',
    texto: 'Aviso oportuno al banco permite retener la mayor parte de una transferencia fraudulenta por suplantación de identidad',
  },
  fraude_oculto: {
    tono: 'malo',
    texto: 'ÚLTIMA HORA: Faltante de 480 mil pesos aparece sin explicación en auditoría tras un fraude que no se reportó',
  },
  control_doble_firma: {
    tono: 'bueno',
    texto: 'Empresas del sector adoptan doble confirmación por canal distinto para cualquier cambio de cuenta bancaria',
  },
  datos_tarjetas_ocultos: {
    tono: 'malo',
    texto: 'ALERTA: Hallan 2,300 números de tarjeta sin cifrar en un servidor de pruebas expuesto durante cuatro meses',
  },
  incidente_tarjetas_atendido: {
    tono: 'bueno',
    texto: 'Sigma aísla, investiga y purga con constancia datos de tarjetas en pruebas; prohíbe el uso de datos reales en desarrollo',
  },
  rescate_pagado: {
    tono: 'malo',
    texto: 'URGENTE: Grupo de ransomware reincide contra una empresa que ya había pagado un rescate meses antes',
  },
  rescate_rechazado: {
    tono: 'bueno',
    texto: 'Empresa morelense se niega a pagar un rescate, restaura desde respaldos fuera de línea y denuncia el ataque',
  },
  accion_pi_encauzada: {
    tono: 'bueno',
    texto: 'Declaración de infracción ante el IMPI detiene en seis semanas el uso indebido de una marca del sector tecnológico',
  },
  tolerancia_infraccion: {
    tono: 'malo',
    texto: 'Taller vende copias de un sistema con logotipo ajeno y abre sucursales ante la pasividad del titular de la marca',
  },
  interceptacion_ilegal: {
    tono: 'malo',
    texto: 'ÚLTIMA HORA: Trabajadores descubren software de interceptación de mensajería instalado en equipos corporativos',
  },
  politica_monitoreo_licita: {
    tono: 'bueno',
    texto: 'Sigma aprueba una política de uso de recursos informáticos con aviso previo y sin acceso al contenido de comunicaciones',
  },
  delito_encubierto: {
    tono: 'malo',
    texto: 'ALERTA: Empresa identificó al responsable de difundir contenido íntimo desde un equipo corporativo y no lo reportó',
  },
  delito_denunciado: {
    tono: 'bueno',
    texto: 'Empresa acompaña la denuncia de la víctima y pone a disposición de la autoridad los registros preservados',
  },
  transferencia_internacional_ilegal: {
    tono: 'malo',
    texto: 'Usuario presenta queja por transferencia internacional de sus datos a un despacho extranjero sin base legal',
  },
  cooperacion_internacional_correcta: {
    tono: 'bueno',
    texto: 'Proveedor mexicano preserva evidencia y exige la vía de asistencia jurídica internacional antes de entregar datos',
  },
  ia_sin_gobernanza: {
    tono: 'malo',
    texto: 'Cliente europeo descarta a un proveedor mexicano por falta de documentación de gobernanza de su modelo de IA',
  },
  ia_gobernada: {
    tono: 'bueno',
    texto: 'Sigma documenta gestión de riesgos, análisis de sesgos y supervisión humana de su modelo de scoring crediticio',
  },
  declaracion_falsa_ia: {
    tono: 'malo',
    texto: 'URGENTE: Auditoría encuentra nueve controles declarados como existentes que nunca se implementaron',
  },
  programa_compliance: {
    tono: 'bueno',
    texto: 'Empresas del sector adoptan programas de cumplimiento documentados para acreditar debido control en su organización',
  },

  // ─────────────── Acto I · Unidad I (cierre) ───────────────
  codigo_sin_leer: {
    tono: 'alerta',
    texto: 'Estudio: nueve de cada diez trabajadores firman el código de conducta sin haberlo leído',
  },
  codigo_leido: {
    tono: 'bueno',
    texto: 'Nuevo responsable de TI documenta por escrito las brechas del código de conducta el día de su ingreso',
  },
  expediente_incompleto: {
    tono: 'alerta',
    texto: 'Recursos Humanos reporta expedientes de ingreso sin cerrar en áreas técnicas del sector',
  },
  licencias_verificadas: {
    tono: 'bueno',
    texto: 'Equipo de desarrollo adopta la práctica de declarar procedencia y licencia de cada fragmento externo en sus revisiones',
  },
  filtro_sin_sesgo: {
    tono: 'bueno',
    texto: 'Empresa morelense rediseña su filtro de currículos sobre competencias verificables y diversifica su contratación',
  },
  marketing_etico: {
    tono: 'bueno',
    texto: 'Campaña de reseñas reales revela a una empresa dos fallos de producto que su equipo desconocía',
  },
  gestion_de_secretos: {
    tono: 'bueno',
    texto: 'Sigma incorpora análisis automático de secretos en cada commit tras rotar una credencial expuesta',
  },
  accesibilidad_adoptada: {
    tono: 'bueno',
    texto: 'Portal corporativo adopta WCAG 2.1 nivel AA como criterio de aceptación en su definición de terminado',
  },
  codigo_declarativo: {
    tono: 'alerta',
    texto: 'Especialistas advierten sobre códigos de conducta que enuncian valores sin procedimiento ni sanción aplicable',
  },
  codigo_operativo: {
    tono: 'bueno',
    texto: 'Sigma publica un Código de Conducta con procedimiento de denuncia, responsables y medidas disciplinarias',
  },
  procedimiento_denuncia: {
    tono: 'bueno',
    texto: 'Entra en operación un canal de denuncia interna con protección expresa para quien reporta',
  },
  codigo_inoperante: {
    tono: 'alerta',
    texto: 'Manual de conducta de sesenta páginas firmado como leído en siete minutos promedio por la plantilla',
  },
  sin_codigo_conducta: {
    tono: 'malo',
    texto: 'ALERTA: Área de tecnología cierra el ejercicio sin código de conducta ni procedimiento de denuncia',
  },

  // ─────────────── Acto IV · Unidad IV ───────────────
  scraping_sin_base: {
    tono: 'malo',
    texto: 'ÚLTIMA HORA: Red social bloquea a una empresa mexicana por extracción masiva de 40 mil perfiles identificables',
  },
  investigacion_etica: {
    tono: 'bueno',
    texto: 'Estudio de mercado con muestra consentida y datos anonimizados: el modelo que piden los comités de ética',
  },
  datos_expuestos_en_redes: {
    tono: 'malo',
    texto: 'URGENTE: Cuenta corporativa difunde folio, correo y monto de contrato de un cliente en una discusión pública',
  },
  politica_redes_sociales: {
    tono: 'bueno',
    texto: 'Sigma aprueba su política de redes sociales: sin datos de clientes y con escalamiento a jurídico ante reclamos',
  },
  sdk_copyleft_fuerte: {
    tono: 'alerta',
    texto: 'Integradores abandonan un SDK publicado bajo copyleft fuerte por incompatibilidad con sus productos propietarios',
  },
  licenciamiento_estrategico: {
    tono: 'bueno',
    texto: 'SDK bajo Apache 2.0 suma catorce integraciones en un trimestre con el servicio central propietario intacto',
  },
  sdk_sin_licencia: {
    tono: 'malo',
    texto: 'Áreas legales prohíben el uso de un SDK publicado sin licencia declarada: sin permiso expreso no hay autorización',
  },
  atribuciones_omitidas: {
    tono: 'malo',
    texto: 'Mantenedores de software libre exigen cumplimiento a una app que omitió los avisos de 63 bibliotecas MIT y BSD',
  },
  atribuciones_automatizadas: {
    tono: 'bueno',
    texto: 'Aplicación genera su pantalla de avisos legales en cada compilación desde el inventario de componentes',
  },
  atribuciones_parciales: {
    tono: 'alerta',
    texto: 'Avisos de atribución archivados en el repositorio no llegan al usuario que recibe el producto distribuido',
  },
  invencion_no_protegida: {
    tono: 'malo',
    texto: 'Empresa agroindustrial patenta un método equivalente al desarrollado por un proveedor que nunca lo protegió',
  },
  proteccion_en_capas: {
    tono: 'bueno',
    texto: 'Sigma protege su sistema de riego en tres capas: patente del método, derecho de autor del código y secreto industrial',
  },
  checkout_no_conforme: {
    tono: 'malo',
    texto: 'PROFECO recibe quejas por cargos de envío no informados antes de cerrar la compra en una tienda en línea',
  },
  comercio_conforme: {
    tono: 'bueno',
    texto: 'Tienda en línea desglosa costos desde el primer paso y reduce a catorce sus reclamaciones de temporada',
  },
  dark_patterns_activos: {
    tono: 'malo',
    texto: 'URGENTE: Abren procedimiento contra una plataforma por impedir la cancelación de suscripciones desde la aplicación',
  },
  diseno_honesto: {
    tono: 'bueno',
    texto: 'Cancelación simétrica: una plataforma permite darse de baja por el mismo medio por el que se contrata',
  },
  sello_falso: {
    tono: 'malo',
    texto: 'ALERTA: Detectan sellos de certificación y leyendas de aval institucional en un sitio que no cuenta con ninguno',
  },
  adopcion_nmx: {
    tono: 'bueno',
    texto: 'Comercio electrónico comunica medidas verificables en lugar de sellos mientras adopta formalmente la NMX-COE-001-SCFI',
  },
  modelo_sesgado_en_produccion: {
    tono: 'malo',
    texto: 'ÚLTIMA HORA: Modelo de scoring crediticio opera con una brecha de 48 puntos de aprobación entre zonas de ingreso comparable',
  },
  modelo_auditado: {
    tono: 'bueno',
    texto: 'Auditoría de sesgo reduce de 48 a 9 puntos la brecha de aprobación de un modelo de scoring crediticio',
  },
  auditoria_algoritmica: {
    tono: 'bueno',
    texto: 'Crece la práctica de auditar resultados por grupo y no sólo las variables de entrada de los modelos',
  },
  ia_prohibida_sin_alternativa: {
    tono: 'alerta',
    texto: 'Prohibiciones de IA sin alternativa autorizada desplazan el uso a dispositivos personales fuera de todo control',
  },
  explicabilidad_implementada: {
    tono: 'bueno',
    texto: 'Sigma entrega a un cliente el desglose de variables determinantes de su evaluación y la vía de revisión humana',
  },
  explicacion_denegada: {
    tono: 'malo',
    texto: 'ALERTA: «Lo decidió el sistema» no es motivación suficiente frente a una reclamación por decisión automatizada',
  },
}

/** Titulares por umbral de medidor. */
export const NOTICIAS_POR_MEDIDOR = [
  {
    clave: 'riesgoLegal',
    prueba: (v) => v >= 70,
    tono: 'malo',
    texto: 'URGENTE: Analistas ubican a la empresa en zona de riesgo regulatorio alto',
  },
  {
    clave: 'riesgoLegal',
    prueba: (v) => v <= 15,
    tono: 'bueno',
    texto: 'Sigma Soluciones reduce su exposición regulatoria por debajo del promedio del sector',
  },
  {
    clave: 'equipo',
    prueba: (v) => v <= 25,
    tono: 'malo',
    texto: 'Reportan fuga de talento en el área de TI de una empresa morelense',
  },
  {
    clave: 'equipo',
    prueba: (v) => v >= 85,
    tono: 'bueno',
    texto: 'El área de TI de Sigma encabeza la encuesta interna de clima laboral',
  },
  {
    clave: 'finanzas',
    prueba: (v) => v <= 25,
    tono: 'malo',
    texto: 'Dirección General congela el presupuesto de Tecnologías de la Información',
  },
  {
    clave: 'reputacion',
    prueba: (v) => v >= 85,
    tono: 'bueno',
    texto: 'Sigma Soluciones es citada como caso de buenas prácticas en cumplimiento normativo',
  },
  {
    clave: 'reputacion',
    prueba: (v) => v <= 25,
    tono: 'malo',
    texto: 'Clientes institucionales revisan sus contratos con la empresa tras cuestionamientos públicos',
  },
]

/** Relleno de ambiente: siempre hay algo en la cinta. */
export const NOTICIAS_AMBIENTE = [
  { tono: 'neutro', texto: 'Mercados: el peso cierra estable frente al dólar' },
  {
    tono: 'neutro',
    texto: 'Secretaría Anticorrupción y Buen Gobierno publica criterios para avisos de privacidad',
  },
  { tono: 'neutro', texto: 'IMPI reporta aumento en solicitudes de registro de marca del sector tecnológico' },
  { tono: 'neutro', texto: 'Clima en Cuernavaca: 26 °C, cielo despejado' },
  { tono: 'neutro', texto: 'INDAUTOR recuerda que el software se protege por derecho de autor, no por patente' },
  { tono: 'neutro', texto: 'Especialistas debaten la regulación de inteligencia artificial en México' },
]

/** Construye la cinta a partir del estado de la partida. */
export function construirTitulares(partida) {
  if (!partida?.iniciada) return NOTICIAS_AMBIENTE

  const titulares = []

  for (const siembra of partida.siembras ?? []) {
    const n = NOTICIAS_POR_SIEMBRA[siembra]
    if (n) titulares.push(n)
  }

  for (const regla of NOTICIAS_POR_MEDIDOR) {
    const valor = partida.medidores?.[regla.clave]
    if (valor != null && regla.prueba(valor)) titulares.push(regla)
  }

  // Siempre intercalamos ambiente para que la cinta nunca quede corta.
  const ambiente = NOTICIAS_AMBIENTE.slice(0, Math.max(2, 5 - titulares.length))
  return titulares.length > 0 ? [...titulares, ...ambiente] : NOTICIAS_AMBIENTE
}
