import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, MapPin } from "lucide-react";
import JsonLd from "@/components/JsonLd";
import RichText from "@/components/learn/RichText";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { SITE_URL, getUI, isLocale, type Locale } from "@/lib/i18n";
import {
  LEARN_PUBLISHED,
  getLearnContent,
  getLearnPaths,
  getSourceUrl,
  workRef,
} from "@/lib/learn";
import { toDisplayText } from "@/lib/text";
import {
  absoluteUrl,
  breadcrumbJsonLd,
  buildAlternates,
  learnHubPaths,
  learnRoutePaths,
  openGraphFor,
  twitterFor,
} from "@/lib/seo";

function P({ children }: { children: ReactNode }) {
  return (
    <p className="text-[17px] font-light leading-[1.8] text-charcoal/85">{children}</p>
  );
}

function SectionTitle({ id, children }: { id: string; children: string }) {
  return (
    <h2
      id={id}
      className="scroll-mt-28 font-display text-3xl leading-[1.05] tracking-tight md:text-4xl"
    >
      {toDisplayText(children)}
    </h2>
  );
}

export function generateStaticParams() {
  return [{ lang: "es" }, { lang: "en" }, { lang: "eu" }];
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang: rawLang } = await params;
  if (!isLocale(rawLang)) notFound();
  const lang = rawLang;
  const { route } = getLearnContent(lang);
  const paths = learnRoutePaths();

  return {
    title: route.metaTitle,
    description: route.metaDescription,
    alternates: buildAlternates(lang, paths),
    openGraph: openGraphFor({
      lang,
      title: route.metaTitle,
      description: route.metaDescription,
      url: paths[lang],
      type: "article",
    }),
    twitter: twitterFor({
      title: route.metaTitle,
      description: route.metaDescription,
    }),
  };
}

