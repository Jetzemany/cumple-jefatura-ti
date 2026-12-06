/**
 * Fichas del Expediente Legal — Unidad III · Delitos informáticos
 * Campos obligatorios: id, unidad, ordenamiento, articulo, titulo, resumen, naturaleza, vigencia
 */

export const FICHAS_U3 = [
  {
    id: 'cpf-211bis-acceso-ilicito',
    unidad: 3,
    ordenamiento: 'Código Penal Federal',
    articulo: 'Arts. 211 bis 1 al 211 bis 7',
    titulo: 'Acceso ilícito a sistemas y equipos de informática',
    resumen:
      'Tipifica modificar, destruir o provocar pérdida de información, así como conocer o copiar información, en sistemas protegidos por algún mecanismo de seguridad y sin autorización. Las penas se agravan según el sujeto pasivo (particular, Estado, sistema financiero) y se incrementan cuando el autor tenía autorización de acceso o obtuvo provecho. Elemento clave del tipo: el sistema debe estar PROTEGIDO por un mecanismo de seguridad.',
    naturaleza: 'Ley penal federal — vinculante',
    vigencia: 'Vigente.',
    verificacion: 'contrastada',
    fuente: 'Estructura del Capítulo II, Título Noveno del CPF cotejada contra compilaciones oficiales, dic. 2026.',
  },
  {
    id: 'budapest-estatus-mexico',
    unidad: 3,
    ordenamiento: 'Convenio sobre la Ciberdelincuencia (Convenio de Budapest, CETS 185)',
    articulo: 'Estatus de México',
    titulo: 'México NO es Estado Parte del Convenio de Budapest',
    resumen:
      'Es el principal instrumento internacional en materia de ciberdelincuencia y evidencia electrónica, abierto a firma en 2001 y en vigor internacionalmente desde el 01/07/2004. México participa como observador y ha sido formalmente invitado a adherirse, pero no ha concluido el proceso: no es Estado Parte. Consecuencia jurídica: no es derecho vigente en México; su valor es de referencia y armonización, no de aplicación directa. Afirmar que "México firmó Budapest" es el error clásico de la Unidad III.',
    naturaleza: 'Tratado internacional — NO vinculante para México (no es Estado Parte)',
    vigencia:
      'En vigor internacionalmente desde 2004. México sigue como observador invitado: el proceso de adhesión lleva más de una década abierto y el Senado ha emitido exhortos sucesivos para concluirlo. Confirmado a diciembre de 2026.',
    verificacion: 'contrastada',
    fuente: 'Estatus cotejado contra documentos del Consejo de Europa (programa de adhesión, julio 2026) y seguimiento legislativo del Senado.',
  },

  // ─────────────── Clasificación ───────────────
  {
    id: 'clasificacion-delitos-informaticos',
    unidad: 3,
    ordenamiento: 'Marco conceptual — clasificación doctrinal',
    articulo: 'Unidad III — Tipos de delitos informáticos',
    titulo: 'La TI como fin del delito y la TI como medio',
    resumen:
      'En los delitos informáticos PROPIOS el sistema es el objeto del ataque: acceso ilícito, destrucción de información, sabotaje. En los IMPROPIOS la tecnología es sólo el medio para cometer un delito tradicional: fraude, extorsión, amenazas, difusión de contenido íntimo. La distinción no es académica: determina qué tipo penal se invoca. Un phishing no se persigue como "delito informático" sino como fraude cometido por medios electrónicos.',
    naturaleza: 'Marco conceptual — no vinculante',
    vigencia: 'Permanente.',
  },

  // ─────────────── Código Penal Federal ───────────────
  {
    id: 'cpf-211bis1-particulares',
    unidad: 3,
    ordenamiento: 'Código Penal Federal',
    articulo: 'Art. 211 bis 1',
    titulo: 'Acceso ilícito a sistemas de particulares',
    resumen:
      'Modificar, destruir o provocar pérdida de información contenida en sistemas o equipos de informática protegidos por algún mecanismo de seguridad, sin autorización: seis meses a dos años de prisión y de cien a trescientos días multa. Sólo conocer o copiar esa información: tres meses a un año de prisión y de cincuenta a ciento cincuenta días multa. Elemento determinante del tipo: el sistema debe estar protegido por un mecanismo de seguridad; sin esa protección la conducta no encuadra aquí.',
    naturaleza: 'Ley penal federal — vinculante',
    vigencia: 'Vigente.',
    verificacion: 'contrastada',
    fuente: 'Texto cotejado contra la compilación del CPF (OEA/Consejo de Europa) y Cámara de Diputados, dic. 2026.',
  },
  {
    id: 'cpf-211bis-autorizados',
    unidad: 3,
    ordenamiento: 'Código Penal Federal',
    articulo: 'Arts. 211 bis 2, 211 bis 3 y 211 bis 7',
    titulo: 'Agravantes: sistemas del Estado, personal autorizado y provecho',
    resumen:
      'Sistemas del Estado (211 bis 2): modificar o destruir, de uno a cuatro años de prisión y de doscientos a seiscientos días multa; conocer o copiar, de seis meses a dos años. Quien estaba AUTORIZADO para acceder a sistemas del Estado y actúa indebidamente (211 bis 3) recibe de dos a ocho años por modificar o destruir, y de uno a cuatro por copiar. El 211 bis 7 aumenta las penas del capítulo hasta en una mitad cuando la información se utiliza en provecho propio o ajeno. Matiz decisivo: el abuso de autorización está tipificado para sistemas del Estado y del sistema financiero, no de forma general para cualquier empresa privada.',
    naturaleza: 'Ley penal federal — vinculante',
    vigencia: 'Vigente.',
    verificacion: 'contrastada',
    fuente: 'Penas cotejadas contra la compilación del CPF (OEA/Consejo de Europa), dic. 2026.',
  },
  {
    id: 'cpf-211bis-financiero',
    unidad: 3,
    ordenamiento: 'Código Penal Federal',
    articulo: 'Arts. 211 bis 4, 211 bis 5 y 211 bis 6',
    titulo: 'Sistemas de instituciones del sistema financiero',
    resumen:
      'Sin autorización (211 bis 4): modificar o destruir información en sistemas de instituciones del sistema financiero, de seis meses a cuatro años de prisión y de cien a seiscientos días multa; conocer o copiar, de tres meses a dos años. Para quien SÍ estaba autorizado y actúa indebidamente (211 bis 5) rigen los mismos rangos, y las penas se incrementan en una mitad si se trata de funcionarios o empleados de la propia institución financiera. El 211 bis 6 remite a la definición legal de qué instituciones integran el sistema financiero, de modo que el tipo no depende de la apreciación del juzgador.',
    naturaleza: 'Ley penal federal — vinculante',
    vigencia: 'Vigente.',
    verificacion: 'contrastada',
    fuente: 'Penas cotejadas contra la compilación del CPF (OEA/Consejo de Europa), dic. 2026.',
  },
  {
    id: 'cpf-386-fraude',
    unidad: 3,
    ordenamiento: 'Código Penal Federal',
    articulo: 'Art. 386',
    titulo: 'Fraude: el tipo que absorbe al phishing',
    resumen:
      'Comete fraude quien, engañando a alguien o aprovechándose del error en que se halla, se hace ilícitamente de alguna cosa o alcanza un lucro indebido. México no tiene un tipo federal autónomo de "fraude informático": el phishing, el fraude del CEO y las tiendas falsas se persiguen por este artículo, con la tecnología como medio. Los dos elementos que hay que acreditar son el engaño y el lucro indebido.',
    naturaleza: 'Ley penal federal — vinculante',
    vigencia: 'Vigente.',
  },
  {
    id: 'cpf-177-comunicaciones',
    unidad: 3,
    ordenamiento: 'Código Penal Federal',
    articulo: 'Art. 177',
    titulo: 'Intervención de comunicaciones privadas',
    resumen:
      'A quien intervenga comunicaciones privadas sin mandato de autoridad judicial competente se le aplican de seis a doce años de prisión y de trescientos a seiscientos días multa. Es el tipo con la pena más alta de todo el ámbito tecnológico de la Unidad III, y alcanza al área de TI que despliega la herramienta de interceptación por instrucción de la empresa. Ninguna política interna, contrato laboral ni orden del patrón sustituye la autorización judicial.',
    naturaleza: 'Ley penal federal — vinculante',
    vigencia: 'Vigente.',
    verificacion: 'contrastada',
    fuente: 'Pena cotejada contra compilaciones del CPF vigente, dic. 2026.',
  },
  {
    id: 'cpf-210-211-secretos',
    unidad: 3,
    ordenamiento: 'Código Penal Federal',
    articulo: 'Arts. 210 y 211',
    titulo: 'Revelación de secretos',
    resumen:
      'Se sanciona a quien, sin justa causa, con perjuicio de alguien y sin consentimiento del afectado, revele un secreto o comunicación reservada que conoce con motivo de su empleo, cargo o puesto. La pena se agrava cuando la revelación la hace quien presta servicios profesionales o técnicos. Es el tipo que alcanza al personal de TI que filtra información a la que accedió legítimamente por su función.',
    naturaleza: 'Ley penal federal — vinculante',
    vigencia: 'Vigente.',
  },
  {
    id: 'cpf-424bis-autor',
    unidad: 3,
    ordenamiento: 'Código Penal Federal',
    articulo: 'Art. 424 bis',
    titulo: 'Delitos contra los derechos de autor',
    resumen:
      'Se imponen de tres a diez años de prisión y de dos mil a veinte mil días multa a quien produzca, reproduzca, introduzca al país, almacene, transporte, distribuya, venda o arriende copias de obras, fonogramas, videogramas o libros protegidos por la Ley Federal del Derecho de Autor, en forma dolosa, con fin de especulación comercial y sin la autorización correspondiente. La misma pena aplica a quien a sabiendas aporte materias primas o insumos para esa reproducción. El elemento decisivo es el FIN DE ESPECULACIÓN COMERCIAL: sin ánimo de lucro la conducta puede ser infracción civil o administrativa, pero no encuadra en este tipo penal.',
    naturaleza: 'Ley penal federal — vinculante',
    vigencia: 'Vigente.',
    verificacion: 'contrastada',
    fuente: 'Penas cotejadas contra el Título Vigésimo Sexto del CPF (UNODC SHERLOC / Cámara de Diputados), dic. 2026.',
  },
  {
    id: 'cpf-199octies-intimidad',
    unidad: 3,
    ordenamiento: 'Código Penal Federal',
    articulo: 'Art. 199 Octies (Ley Olimpia)',
    titulo: 'Violación a la intimidad sexual',
    resumen:
      'Se imponen de tres a seis años de prisión y multa de quinientas a mil Unidades de Medida y Actualización a quien divulgue, comparta, distribuya o publique imágenes, audios o videos de contenido íntimo sexual de una persona mayor de edad sin su consentimiento, aprobación o autorización; y a quien videograbe, audiograbe, fotografíe o elabore ese material sin consentimiento. Es el ejemplo paradigmático de las TI como medio de realización del delito. El elemento que delimita el tipo es la naturaleza sexual del material: el hostigamiento con contenido no sexual, por grave que sea, se atiende por la vía laboral y civil, no por ésta.',
    naturaleza: 'Ley penal federal — vinculante',
    vigencia: 'Vigente. Adicionado por la reforma «Ley Olimpia» publicada en el DOF el 01/06/2021 (Título Séptimo Bis, Capítulo II).',
    verificacion: 'contrastada',
    fuente: 'Pena y redacción cotejadas contra compilaciones del CPF vigente y el manual de la Ley Olimpia (SEMUJERES CDMX), dic. 2026.',
  },
  {
    id: 'lic-112bis-tarjetas',
    unidad: 3,
    ordenamiento: 'Ley de Instituciones de Crédito',
    articulo: 'Arts. 112 Bis, 112 Ter y 112 Quáter',
    titulo: 'Clonación de medios de pago y acceso ilícito a sistemas bancarios',
    resumen:
      'El 112 Bis sanciona con tres a nueve años de prisión y de treinta mil a trescientos mil días multa a quien, sin causa legítima o sin consentimiento de quien pueda otorgarlo, produzca, fabrique, reproduzca, imprima, enajene o comercialice tarjetas de crédito o débito, cheques u otros instrumentos de pago. El 112 Ter alcanza a quien posea, adquiera o distribuya esos objetos sabiéndolos alterados o falsificados. El 112 Quáter, el más relevante para TI, sanciona con la misma pena acceder a equipos o medios electrónicos del sistema bancario para obtener recursos o información confidencial, y alterar el funcionamiento de cajeros automáticos.',
    naturaleza: 'Ley federal — vinculante',
    vigencia: 'Vigente.',
    verificacion: 'contrastada',
    fuente: 'Penas y supuestos cotejados contra el Título Quinto, Capítulo IV de la LIC (CNBV / Orden Jurídico Nacional), dic. 2026.',
  },
  {
    id: 'lfppi-delitos-industrial',
    unidad: 3,
    ordenamiento: 'Ley Federal de Protección a la Propiedad Industrial',
    articulo: 'Infracciones administrativas y delitos',
    titulo: 'Dos vías frente a la propiedad industrial: IMPI y Ministerio Público',
    resumen:
      'La ley distingue las infracciones administrativas, que conoce y sanciona el IMPI mediante procedimiento de declaración, de los delitos, que persigue el Ministerio Público —señaladamente la falsificación de marcas con fin de especulación comercial y la revelación o apropiación de secretos industriales. Elegir la vía equivocada retrasa meses la respuesta: la vía administrativa suele ser la que detiene el uso indebido.',
    naturaleza: 'Ley federal — vinculante',
    vigencia: 'Vigente desde el 05/11/2020.',
    verificacion: 'pendiente',
  },

  // ─────────────── Responsabilidad social y ambiental ───────────────
  {
    id: 'lgpgir-raee',
    unidad: 3,
    ordenamiento: 'Ley General para la Prevención y Gestión Integral de los Residuos',
    articulo: 'Art. 19, residuos de manejo especial',
    titulo: 'Los residuos electrónicos son residuos de manejo especial',
    resumen:
      'La ley clasifica como residuos de manejo especial a los residuos tecnológicos provenientes de las industrias de la informática y de la fabricación de productos electrónicos que, al terminar su vida útil, requieren un manejo específico. No son basura común ni pueden ir al relleno sanitario municipal: deben entregarse a un prestador de servicios autorizado y quedar documentados en un plan de manejo.',
    naturaleza: 'Ley general — vinculante',
    vigencia: 'Vigente.',
  },
  {
    id: 'nom-161-plan-manejo',
    unidad: 3,
    ordenamiento: 'NOM-161-SEMARNAT-2011',
    articulo: 'Criterios y planes de manejo',
    titulo: 'Plan de manejo para residuos de manejo especial',
    resumen:
      'Establece los criterios para clasificar los residuos de manejo especial, determinar cuáles están sujetos a plan de manejo y fijar el contenido y los procedimientos de formulación de esos planes. Para un área de TI significa que dar de baja equipo de cómputo no se agota con sacarlo del inventario: hay que acreditar a dónde fue, quién lo recibió y bajo qué plan autorizado.',
    naturaleza: 'Norma Oficial Mexicana — vinculante',
    vigencia: 'Vigente.',
  },

  // ─────────────── IA y cumplimiento ───────────────
  {
    id: 'eu-ai-act',
    unidad: 3,
    ordenamiento: 'Reglamento (UE) 2024/1689 — Ley de Inteligencia Artificial',
    articulo: 'Enfoque basado en riesgo y alcance extraterritorial',
    titulo: 'El AI Act europeo alcanza a proveedores mexicanos',
    resumen:
      'Clasifica los sistemas de IA por nivel de riesgo: prácticas prohibidas, sistemas de alto riesgo con obligaciones estrictas de gestión de riesgos, calidad de datos, documentación y supervisión humana, y sistemas de riesgo limitado con deberes de transparencia. Su aplicación es escalonada y extraterritorial: alcanza a proveedores establecidos fuera de la Unión cuando los resultados del sistema se utilizan dentro de ella.',
    naturaleza: 'Reglamento de la Unión Europea — NO vinculante en México, pero exigible por contrato y por destino del producto',
    vigencia: 'En vigor desde agosto de 2024, con aplicación escalonada.',
    verificacion: 'pendiente',
  },
  {
    id: 'cnpp-421-compliance',
    unidad: 3,
    ordenamiento: 'Código Nacional de Procedimientos Penales',
    articulo: 'Art. 421',
    titulo: 'Responsabilidad penal de las personas jurídicas y debido control',
    resumen:
      'Las personas jurídicas son penalmente responsables de los delitos cometidos a su nombre, por su cuenta, en su beneficio o a través de los medios que ellas proporcionen, cuando además se determine que existió inobservancia del debido control en su organización. Es el fundamento del compliance penal en México: un programa de cumplimiento documentado y efectivo es el medio para acreditar que sí hubo control.',
    naturaleza: 'Ley procesal federal — vinculante',
    vigencia: 'Vigente.',
  },
  {
    id: 'compliance-tecnologico',
    unidad: 3,
    ordenamiento: 'Estrategias de cumplimiento normativo en TIC',
    articulo: 'Unidad III — Compliance tecnológico',
    titulo: 'Qué hace que un programa de cumplimiento sirva de algo',
    resumen:
      'Un programa efectivo exige identificar los riesgos propios de la operación, políticas y procedimientos escritos, un responsable con autonomía y recursos, capacitación verificable, un canal de denuncia que proteja al denunciante, auditoría periódica y régimen disciplinario aplicado sin excepción. Un manual que nadie conoce ni aplica no acredita debido control: la evidencia de ejecución es lo que vale, no el documento.',
    naturaleza: 'Marco metodológico — no vinculante',
    vigencia: 'Permanente.',
  },
]
