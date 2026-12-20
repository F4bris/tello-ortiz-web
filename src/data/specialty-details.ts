// Detalle de cada especialidad para su página interna.
// Clave = slug de SPECIALTIES. Revisa y ajusta los textos antes de publicar.
export const SPECIALTY_DETAILS: Record<
  string,
  { services: string[]; intro: string[]; when: string[]; steps: string[] }
> = {
  'derecho-penal': {
    intro: [
      'El derecho penal se ocupa de las conductas que la ley considera delitos. Cuando una persona es investigada, denunciada o procesada, enfrenta un proceso que puede afectar su libertad, su patrimonio, su trabajo y su vida familiar. Por eso, desde el primer momento, conviene contar con orientación clara.',
      'El proceso penal tiene varias etapas: la investigación preliminar a cargo de la fiscalía, la investigación preparatoria, la etapa intermedia donde se decide si el caso pasa a juicio, el juicio oral y, finalmente, las impugnaciones. En cada una existen plazos, derechos y herramientas que la defensa debe conocer y usar a tiempo.',
      'La defensa técnica busca que los derechos de la persona investigada se respeten en cada etapa: que la investigación no se extienda más allá de los plazos legales, que las diligencias se realicen conforme a la ley y que cualquier medida que limite la libertad sea justificada. Su rol es analizar el expediente, preparar la estrategia y estar presente en cada audiencia.',
      'Desde el inicio conviene conservar las notificaciones, revisar el contenido de cada acta antes de firmarla y preparar con anticipación lo que se va a declarar. Lo que se dice en una primera diligencia puede tener consecuencias en las etapas siguientes.',
    ],
    when: [
      'Te citaron a declarar o a una diligencia de la fiscalía o de la policía.',
      'Existe una denuncia en tu contra y quieres conocer tus derechos desde el inicio.',
      'La fiscalía pidió prisión preventiva u otra medida que limite tu libertad.',
      'Recibiste una acusación o tienes una audiencia programada.',
      'Un familiar tuyo está investigado y necesitas orientación sobre cómo actuar.',
    ],
    steps: [
      'Revisamos la documentación del caso: disposiciones fiscales, actas y notificaciones.',
      'Identificamos plazos, riesgos inmediatos y las actuaciones que conviene solicitar.',
      'Definimos una estrategia de defensa y te explicamos las opciones de forma clara.',
      'Te acompañamos en cada audiencia y mantenemos informado el avance del proceso.',
    ],
    services: [
      'Asesoría en investigaciones fiscales desde la etapa preliminar',
      'Defensa en audiencias de control, prisión preventiva y comparecencia',
      'Juicio oral y estrategia probatoria',
      'Recursos de apelación y nulidad',
    ],
  },
  'derecho-civil': {
    intro: [
      'El derecho civil regula las relaciones entre personas: los contratos, las obligaciones, los bienes, la familia y las herencias. Casi todas las personas, en algún momento, celebran un acuerdo, prestan dinero, compran un bien o asumen un compromiso que luego puede generar un conflicto.',
      'Muchos problemas civiles se pueden evitar con una buena redacción. Un contrato claro define qué se debe, cuándo, cómo se pagará y qué pasa si una de las partes incumple. Cuando el conflicto ya existe, el abogado evalúa la vía más adecuada: una negociación, una conciliación o un proceso judicial, según el monto, la prueba disponible y el plazo.',
      'También forma parte del derecho civil el manejo de bienes compartidos, como una herencia o una propiedad en común, y la anulación de actos que se celebraron con vicios, por ejemplo cuando hubo engaño o falta de capacidad. En todos estos casos, la documentación y los plazos son decisivos.',
      'Antes de firmar cualquier documento conviene verificar la identidad de la otra parte, su capacidad para contratar y, si el acuerdo involucra un inmueble, su situación registral. Guardar comprobantes de pago y comunicaciones por escrito facilita demostrar lo acordado si surge una discrepancia.',
    ],
    when: [
      'Vas a firmar un contrato y quieres revisar sus condiciones antes.',
      'Una persona no cumple con pagarte una deuda o una obligación.',
      'Sufriste un daño y quieres reclamar una indemnización.',
      'Tienes un bien en común con otra persona y necesitan dividirlo o repartirlo.',
      'Crees que un acuerdo o una venta se firmó con engaño o sin las formalidades necesarias.',
    ],
    steps: [
      'Revisamos los contratos, comprobantes y comunicaciones que sustentan el caso.',
      'Evaluamos la posición de cada parte, la prueba disponible y los plazos aplicables.',
      'Te proponemos la vía más conveniente: negociación, conciliación o proceso judicial.',
      'Preparamos los documentos y te acompañamos durante todo el trámite.',
    ],
    services: [
      'Revisión y elaboración de contratos',
      'Cobro de deudas e indemnizaciones por daños y perjuicios',
      'División, partición y nulidad de actos jurídicos',
      'Asesoría preventiva en acuerdos y obligaciones',
    ],
  },
  'derecho-laboral': {
    intro: [
      'El derecho laboral regula la relación entre trabajadores y empleadores: el contrato, la jornada, los beneficios sociales y el término de la relación de trabajo. Su objetivo es proteger al trabajador y, al mismo tiempo, dar a la empresa reglas claras para contratar y desvincular personal.',
      'Cuando surge un conflicto, como un despido, un pago pendiente o un cambio unilateral de condiciones, los plazos son importantes. Es fundamental conservar boletas, contratos, cartas, correos y registros de asistencia. Un abogado laboral revisa esa documentación, calcula lo que corresponde y evalúa si conviene una conciliación o una demanda.',
      'Los procesos laborales se tramitan bajo la Nueva Ley Procesal del Trabajo, que busca que las audiencias sean orales y los plazos más cortos. Para empleadores, la asesoría preventiva también es clave: un contrato bien elaborado y un proceso de desvinculación ordenado reducen el riesgo de demandas posteriores.',
      'Si trabajas sin contrato escrito o con un contrato que no refleja tus funciones, eso no significa que no tengas derechos. En el derecho laboral pesa la realidad del trabajo por encima de la forma del contrato, por eso conviene reunir pruebas como boletas, correos, horarios y testigos.',
    ],
    when: [
      'Te despidieron y crees que el motivo no fue válido o que no siguieron el procedimiento.',
      'Tu empleador no te pagó beneficios como CTS, gratificaciones o vacaciones.',
      'Quieres revisar tu liquidación antes de firmarla.',
      'Tu contrato no refleja la realidad del trabajo que realizas, por ejemplo, un servicio disfrazado de locación.',
      'Eres empleador y necesitas orientación para terminar una relación laboral sin conflictos.',
    ],
    steps: [
      'Revisamos tu contrato, boletas, liquidación y las comunicaciones de la empresa.',
      'Calculamos los montos pendientes y verificamos si el despido cumplió los requisitos legales.',
      'Evaluamos la vía más adecuada: conciliación, procedimiento o demanda.',
      'Te acompañamos en las audiencias y en cada etapa del proceso.',
    ],
    services: [
      'Despidos arbitrarios y demandas de reposición',
      'Liquidaciones y beneficios sociales (CTS, gratificaciones, vacaciones)',
      'Asesoría laboral para empleadores',
      'Conciliación y procesos laborales',
    ],
  },
  'derecho-registral': {
    intro: [
      'El derecho registral trata de la inscripción de bienes y derechos en los Registros Públicos, como la propiedad de un inmueble, las hipotecas, las cargas y los embargos. La inscripción da seguridad: lo que figura en la partida registral es lo que se presume cierto frente a terceros.',
      'Antes de comprar un inmueble conviene revisar su partida electrónica y su historial de titularidad, para detectar hipotecas vigentes, embargos, anotaciones de demanda o problemas en la cadena de propietarios. Esa revisión evita que una compra termine en un litigio o en un bien que no se puede inscribir a nombre del comprador.',
      'Cuando un predio no está inscrito, tiene observaciones de la SUNARP o necesita formalizarse, el proceso puede ser largo y técnico. Un abogado registral identifica qué documentos faltan, qué vía corresponde (notarial, judicial o administrativa) y cómo responder a las observaciones dentro de los plazos.',
      'La falta de inscripción o la existencia de cargas antiguas afecta el valor de un predio, su capacidad para servir como garantía y la posibilidad de venderlo. Regularizarlo a tiempo suele evitar conflictos futuros, sobre todo cuando aparecen terceros con derechos sobre el mismo bien.',
    ],
    when: [
      'Vas a comprar un inmueble y quieres confirmar que está libre de cargas.',
      'Tu propiedad no está inscrita, o no tienes un título que la respalde.',
      'Una hipoteca antigua aparece como vigente y quieres cancelarla.',
      'La SUNARP observó tu solicitud y necesitas responder o apelar.',
      'Ocupas un inmueble sin contrato o alguien lo ocupa sin derecho, y quieres recuperarlo.',
    ],
    steps: [
      'Revisamos la partida registral, los títulos y los documentos del predio.',
      'Detectamos cargas, observaciones o defectos que deben corregirse.',
      'Definimos la vía adecuada y preparamos los documentos y declaraciones necesarios.',
      'Seguimos el trámite ante la SUNARP, un notario o el Poder Judicial, según corresponda.',
    ],
    services: [
      'Inscripción de bienes y derechos en Registros Públicos',
      'Regularización y saneamiento de propiedades',
      'Hipotecas y garantías mobiliarias',
      'Observaciones y recursos de apelación registrales',
    ],
  },
};
