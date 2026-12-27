import type { SourceId } from "./sources";

export type InlineNode =
  | { kind: "glossary"; id: string; label?: string }
  | { kind: "work"; id: string; label?: string }
  | { kind: "link"; href: string; label: string; external?: boolean }
  | { kind: "em"; text: string }
  | { kind: "strong"; text: string };

export type RichText = string | Array<string | InlineNode>;

export const term = (id: string, label?: string): InlineNode => ({
  kind: "glossary",
  id,
  label,
});

export const work = (id: string, label?: string): InlineNode => ({
  kind: "work",
  id,
  label,
});

export const ext = (label: string, href: string): InlineNode => ({
  kind: "link",
  href,
  label,
  external: true,
});

export const em = (text: string): InlineNode => ({ kind: "em", text });

export const strong = (text: string): InlineNode => ({ kind: "strong", text });

export type HubCardKey = "pillar" | "glossary" | "route";

export interface HubCard {
  key: HubCardKey;
  index: string;
  title: string;
  description: string;
  cta: string;
}

export interface HubStep {
  title: string;
  text: string;
}

export interface HubContent {
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  title: string;
  intro: string;
  cards: HubCard[];
  howToTitle: string;
  steps: HubStep[];
  catalogCta: string;
  mapCta: string;
  note: string;
}

export interface TimelineItem {
  period: string;
  title: string;
  text: string;
}

export interface FamilyItem {
  title: string;
  text: RichText;
}

export interface FaqItem {
  question: string;
  answer: RichText;
}

export interface PillarContent {
  metaTitle: string;
  metaDescription: string;
  breadcrumbLabel: string;
  eyebrow: string;
  title: string;
  metaLine: string;
  intro: RichText;
  summaryTitle: string;
  summary: RichText[];
  tocTitle: string;
  toc: { id: string; label: string }[];
  who: { id: string; heading: string; paragraphs: RichText[] };
  desocupar: { id: string; heading: string; paragraphs: RichText[] };
  etapas: { id: string; heading: string; intro: RichText; items: TimelineItem[] };
  families: { id: string; heading: string; intro: RichText; items: FamilyItem[] };
  boxes: {
    id: string;
    heading: string;
    paragraphs: RichText[];
    noteTitle: string;
    note: RichText;
  };
  proposito: {
    id: string;
    heading: string;
    beforeQuote: RichText[];
    quote: { text: string; attribution: string };
    afterQuote: RichText[];
  };
  howTo: {
    id: string;
    heading: string;
    intro: RichText;
    questions: RichText[];
    afterList: RichText;
    asideTitle: string;
    asideText: RichText;
  };
  faq: { id: string; heading: string; items: FaqItem[] };
  sources: { id: string; heading: string; intro: RichText; methodTitle: string; method: RichText };
  sourceIds: SourceId[];
  mapCta: string;
  catalogCta: string;
  relatedEyebrow: string;
  relatedTitle: string;
  glossaryCta: string;
  relatedWorkIds: string[];
  routeCta: string;
  schema: {
    learningResourceType: string;
    educationalLevel: string;
    audienceType: string;
    teaches: string[];
  };
}

export interface GlossaryExample {
  artworkId?: string;
  label?: string;
  href?: string;
}

export interface GlossaryTermContent {
  id: string;
  term: string;
  definition: string;
  keyIdea: string;
  examples: GlossaryExample[];
  sources: SourceId[];
  seeAlso: string[];
}

export interface GlossaryContent {
  metaTitle: string;
  metaDescription: string;
  breadcrumbLabel: string;
  eyebrow: string;
  title: string;
  intro: string;
  note: string;
  jumpLabel: string;
  examplesLabel: string;
  sourceLabel: string;
  seeAlsoLabel: string;
  ctaEyebrow: string;
  ctaTitle: string;
  ctaText: string;
  ctaPillar: string;
  ctaBack: string;
  ctaRoute: string;
  updatedNote: string;
  terms: GlossaryTermContent[];
}

export interface RouteFact {
  label: string;
  value: string;
}

export interface RouteStop {
  artworkId: string;
  location: string;
  key: string;
}

export interface RouteCluster {
  title: string;
  text: string;
  stops: string;
}

export interface RouteContent {
  metaTitle: string;
  metaDescription: string;
  breadcrumbLabel: string;
  eyebrow: string;
  title: string;
  metaLine: string;
  intro: RichText;
  facts: RouteFact[];
  mapCta: string;
  stopMapCta: string;
  stopRecordCta: string;
  orderTitle: string;
  orderIntro: RichText;
  stops: RouteStop[];
  clustersTitle: string;
  clusters: RouteCluster[];
  tipsTitle: string;
  tips: string[];
  beforeTitle: string;
  beforeText: RichText;
  beforeCta: string;
  glossaryCta: string;
  sourcesTitle: string;
  sourceIds: SourceId[];
  updatedNote: string;
  workCallout: string;
  workCalloutCta: string;
  schema: {
    touristType: string;
    itemListName: string;
  };
}

export interface PromoContent {
  eyebrow: string;
  title: string;
  text: string;
  pillarCta: string;
  glossaryCta: string;
}

export interface LearnContent {
  hub: HubContent;
  pillar: PillarContent;
  glossary: GlossaryContent;
  route: RouteContent;
  promo: PromoContent;
  sourceLabels: Record<SourceId, string>;
}
