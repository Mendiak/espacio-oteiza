import type { Artwork } from "./types";

export const LOCALES = ["es", "en", "eu"] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = "es";

export const SITE_URL = "https://espacio-oteiza.vercel.app";
export const SITE_NAME = "Espacio Oteiza";

export function isLocale(value: string): value is Locale {
  return (LOCALES as readonly string[]).includes(value);
}

export function toLocale(value: string): Locale {
  return isLocale(value) ? value : DEFAULT_LOCALE;
}

export const OG_LOCALES: Record<Locale, string> = {
  es: "es_ES",
  en: "en_GB",
  eu: "eu_ES",
};

export type LocalizedField =
  | "title"
  | "city"
  | "country"
  | "materials"
  | "description";

export function getLocalized(
  artwork: Artwork,
  field: LocalizedField,
  lang: Locale
): string {
  const key = `${field}_${lang}` as keyof Artwork;
  return artwork[key] as string;
}

export const CITY_LABELS: Record<string, Record<Locale, string>> = {
  "Agiña": { es: "Agiña", en: "Agiña", eu: "Agiña" },
  Bilbao: { es: "Bilbao", en: "Bilbao", eu: "Bilbo" },
  "San Sebastián": { es: "San Sebastián", en: "San Sebastian", eu: "Donostia" },
  Oñati: { es: "Oñati", en: "Oñati", eu: "Oñati" },
  Pamplona: { es: "Pamplona", en: "Pamplona", eu: "Iruñea" },
  "Vitoria-Gasteiz": { es: "Vitoria-Gasteiz", en: "Vitoria-Gasteiz", eu: "Gasteiz" },
  Zarautz: { es: "Zarautz", en: "Zarautz", eu: "Zarautz" },
};

