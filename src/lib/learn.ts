import { artworks, getArtworkSlug } from "./artworks";
import { getLocalized, type Locale } from "./i18n";
import {
  learnGlossaryPaths,
  learnHubPaths,
  learnPillarPaths,
  learnRoutePaths,
} from "./seo";
import { enContent } from "@/content/learn/en";
import { esContent } from "@/content/learn/es";
import { euContent } from "@/content/learn/eu";
import {
  HOMENAJE_LEONARDO_URL,
  LEARN_PUBLISHED,
  SOURCE_URLS,
  type SourceId,
} from "@/content/learn/sources";
import type {
  GlossaryExample,
  GlossaryTermContent,
  LearnContent,
} from "@/content/learn/types";

export type {
  FaqItem,
  FamilyItem,
  GlossaryContent,
  GlossaryExample,
  GlossaryTermContent,
  HubCard,
  HubCardKey,
  HubContent,
  InlineNode,
  LearnContent,
  PillarContent,
  PromoContent,
  RichText,
  RouteCluster,
  RouteContent,
  RouteFact,
  RouteStop,
  TimelineItem,
} from "@/content/learn/types";
export type { SourceId } from "@/content/learn/sources";
export { HOMENAJE_LEONARDO_URL, LEARN_PUBLISHED, SOURCE_URLS };

export interface LearnPaths {
  hub: string;
  pillar: string;
  glossary: string;
  route: string;
}

export function getLearnContent(lang: Locale): LearnContent {
  if (lang === "en") return enContent;
  if (lang === "eu") return euContent;
  return esContent;
}

export function getLearnPaths(lang: Locale): LearnPaths {
  return {
    hub: learnHubPaths()[lang],
    pillar: learnPillarPaths()[lang],
    glossary: learnGlossaryPaths()[lang],
    route: learnRoutePaths()[lang],
  };
}

export function getGlossaryTerm(
  content: LearnContent,
  id: string
): GlossaryTermContent {
  const term = content.glossary.terms.find((item) => item.id === id);
  if (!term) throw new Error(`Unknown glossary term: ${id}`);
  return term;
}

export function workRef(
  lang: Locale,
  id: string
): { title: string; href: string; year: string; city: string } {
  const artwork = artworks.find((item) => item.id === id);
  if (!artwork) throw new Error(`Unknown artwork: ${id}`);
  return {
    title: getLocalized(artwork, "title", lang),
    href: `/${lang}/obras/${getArtworkSlug(artwork)}`,
    year: artwork.year,
    city: getLocalized(artwork, "city", lang),
  };
}

export function resolveExample(
  lang: Locale,
  example: GlossaryExample
): { label: string; href: string; external: boolean } {
  if (example.artworkId) {
    const { title, href } = workRef(lang, example.artworkId);
    return { label: title, href, external: false };
  }

  if (example.label && example.href) {
    return { label: example.label, href: example.href, external: true };
  }

  throw new Error("Invalid glossary example");
}

export function getSourceUrl(id: SourceId): string {
  return SOURCE_URLS[id];
}
