// Conceptos clave que se muestran en negrita y enlazan a una fuente oficial.
// La clave es el slug de la especialidad. Las fuentes son de entidades del Estado peruano.
export type GlossaryItem = { term: string; url: string };

export const GLOSSARY: Record<string, GlossaryItem[]> = {
  'derecho-penal': [
    { term: 'investigación preparatoria', url: 'https://www.mpfn.gob.pe/elfiscal/?K=919' },
    { term: 'investigación preliminar', url: 'https://www.mpfn.gob.pe/elfiscal/?K=919' },
    { term: 'etapa intermedia', url: 'https://www.mpfn.gob.pe/elfiscal/etapa_intermedia/' },
    { term: 'prisión preventiva', url: 'https://www.mpfn.gob.pe/equipo_especial/prisiones_preventivas/' },
  ],
  'derecho-civil': [
    { term: 'acto jurídico', url: 'https://www2.congreso.gob.pe/sicr/cendocbib/con4_uibd.nsf/4FC053157ACEA4B105258064006FB10E/$FILE/2_Codigo_Civil.pdf' },
    { term: 'división y partición', url: 'https://www.pj.gob.pe/wps/wcm/connect/etiioc/s_etiioc/as_prensa/as_noticias/cs_n_division_particion_de_bienes_en_el_proceso_civil_oral' },
    { term: 'partición', url: 'https://www.pj.gob.pe/wps/wcm/connect/etiioc/s_etiioc/as_prensa/as_noticias/cs_n_division_particion_de_bienes_en_el_proceso_civil_oral' },
    { term: 'herencia', url: 'https://www.gob.pe/institucion/minjus/noticias/1374663-minjusdh-advierte-si-eres-excluido-de-una-herencia-puedes-reclamar-legalmente-en-el-poder-judicial' },
    { term: 'herencias', url: 'https://www.gob.pe/institucion/minjus/noticias/1374663-minjusdh-advierte-si-eres-excluido-de-una-herencia-puedes-reclamar-legalmente-en-el-poder-judicial' },
  ],
  'derecho-laboral': [
    { term: 'Nueva Ley Procesal del Trabajo', url: 'https://cdn.www.gob.pe/uploads/document/file/536909/Ley_29497_-_Nueva_Ley_Procesal_del_Trabajo.pdf' },
    { term: 'conciliación', url: 'https://leyes.congreso.gob.pe/Documentos/2021_2026/Informes/Comisiones_Especiales/58.pdf' },
    { term: 'CTS', url: 'https://www.gob.pe/institucion/sunafil/noticias/1396896-conoce-los-pagos-y-documentos-que-debe-darte-tu-empleador-tras-cesarte' },
    { term: 'gratificaciones', url: 'https://www.gob.pe/institucion/sunafil/noticias/1413450-mas-de-9-000-denuncias-recibio-la-sunafil-por-falta-de-pago-de-la-gratificacion' },
    { term: 'liquidación', url: 'https://www.gob.pe/institucion/sunafil/noticias/661238-liquidacion-de-beneficios-6-datos-que-debes-saber-si-renunciaste-o-te-cesaron-del-trabajo' },
  ],
  'derecho-registral': [
    { term: 'partida electrónica', url: 'https://www.gob.pe/institucion/sunarp/noticias/644182-aprende-a-leer-la-partida-registral-de-una-casa' },
    { term: 'partida registral', url: 'https://www.gob.pe/institucion/sunarp/noticias/644182-aprende-a-leer-la-partida-registral-de-una-casa' },
    { term: 'prescripción adquisitiva de dominio', url: 'https://www.pj.gob.pe/wps/wcm/connect/cortesuprema/s_cortes_suprema_home/as_servicios/as_enlaces_de_interes/as_orientacion_juridica_usuario/as_tramites_judiciales/requisitos_procedimientos/prescripcion_adquisitiva_de_dominio' },
    { term: 'hipotecas', url: 'https://cdn.www.gob.pe/uploads/document/file/2837901/RES.%20093-2021-SUNARP-TR.pdf' },
    { term: 'hipoteca', url: 'https://cdn.www.gob.pe/uploads/document/file/2837901/RES.%20093-2021-SUNARP-TR.pdf' },
  ],
};
