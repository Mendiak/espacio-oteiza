export const SOURCE_URLS = {
  museoArtista: "https://www.museooteiza.org/jorge-oteiza",
  museoBiografia: "https://www.museooteiza.org/jorge-oteiza/biografia",
  guggenheimEsfera:
    "https://www.guggenheim-bilbao.eus/aprende/mundo-escolar/guias-para-educadores/ensayo-de-desocupacion-de-la-esfera",
  guggenheimCaja:
    "https://www.guggenheim-bilbao.eus/aprende/mundo-escolar/guias-para-educadores/caja-metafisica-por-conjuncion-de-dos-triedros-homenaje-a-leonardo",
  perezMoreno: "https://zaguan.unizar.es/record/106159",
  lopezBahut: "https://dialnet.unirioja.es/descarga/articulo/5599953.pdf",
  accionCultural: "https://www.accioncultural.es/es/oteiza-y-la-estatuaria-de-arantzazu",
  esculturasPamplona: "https://esculturas.pamplona.es/escultor/oteiza-jorge/",
} as const;

export type SourceId = keyof typeof SOURCE_URLS;

export const HOMENAJE_LEONARDO_URL =
  "https://www.guggenheim-bilbao.eus/la-coleccion/obras/caja-metafisica-por-conjuncion-de-dos-triedros-homenaje-a-leonardo";

export const LEARN_PUBLISHED = "2026-12-27";