export default async function PamplonaRoutePage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang: rawLang } = await params;
  if (!isLocale(rawLang)) notFound();
  const lang: Locale = rawLang;
  const ui = getUI(lang);
  const content = getLearnContent(lang);
  const route = content.route;
  const paths = getLearnPaths(lang);
  const alternatePaths = learnRoutePaths();
  const pageUrl = absoluteUrl(alternatePaths[lang]);

  const stops = route.stops.map((stop, index) => ({
    ...stop,
    index,
    ...workRef(lang, stop.artworkId),
  }));

  const firstStop = stops[0];
  const firstSlug = firstStop.href.split("/").pop();
  const mapHref = `/${lang}?obra=${firstSlug}`;

  return (
    <main className="oteiza-grain min-h-dvh bg-offwhite text-charcoal transition-colors duration-500">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: ui.breadcrumbHome, url: `/${lang}` },
          { name: ui.navLearn, url: learnHubPaths()[lang] },
          { name: route.breadcrumbLabel, url: alternatePaths[lang] },
        ])}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "TouristTrip",
          "@id": `${pageUrl}#route`,
          name: route.title,
          description: route.metaDescription,
          url: pageUrl,
          inLanguage: lang,
          datePublished: LEARN_PUBLISHED,
          dateModified: LEARN_PUBLISHED,
          touristType: route.schema.touristType,
          isPartOf: { "@id": `${SITE_URL}/#website` },
          about: { "@id": `${SITE_URL}/#jorge-oteiza` },
          itinerary: {
            "@type": "ItemList",
            name: route.schema.itemListName,
            numberOfItems: stops.length,
            itemListElement: stops.map((stop) => ({
              "@type": "ListItem",
              position: stop.index + 1,
              item: {
                "@type": "VisualArtwork",
                name: stop.title,
                url: absoluteUrl(stop.href),
              },
            })),
          },
        }}
      />

      <SiteHeader lang={lang} alternatePaths={alternatePaths} active="aprender" />

      <div className="mx-auto max-w-4xl px-5 pb-4 pt-[calc(6rem+env(safe-area-inset-top))] sm:px-6 md:px-8 md:pt-28">
        <nav
          aria-label="Breadcrumb"
          className="mb-8 flex flex-wrap items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-concrete"
        >
          <Link href={`/${lang}`} className="transition-colors hover:text-rust">
            {ui.breadcrumbHome}
          </Link>
          <span aria-hidden="true">/</span>
          <Link href={paths.hub} className="transition-colors hover:text-rust">
            {ui.navLearn}
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-charcoal">{route.breadcrumbLabel}</span>
        </nav>

        <article>
          <header>
            <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.3em] text-rust">
              {route.eyebrow}
            </p>
            <h1 className="font-display text-4xl leading-[0.95] tracking-tight md:text-6xl">
              {toDisplayText(route.title)}
            </h1>
            <div className="mt-5 h-0.5 w-16 bg-rust transition-colors duration-500" />
            <p className="mt-7 max-w-3xl text-lg font-light leading-[1.75] text-charcoal/85 md:text-xl">
              <RichText value={route.intro} lang={lang} content={content} />
            </p>
            <p className="mt-5 text-[10px] font-semibold uppercase tracking-[0.18em] text-concrete">
              {route.metaLine}
            </p>
          </header>

          <dl className="mt-10 grid gap-px border border-charcoal/10 bg-charcoal/10 sm:grid-cols-2 lg:grid-cols-4">
            {route.facts.map((fact) => (
              <div key={fact.label} className="bg-offwhite p-4">
                <dt className="text-[9px] font-bold uppercase tracking-[0.2em] text-concrete">
                  {fact.label}
                </dt>
                <dd className="mt-1.5 text-[13px] font-medium leading-snug text-charcoal">
                  {fact.value}
                </dd>
              </div>
            ))}
          </dl>

          <div className="mt-6">
            <Link
              href={mapHref}
              className="inline-flex items-center gap-2 border border-charcoal/20 px-4 py-2.5 text-[10px] font-bold uppercase tracking-[0.2em] text-charcoal transition-colors hover:border-rust hover:text-rust"
            >
              <MapPin size={13} aria-hidden="true" />
              {route.mapCta} <span aria-hidden="true">→</span>
            </Link>
          </div>

          <div className="mt-14 flex flex-col gap-14">
            <section aria-labelledby="order-title" className="scroll-mt-28 space-y-5">
              <SectionTitle id="order-title">{route.orderTitle}</SectionTitle>
              <P>
                <RichText value={route.orderIntro} lang={lang} content={content} />
              </P>

              <ol className="mt-2 space-y-0 border-l border-charcoal/15 pl-6">
                {stops.map((stop) => {
                  const slug = stop.href.split("/").pop();
                  return (
                    <li key={stop.artworkId} className="relative pb-10 last:pb-0">
                      <span
                        className="absolute -left-[1.75rem] top-1.5 h-2 w-2 rounded-full border border-rust bg-offwhite"
                        aria-hidden="true"
                      />
                      <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-rust">
                        {String(stop.index + 1).padStart(2, "0")} · {stop.year}
                      </p>
                      <h3 className="mt-1.5 font-display text-2xl leading-tight tracking-tight">
                        <Link
                          href={stop.href}
                          className="transition-colors hover:text-rust"
                        >
                          {toDisplayText(stop.title)}
                        </Link>
                      </h3>
                      <p className="mt-1.5 flex items-start gap-1.5 text-[12px] font-medium uppercase tracking-[0.12em] text-concrete">
                        <MapPin size={12} className="mt-0.5 shrink-0" aria-hidden="true" />
                        <span>{stop.location}</span>
                      </p>
                      <p className="mt-3 text-[16px] font-light leading-[1.75] text-charcoal/80">
                        {stop.key}
                      </p>
                      <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-[10px] font-bold uppercase tracking-[0.18em]">
                        <Link
                          href={stop.href}
                          className="inline-flex items-center gap-1.5 text-rust transition-colors hover:text-charcoal"
                        >
                          {route.stopRecordCta} <span aria-hidden="true">→</span>
                        </Link>
                        <Link
                          href={`/${lang}?obra=${slug}`}
                          className="inline-flex items-center gap-1.5 text-concrete transition-colors hover:text-rust"
                        >
                          {route.stopMapCta} <span aria-hidden="true">↗</span>
                        </Link>
                      </div>
                    </li>
                  );
                })}
              </ol>
            </section>

            <section aria-labelledby="clusters-title" className="scroll-mt-28 space-y-5">
              <SectionTitle id="clusters-title">{route.clustersTitle}</SectionTitle>
              <div className="grid gap-4 sm:grid-cols-2">
                {route.clusters.map((cluster) => (
                  <div key={cluster.title} className="border border-charcoal/10 p-5">
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-rust">
                      {cluster.stops}
                    </p>
                    <h3 className="mt-2 font-display text-xl leading-tight tracking-tight">
                      {toDisplayText(cluster.title)}
                    </h3>
                    <p className="mt-2 text-[15px] font-light leading-relaxed text-charcoal/80">
                      {cluster.text}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            <section aria-labelledby="tips-title" className="scroll-mt-28 space-y-5">
              <SectionTitle id="tips-title">{route.tipsTitle}</SectionTitle>
              <ul className="list-disc space-y-3 pl-5 text-[16px] font-light leading-relaxed text-charcoal/85 marker:text-rust">
                {route.tips.map((tip, index) => (
                  <li key={index}>{tip}</li>
                ))}
              </ul>
            </section>

            <section className="space-y-5 border-t border-charcoal/10 pt-10">
              <h2 className="font-display text-2xl uppercase tracking-tight md:text-3xl">
                {toDisplayText(route.beforeTitle)}
              </h2>
              <P>
                <RichText value={route.beforeText} lang={lang} content={content} />
              </P>
              <div className="flex flex-wrap gap-3">
                <Link
                  href={paths.pillar}
                  className="inline-flex items-center gap-2 bg-charcoal px-4 py-3 text-[10px] font-bold uppercase tracking-[0.2em] text-offwhite transition-colors hover:bg-rust"
                >
                  {route.beforeCta} <span aria-hidden="true">→</span>
                </Link>
                <Link
                  href={paths.glossary}
                  className="inline-flex items-center gap-2 border border-charcoal/20 px-4 py-3 text-[10px] font-bold uppercase tracking-[0.2em] text-charcoal transition-colors hover:border-rust hover:text-rust"
                >
                  {route.glossaryCta} <span aria-hidden="true">→</span>
                </Link>
              </div>
            </section>

            <section className="space-y-5 border-t border-charcoal/10 pt-10">
              <h2 className="font-display text-2xl uppercase tracking-tight md:text-3xl">
                {toDisplayText(route.sourcesTitle)}
              </h2>
              <ol className="space-y-4">
                {route.sourceIds.map((sourceId, index) => (
                  <li key={sourceId} className="flex gap-4">
                    <span className="mt-1 font-mono text-[10px] text-rust">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <a
                      href={getSourceUrl(sourceId)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-start gap-1.5 text-[15px] font-light leading-relaxed text-charcoal/80 transition-colors hover:text-rust"
                    >
                      <span>{content.sourceLabels[sourceId]}</span>
                      <ArrowUpRight
                        size={13}
                        className="mt-1.5 shrink-0 text-concrete transition-colors group-hover:text-rust"
                        aria-hidden="true"
                      />
                    </a>
                  </li>
                ))}
              </ol>
              <p className="text-xs font-light leading-relaxed text-concrete">
                {route.updatedNote}
              </p>
            </section>
          </div>
        </article>

        <SiteFooter lang={lang} />
      </div>
    </main>
  );
}
