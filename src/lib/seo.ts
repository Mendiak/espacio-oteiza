import type { Metadata } from "next";
import { DEFAULT_LOCALE, LOCALES, OG_LOCALES, SITE_NAME, SITE_URL, getLocalized, type Locale } from "./i18n";
import { getArtworkSlug, artworks } from "./artworks";
import type { Artwork } from "./types";

export function absoluteUrl(path: string): string {
  return new URL(path, SITE_URL).toString();
}

export type LocalePaths = Record<Locale, string>;

export function buildAlternates(lang: Locale, paths: LocalePaths) {
  const languages: Record<string, string> = {};
  for (const locale of LOCALES) {
    languages[locale] = absoluteUrl(paths[locale]);
  }
  languages["x-default"] = absoluteUrl(paths[DEFAULT_LOCALE]);
  return {
    canonical: absoluteUrl(paths[lang]),
    languages,
  };
}

export function homePaths(): LocalePaths {
  return { es: "/es", en: "/en", eu: "/eu" };
}

export function worksIndexPaths(): LocalePaths {
  return { es: "/es/obras", en: "/en/obras", eu: "/eu/obras" };
}

export function aboutPaths(): LocalePaths {
  return { es: "/es/sobre", en: "/en/sobre", eu: "/eu/sobre" };
}

export function learnHubPaths(): LocalePaths {
  return { es: "/es/aprender", en: "/en/aprender", eu: "/eu/aprender" };
}

export function learnPillarPaths(): LocalePaths {
  return {
    es: "/es/aprender/teoria-del-vacio",
    en: "/en/aprender/teoria-del-vacio",
    eu: "/eu/aprender/teoria-del-vacio",
  };
}

export function learnGlossaryPaths(): LocalePaths {
  return {
    es: "/es/aprender/glosario",
    en: "/en/aprender/glosario",
    eu: "/eu/aprender/glosario",
  };
}

export function learnRoutePaths(): LocalePaths {
  return {
    es: "/es/rutas/oteiza-en-pamplona",
    en: "/en/rutas/oteiza-en-pamplona",
    eu: "/eu/rutas/oteiza-en-pamplona",
  };
}

export function artworkPaths(slug: string): LocalePaths {
  return {
    es: `/es/obras/${slug}`,
    en: `/en/obras/${slug}`,
    eu: `/eu/obras/${slug}`,
  };
}

export function truncate(text: string, max = 158): string {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, max - 1);
  const lastSpace = cut.lastIndexOf(" ");
  return `${cut.slice(0, lastSpace > 0 ? lastSpace : max - 1).trimEnd()}…`;
}

interface OpenGraphOptions {
  lang: Locale;
  title: string;
  description: string;
  url: string;
  image?: string;
  imageAlt?: string;
  type?: "website" | "article";
}

export function openGraphFor({
  lang,
  title,
  description,
  url,
  image = "/images/oteiza.jpg",
  imageAlt = "Jorge Oteiza",
  type = "website",
}: OpenGraphOptions): NonNullable<Metadata["openGraph"]> {
  return {
    type,
    locale: OG_LOCALES[lang],
    siteName: SITE_NAME,
    title,
    description,
    url,
    images: [{ url: image, alt: imageAlt }],
  };
}

export function twitterFor({
  title,
  description,
  image = "/images/oteiza.jpg",
}: {
  title: string;
  description: string;
  image?: string;
}): Metadata["twitter"] {
  return {
    card: "summary_large_image",
    title,
    description,
    images: [image],
  };
}

export function personJsonLd() {
  return {
    "@type": "Person",
    "@id": `${SITE_URL}/#jorge-oteiza`,
    name: "Jorge Oteiza",
    alternateName: "Jorge de Oteiza",
    birthDate: "1908-10-21",
    deathDate: "2003-04-09",
    birthPlace: { "@type": "Place", name: "Orio, Gipuzkoa, Spain" },
    nationality: "Spanish",
    occupation: ["Sculptor", "Artist", "Writer", "Architect"],
    description:
      "Basque sculptor and theorist (1908–2003), a key figure of 20th-century avant-garde sculpture and author of the Experimental Purpose on the de-occupation of space.",
    sameAs: [
      "https://es.wikipedia.org/wiki/Jorge_de_Oteiza",
      "https://en.wikipedia.org/wiki/Jorge_Oteiza",
      "https://eu.wikipedia.org/wiki/Jorge_Oteiza",
    ],
  };
}

export function websiteJsonLd(lang: Locale) {
  return {
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    name: SITE_NAME,
    url: SITE_URL,
    inLanguage: lang,
    description:
      "Interactive map and catalogue of the public works and spatial research of sculptor Jorge Oteiza.",
    about: { "@id": `${SITE_URL}/#jorge-oteiza` },
  };
}

export interface BreadcrumbItem {
  name: string;
  url: string;
}

export function breadcrumbJsonLd(items: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.url),
    })),
  };
}

export function artworkJsonLd(artwork: Artwork, lang: Locale, pageUrl: string) {
  const title = getLocalized(artwork, "title", lang);
  const description = getLocalized(artwork, "description", lang);
  const city = getLocalized(artwork, "city", lang);
  const country = getLocalized(artwork, "country", lang);
  const materials = getLocalized(artwork, "materials", lang);
  const year = artwork.year.split("/")[0];

  return {
    "@context": "https://schema.org",
    "@type": ["VisualArtwork", "Sculpture"],
    "@id": `${absoluteUrl(pageUrl)}#artwork`,
    name: title,
    url: absoluteUrl(pageUrl),
    description,
    image: absoluteUrl(artwork.image),
    inLanguage: lang,
    artform: artwork.subtype ?? "sculpture",
    artMedium: materials,
    ...(year && /^\d{4}$/.test(year) ? { dateCreated: year } : {}),
    creator: { "@id": `${SITE_URL}/#jorge-oteiza` },
    locationCreated: {
      "@type": "Place",
      name: `${city}, ${country}`,
      address: {
        "@type": "PostalAddress",
        addressLocality: city,
        addressCountry: artwork.country_en,
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: artwork.latitude,
        longitude: artwork.longitude,
      },
    },
    ...(artwork.reference ? { sameAs: [artwork.reference] } : {}),
    isPartOf: { "@id": `${SITE_URL}/#website` },
  };
}

export function worksItemListJsonLd(lang: Locale, pageUrl: string) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Obras de Jorge Oteiza",
    numberOfItems: artworks.length,
    url: absoluteUrl(pageUrl),
    inLanguage: lang,
    itemListElement: artworks.map((artwork, index) => ({
      "@type": "ListItem",
      position: index + 1,
      url: absoluteUrl(`/${lang}/obras/${getArtworkSlug(artwork)}`),
      name: getLocalized(artwork, "title", lang),
    })),
  };
}
