// Detalle de cada especialidad para su página interna.
// Clave = slug de SPECIALTIES. Revisa y ajusta los servicios antes de publicar.
export const SPECIALTY_DETAILS: Record<string, { services: string[] }> = {
  'derecho-penal': {
    services: [
      'Asesoría en investigaciones fiscales desde la etapa preliminar',
      'Defensa en audiencias de control, prisión preventiva y comparecencia',
      'Juicio oral y estrategia probatoria',
      'Recursos de apelación y nulidad',
    ],
  },
  'derecho-civil': {
    services: [
      'Revisión y elaboración de contratos',
      'Cobro de deudas e indemnizaciones por daños y perjuicios',
      'División, partición y nulidad de actos jurídicos',
      'Asesoría preventiva en acuerdos y obligaciones',
    ],
  },
  'derecho-laboral': {
    services: [
      'Despidos arbitrarios y demandas de reposición',
      'Liquidaciones y beneficios sociales (CTS, gratificaciones, vacaciones)',
      'Asesoría laboral para empleadores',
      'Conciliación y procesos laborales',
    ],
  },
  'derecho-registral': {
    services: [
      'Inscripción de bienes y derechos en Registros Públicos',
      'Regularización y saneamiento de propiedades',
      'Hipotecas y garantías mobiliarias',
      'Observaciones y recursos de apelación registrales',
    ],
  },
};
