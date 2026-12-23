import artworksData from "@/data/artworks.json";
import type { Artwork } from "./types";
import { getLocalized, type Locale } from "./i18n";

export const artworks = artworksData as Artwork[];

export function slugify(input: string): string {
  return input
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

const idToSlug = new Map<string, string>();
const slugToArtwork = new Map<string, Artwork>();

for (const artwork of artworks) {
  const base = slugify(artwork.title_es) || artwork.id;
  let slug = base;
  let suffix = 2;
  while (slugToArtwork.has(slug)) {
    slug = `${base}-${suffix++}`;
  }
  idToSlug.set(artwork.id, slug);
  slugToArtwork.set(slug, artwork);
}

export function getArtworkSlug(artwork: Artwork): string {
  return idToSlug.get(artwork.id) ?? artwork.id;
}

export function getArtworkBySlug(slug: string): Artwork | undefined {
  return slugToArtwork.get(slug);
}

export const artworkSlugs: string[] = [...slugToArtwork.keys()];

export function getArtworksByCategory(category: Artwork["category"]): Artwork[] {
  return artworks.filter((artwork) => artwork.category === category);
}

export function getRelatedArtworks(artwork: Artwork, limit = 4): Artwork[] {
  const sameCity = artworks.filter(
    (other) =>
      other.id !== artwork.id &&
      other.city_en === artwork.city_en &&
      other.country_en === artwork.country_en
  );
  const sameCategory = artworks.filter(
    (other) =>
      other.id !== artwork.id &&
      !sameCity.includes(other) &&
      other.category === artwork.category
  );
  return [...sameCity, ...sameCategory].slice(0, limit);
}

export function localizedCity(artwork: Artwork, lang: Locale): string {
  return getLocalized(artwork, "city", lang);
}