const UI = {
  es: {
    metaHomeTitle: "Espacio Oteiza | Obra y legado de Jorge Oteiza",
    metaHomeDescription:
      "Explora en un mapa interactivo las esculturas y espacios de Jorge Oteiza: su obra pública, sus investigaciones sobre el vacío y su legado.",
    metaWorksTitle: "Obras de Jorge Oteiza: catálogo y ubicación",
    metaWorksDescription:
      "Catálogo de las obras de Jorge Oteiza con su ubicación: monumentos públicos, esculturas, intervenciones en el paisaje y proyectos no realizados.",
    metaAboutTitle: "Sobre el proyecto y Jorge Oteiza",
    metaAboutDescription:
      "Conoce Espacio Oteiza, laboratorio cartográfico digital sobre el vacío y la desocupación espacial en la obra del escultor vasco Jorge Oteiza (1908–2003).",
    keywords: [
      "Jorge Oteiza",
      "Espacio Oteiza",
      "escultura vasca",
      "arte contemporáneo",
      "obra pública",
      "vacío",
      "desocupación de la esfera",
      "monumentos de Oteiza",
    ],
    navMap: "Mapa",
    navWorks: "Obras",
    navLearn: "Aprender",
    navRoutes: "Rutas",
    navAbout: "Sobre el proyecto",
    themeToDark: "Cambiar a modo oscuro",
    themeToLight: "Cambiar a modo claro",
    languageLabel: "Idioma",
    menuLabel: "Menú",
    filters: "Filtros",
    backToList: "Volver al listado",
    close: "Cerrar",
    tapToEnter: "Toca para entrar",
    viewResults: "Ver resultados",
    noResults: "Ninguna obra coincide con los filtros seleccionados.",
    worksEyebrow: "Archivo de obras",
    worksTitle: "Obras de Jorge Oteiza",
    worksIntro:
      "Catálogo de la obra de Jorge Oteiza reunida en Espacio Oteiza: monumentos públicos, esculturas, intervenciones en el paisaje y proyectos no realizados, con su ubicación, materiales y contexto.",
    built: "Obra construida",
    intervention: "Intervención",
    unbuilt: "No realizada",
    builtPlural: "Obras construidas",
    interventionPlural: "Intervenciones en el paisaje",
    unbuiltPlural: "Proyectos no realizados",
    sculpture: "Escultura",
    landscape: "Paisaje",
    monument: "Monumento",
    project: "Proyecto",
    steel: "Acero",
    iron: "Hierro",
    stone: "Piedra",
    bronze: "Bronce",
    year: "Año",
    location: "Ubicación",
    coordinates: "Coordenadas",
    materials: "Materiales",
    spatiality: "Espacialidad",
    subtype: "Tipología",
    artworkSheet: "Ficha de obra",
    viewOnMap: "Ver en el mapa interactivo",
    openInOsm: "Abrir en OpenStreetMap",
    reference: "Referencia",
    relatedWorks: "Obras relacionadas",
    viewAllWorks: "Ver todas las obras",
    backToWorks: "Volver al catálogo de obras",
    backToMap: "Volver al mapa",
    breadcrumbHome: "Inicio",
    breadcrumbWorks: "Obras",
    breadcrumbAbout: "Sobre el proyecto",
    aboutSubtitle: "ESPACIO OTEIZA — LABORATORIO DIGITAL",
    aboutProjectTitle: "El Proyecto",
    aboutProjectText:
      "Espacio Oteiza es un laboratorio cartográfico digital dedicado a la investigación del vacío y la desocupación espacial en la obra del escultor vasco Jorge Oteiza (1908–2003). Este prototipo geolocaliza sus monumentos públicos más significativos y piezas clave de su laboratorio experimental, explorando la relación indisoluble entre la escultura, el espacio sagrado y el paisaje natural.",
    aboutTheoryTitle: "El vacío y el Propósito Experimental",
    aboutTheoryText:
      "Para Oteiza, la escultura no llena el espacio con masa: lo desocupa. Su Propósito Experimental culminó en 1958-59 con las conclusiones experimentales, entre ellas las cajas vacías y las cajas metafísicas, que no son lo mismo. En 1959 dio por conclusa su creación escultórica experimental y pasó a la teoría, la poesía y la acción cultural.",
    aboutBioTitle: "Jorge Oteiza (1908–2003)",
    aboutBioText:
      "Nacido en Orio, Oteiza fue uno de los artistas y teóricos más influyentes de la vanguardia del siglo XX. Ganador del Gran Premio de Escultura en la Bienal de São Paulo (1957), su trabajo abarcó no solo la escultura en hierro, piedra y tizas, sino también la poesía, la arquitectura, la antropología y la política cultural vasca.",
    aboutReadMore: "Leer más en Wikipedia",
    aboutFooter: "Prototipo de Investigación Estética v1.0 — 2026",
    wikipediaUrl: "https://es.wikipedia.org/wiki/Jorge_de_Oteiza",
    notFoundTitle: "Página no encontrada",
    notFoundText:
      "La obra o la página que buscas no existe. Puedes volver al mapa o consultar el catálogo completo de obras.",
    notFoundCta: "Ir al mapa",
    notFoundWorksCta: "Ver todas las obras",
    footerCredit: "Por Mikel Aramendia",
    footerTagline: "Laboratorio cartográfico digital sobre la obra de Jorge Oteiza.",
  },
  en: {
    metaHomeTitle: "Espacio Oteiza | The work and legacy of Jorge Oteiza",
    metaHomeDescription:
      "Explore an interactive map of Jorge Oteiza's sculptures and spaces: his public works, his research into the void and his legacy.",
    metaWorksTitle: "Works by Jorge Oteiza: catalogue and locations",
    metaWorksDescription:
      "Catalogue of Jorge Oteiza's works with their locations: public monuments, sculptures, landscape interventions and unbuilt projects.",
    metaAboutTitle: "About the project and Jorge Oteiza",
    metaAboutDescription:
      "Learn about Espacio Oteiza, a digital cartographic laboratory on the void and spatial de-occupation in the work of the Basque sculptor Jorge Oteiza (1908–2003).",
    keywords: [
      "Jorge Oteiza",
      "Espacio Oteiza",
      "Basque sculpture",
      "contemporary art",
      "public art",
      "the void",
      "de-occupation of the sphere",
      "Oteiza monuments",
    ],
    navMap: "Map",
    navWorks: "Works",
    navLearn: "Learn",
    navRoutes: "Routes",
    navAbout: "About",
    themeToDark: "Switch to dark mode",
    themeToLight: "Switch to light mode",
    languageLabel: "Language",
    menuLabel: "Menu",
    filters: "Filters",
    backToList: "Back to list",
    close: "Close",
    tapToEnter: "Tap to enter",
    viewResults: "View results",
    noResults: "No works match the selected filters.",
    worksEyebrow: "Works archive",
    worksTitle: "Works by Jorge Oteiza",
    worksIntro:
      "Catalogue of Jorge Oteiza's work gathered in Espacio Oteiza: public monuments, sculptures, landscape interventions and unbuilt projects, with their location, materials and context.",
    built: "Built work",
    intervention: "Intervention",
    unbuilt: "Unbuilt",
    builtPlural: "Built works",
    interventionPlural: "Landscape interventions",
    unbuiltPlural: "Unbuilt projects",
    sculpture: "Sculpture",
    landscape: "Landscape",
    monument: "Monument",
    project: "Project",
    steel: "Steel",
    iron: "Iron",
    stone: "Stone",
    bronze: "Bronze",
    year: "Year",
    location: "Location",
    coordinates: "Coordinates",
    materials: "Materials",
    spatiality: "Spatiality",
    subtype: "Type",
    artworkSheet: "Artwork record",
    viewOnMap: "View on the interactive map",
    openInOsm: "Open in OpenStreetMap",
    reference: "Reference",
    relatedWorks: "Related works",
    viewAllWorks: "View all works",
    backToWorks: "Back to the works catalogue",
    backToMap: "Back to the map",
    breadcrumbHome: "Home",
    breadcrumbWorks: "Works",
    breadcrumbAbout: "About the project",
    aboutSubtitle: "OTEIZA SPACE — DIGITAL LABORATORY",
    aboutProjectTitle: "The Project",
    aboutProjectText:
      "Oteiza Space is a digital cartographic laboratory dedicated to the research of empty space and spatial de-occupation in the work of the Basque sculptor Jorge Oteiza (1908–2003). This prototype geolocates his most significant public monuments and key pieces of his experimental laboratory, exploring the indissoluble relationship between sculpture, sacred space, and the natural landscape.",
    aboutTheoryTitle: "The void and the Experimental Programme",
    aboutTheoryText:
      "For Oteiza, sculpture does not fill space with mass: it de-occupies it. His Experimental Programme culminated in 1958-59 in the experimental conclusions, among them the empty boxes and the metaphysical boxes, which are not the same thing. In 1959 he concluded his experimental sculptural work and turned to theory, poetry and cultural action.",
    aboutBioTitle: "Jorge Oteiza (1908–2003)",
    aboutBioText:
      "Born in Orio, Oteiza was one of the most influential artists and theorists of the 20th-century avant-garde. Winner of the Grand Prize for Sculpture at the São Paulo Biennial (1957), his work spanned not only sculpture in iron, stone, and chalk, but also poetry, architecture, anthropology, and Basque cultural politics.",
    aboutReadMore: "Read more on Wikipedia",
    aboutFooter: "Aesthetic Research Prototype v1.0 — 2026",
    wikipediaUrl: "https://en.wikipedia.org/wiki/Jorge_Oteiza",
    notFoundTitle: "Page not found",
    notFoundText:
      "The artwork or page you are looking for does not exist. You can go back to the map or browse the full catalogue of works.",
    notFoundCta: "Go to the map",
    notFoundWorksCta: "View all works",
    footerCredit: "By Mikel Aramendia",
    footerTagline: "A digital cartographic laboratory on the work of Jorge Oteiza.",
  },
  eu: {
    metaHomeTitle: "Espacio Oteiza | Jorge Oteizaren obra eta ondarea",
    metaHomeDescription:
      "Arakatu mapa interaktibo batean Jorge Oteizaren eskulturak eta espazioak: bere obra publikoa, hutsuneari buruzko ikerketak eta ondarea.",
    metaWorksTitle: "Jorge Oteizaren obrak: katalogoa eta kokapena",
    metaWorksDescription:
      "Jorge Oteizaren obren katalogoa kokapenarekin: monumentu publikoak, eskulturak, paisaian egindako esku-hartzeak eta egin gabeko proiektuak.",
    metaAboutTitle: "Proiektuari eta Jorge Oteizari buruz",
    metaAboutDescription:
      "Ezagutu Espacio Oteiza, Jorge Oteiza (1908–2003) euskal eskultorearen lanean hutsunea eta espazioaren desokupazioa ikertzen dituen laborategi kartografiko digitala.",
    keywords: [
      "Jorge Oteiza",
      "Espacio Oteiza",
      "euskal eskultura",
      "arte garaikidea",
      "obra publikoa",
      "hutsunea",
      "esferaren desokupazioa",
      "Oteizaren monumentuak",
    ],
    navMap: "Mapa",
    navWorks: "Obrak",
    navLearn: "Ikasi",
    navRoutes: "Ibilbideak",
    navAbout: "Proiektuari buruz",
    themeToDark: "Modu ilunera aldatu",
    themeToLight: "Modu argira aldatu",
    languageLabel: "Hizkuntza",
    menuLabel: "Menua",
    filters: "Iragazkiak",
    backToList: "Itzuli zerrendara",
    close: "Itxi",
    tapToEnter: "Ukitu sartzeko",
    viewResults: "Ikusi emaitzak",
    noResults: "Ez dago hautatutako iragazkiekin bat datorren obrarik.",
    worksEyebrow: "Obra artxiboa",
    worksTitle: "Jorge Oteizaren obrak",
    worksIntro:
      "Espacio Oteizan bildutako Jorge Oteizaren obren katalogoa: monumentu publikoak, eskulturak, paisaian egindako esku-hartzeak eta egin gabeko proiektuak, beren kokapena, materialak eta testuinguruarekin.",
    built: "Eraikitako obra",
    intervention: "Interbentzioa",
    unbuilt: "Eraiki gabea",
    builtPlural: "Eraikitako obrak",
    interventionPlural: "Paisaian egindako esku-hartzeak",
    unbuiltPlural: "Eraiki gabeko proiektuak",
    sculpture: "Eskultura",
    landscape: "Paisaia",
    monument: "Monumentua",
    project: "Proiektua",
    steel: "Altzairua",
    iron: "Burdina",
    stone: "Harria",
    bronze: "Brontzea",
    year: "Urtea",
    location: "Kokalekua",
    coordinates: "Koordenadak",
    materials: "Materialak",
    spatiality: "Espazialitatea",
    subtype: "Tipologia",
    artworkSheet: "Obra fitxa",
    viewOnMap: "Ikusi mapa interaktiboan",
    openInOsm: "Ireki OpenStreetMap-en",
    reference: "Erreferentzia",
    relatedWorks: "Lotutako obrak",
    viewAllWorks: "Ikusi obra guztiak",
    backToWorks: "Itzuli obren katalogora",
    backToMap: "Itzuli mapara",
    breadcrumbHome: "Hasiera",
    breadcrumbWorks: "Obrak",
    breadcrumbAbout: "Proiektuari buruz",
    aboutSubtitle: "OTEIZA ESPAZIOA — LABORATEGI DIGITALA",
    aboutProjectTitle: "Proiektua",
    aboutProjectText:
      "Oteiza Espazioa Jorge Oteiza (1908–2003) euskal eskultorearen lanean hutsunea eta espazioaren desokupazioa ikertzeko laborategi kartografiko digitala da. Prototipo honek bere monumentu publiko esanguratsuenak eta bere laborategi esperimentaleko lan nagusiak geolokalizatzen ditu, eskulturaren, espazio sakratuaren eta paisaia naturalaren arteko harreman disolbaezina arakatuz.",
    aboutTheoryTitle: "Hutsunea eta Propósito Esperimentala",
    aboutTheoryText:
      "Oteizarentzat, eskulturak ez du espazioa masaz betetzen: desokupatu egiten du. Bere Propósito Esperimentala 1958-59an amaitu zen konklusio esperimentalekin, besteak beste kutxa hutsak eta kutxa metafisikoak, ez baitira gauza bera. 1959an bere eskultura-sorkuntza esperimentala amaitutzat eman zuen eta teoriara, poesiara eta ekintza kulturalean pasatu zen.",
    aboutBioTitle: "Jorge Oteiza (1908–2003)",
    aboutBioText:
      "Orion jaioa, Oteiza XX. mendeko abangoardiako artista eta teoriko garrantzitsuenetarikoa izan zen. São Pauloko Biurtekoan Eskultura Sari Nagusia irabazi zuen (1957). Bere lanak burdinazko, harrizko eta tizas egindako eskultura ez ezik, olerkigintza, arkitektura, antropologia eta euskal kultura-politika ere jorratu zituen.",
    aboutReadMore: "Gehiago irakurri Wikipedian",
    aboutFooter: "Ikerketa Estetikoaren Prototipoa v1.0 — 2026",
    wikipediaUrl: "https://eu.wikipedia.org/wiki/Jorge_Oteiza",
    notFoundTitle: "Orria ez da aurkitu",
    notFoundText:
      "Bilatzen ari zaren obra edo orria ez da existitzen. Mapara itzuli zaitezke edo obren katalogo osoa ikusi.",
    notFoundCta: "Joan mapara",
    notFoundWorksCta: "Ikusi obra guztiak",
    footerCredit: "Mikel Aramendia",
    footerTagline: "Jorge Oteizaren lanari buruzko laborategi kartografiko digitala.",
  },
} as const;

export type UIStrings = (typeof UI)[Locale];

export function getUI(lang: Locale): UIStrings {
  return UI[lang];
}

export const CATEGORY_KEYS = ["built", "intervention", "unbuilt"] as const;
export type CategoryKey = (typeof CATEGORY_KEYS)[number];

export function categoryPluralKey(category: CategoryKey): "builtPlural" | "interventionPlural" | "unbuiltPlural" {
  return `${category}Plural` as const;
}

export const SUBTYPE_KEYS = ["sculpture", "landscape", "monument", "project"] as const;
export const MATERIAL_KEYS = ["steel", "iron", "stone", "bronze"] as const;
