import type { Artwork } from "./types";

const EUSKAL_HERRIA_CITIES = [
  "Agiña",
  "Alzuza",
  "Arrasate",
  "Ataun",
  "Azkoitia",
  "Biarritz",
  "Bilbao",
  "Eibar",
  "Elizondo",
  "Galdakao",
  "Irun",
  "Itziar (Deba)",
  "Leioa",
  "Luzaide / Valcarlos",
  "Orio",
  "Ordizia",
  "Oñati",
  "Pamplona",
  "San Sebastian",
  "Tolosa",
  "Zarautz",
  "Zumarraga",
];

const LATIN_AMERICA_COUNTRIES = [
  "Argentina",
  "Chile",
  "Colombia",
  "Mexico",
  "Peru",
  "Uruguay",
];

export interface ArtworkFilterState {
  activeRegion?: string | null;
  activeCategory?: string | null;
  activeMaterial?: string | null;
}

export function filterArtworks(
  artworks: Artwork[],
  { activeRegion, activeCategory, activeMaterial }: ArtworkFilterState
): Artwork[] {
  return artworks.filter((artwork) => {
    if (activeRegion) {
      const country = artwork.country_en;
      const city = artwork.city_en;

      if (activeRegion === "Euskal Herria") {
        if (!EUSKAL_HERRIA_CITIES.includes(city)) return false;
      } else if (activeRegion === "Spain") {
        if (country !== "Spain") return false;
        if (EUSKAL_HERRIA_CITIES.includes(city)) return false;
      } else if (activeRegion === "Latin America") {
        if (!LATIN_AMERICA_COUNTRIES.includes(country)) return false;
      } else if (activeRegion === "World") {
        if (country === "Spain") return false;
      }
    }

    if (activeCategory && artwork.category !== activeCategory) {
      return false;
    }

    if (activeMaterial && !artwork.material.includes(activeMaterial)) {
      return false;
    }

    return true;
  });
}
