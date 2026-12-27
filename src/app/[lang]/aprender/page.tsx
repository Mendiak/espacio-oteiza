import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import JsonLd from "@/components/JsonLd";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { SITE_URL, getUI, isLocale, type Locale } from "@/lib/i18n";
import { toDisplayText } from "@/lib/text";
import {
  getLearnContent,
  getLearnPaths,
  type HubCardKey,
} from "@/lib/learn";
import {
  absoluteUrl,
  breadcrumbJsonLd,
  buildAlternates,
  learnGlossaryPaths,
  learnHubPaths,
  learnPillarPaths,
  learnRoutePaths,
  openGraphFor,
  twitterFor,
} from "@/lib/seo";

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
  const { hub } = getLearnContent(lang);
  const paths = learnHubPaths();

  return {
    title: hub.metaTitle,
    description: hub.metaDescription,
    alternates: buildAlternates(lang, paths),
    openGraph: openGraphFor({
      lang,
      title: hub.metaTitle,
      description: hub.metaDescription,
      url: paths[lang],
    }),
    twitter: twitterFor({
      title: hub.metaTitle,
      description: hub.metaDescription,
    }),
  };
}

function pathForCard(key: HubCardKey, paths: ReturnType<typeof getLearnPaths>): string {
  if (key === "pillar") return paths.pillar;
  if (key === "route") return paths.route;
  return paths.glossary;
}

export default async function LearnPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang: rawLang } = await params;
  if (!isLocale(rawLang)) notFound();
  const lang: Locale = rawLang;
  const ui = getUI(lang);
  const content = getLearnContent(lang);
  const hub = content.hub;
  const paths = getLearnPaths(lang);
  const alternatePaths = learnHubPaths();
  const pageUrl = absoluteUrl(alternatePaths[lang]);

  return (
    <main className="oteiza-grain min-h-dvh bg-offwhite text-charcoal transition-colors duration-500">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: ui.breadcrumbHome, url: `/${lang}` },
          { name: ui.navLearn, url: alternatePaths[lang] },
        ])}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          "@id": `${pageUrl}#page`,
          name: hub.metaTitle,
          description: hub.metaDescription,
          url: pageUrl,
          inLanguage: lang,
          isPartOf: { "@id": `${SITE_URL}/#website` },
          about: { "@id": `${SITE_URL}/#jorge-oteiza` },
          mainEntity: {
            "@type": "ItemList",
            itemListElement: [
              {
                "@type": "ListItem",
                position: 1,
                url: absoluteUrl(learnPillarPaths()[lang]),
                name: content.pillar.title,
              },
              {
                "@type": "ListItem",
                position: 2,
                url: absoluteUrl(learnGlossaryPaths()[lang]),
                name: content.glossary.title,
              },
              {
                "@type": "ListItem",
                position: 3,
                url: absoluteUrl(learnRoutePaths()[lang]),
                name: content.route.title,
              },
            ],
          },
        }}
      />

      <SiteHeader lang={lang} alternatePaths={alternatePaths} active="aprender" />

      <div className="mx-auto max-w-5xl px-5 pb-4 pt-[calc(6rem+env(safe-area-inset-top))] sm:px-6 md:px-8 md:pt-28">
        <nav
          aria-label="Breadcrumb"
          className="mb-8 flex flex-wrap items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-concrete"
        >
          <Link href={`/${lang}`} className="transition-colors hover:text-rust">
            {ui.breadcrumbHome}
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-charcoal">{ui.navLearn}</span>
        </nav>

        <header className="max-w-3xl">
          <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.3em] text-rust">
            {hub.eyebrow}
          </p>
          <h1 className="font-display text-4xl leading-[0.95] tracking-tight md:text-6xl">
            {toDisplayText(hub.title)}
          </h1>
          <div className="mt-5 h-0.5 w-16 bg-rust transition-colors duration-500" />
          <p className="mt-7 text-lg font-light leading-relaxed text-charcoal/80">
            {hub.intro}
          </p>
        </header>

        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {hub.cards.map((card) => (
            <Link
              key={card.key}
              href={pathForCard(card.key, paths)}
              className="group flex flex-col justify-between border border-charcoal/10 bg-charcoal/[0.015] p-6 transition-all duration-300 hover:border-rust/60 hover:bg-charcoal/[0.035] md:p-8"
            >
              <div>
                <div className="flex items-start justify-between gap-4">
                  <span className="font-mono text-[11px] text-concrete">{card.index}</span>
                  <ArrowUpRight
                    size={18}
                    className="text-concrete transition-colors group-hover:text-rust"
                    aria-hidden="true"
                  />
                </div>
                <h2 className="mt-8 font-display text-2xl leading-tight tracking-tight">
                  {toDisplayText(card.title)}
                </h2>
                <p className="mt-4 text-[15px] font-light leading-relaxed text-charcoal/75">
                  {card.description}
                </p>
              </div>
              <span className="mt-8 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-rust">
                {card.cta} <span aria-hidden="true">→</span>
              </span>
            </Link>
          ))}
        </div>

        <section className="mt-16 max-w-3xl border-t border-charcoal/10 pt-8">
          <h2 className="font-display text-2xl tracking-tight md:text-3xl">
            {toDisplayText(hub.howToTitle)}
          </h2>
          <ol className="mt-6 space-y-5">
            {hub.steps.map((step, index) => (
              <li key={step.title} className="flex gap-5">
                <span className="mt-0.5 font-mono text-[11px] text-rust">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="font-sans text-sm font-semibold tracking-[0.01em] text-charcoal">
                    {step.title}
                  </h3>
                  <p className="mt-1 text-[15px] font-light leading-relaxed text-charcoal/75">
                    {step.text}
                  </p>
                </div>
              </li>
            ))}
          </ol>

          <div className="mt-10 flex flex-wrap gap-3">
            <Link
              href={`/${lang}/obras`}
              className="inline-flex items-center gap-2 border border-charcoal/20 px-4 py-2.5 text-[10px] font-bold uppercase tracking-[0.2em] text-charcoal transition-colors hover:border-rust hover:text-rust"
            >
              {hub.catalogCta} <span aria-hidden="true">→</span>
            </Link>
            <Link
              href={`/${lang}`}
              className="inline-flex items-center gap-2 border border-charcoal/20 px-4 py-2.5 text-[10px] font-bold uppercase tracking-[0.2em] text-charcoal transition-colors hover:border-rust hover:text-rust"
            >
              {hub.mapCta} <span aria-hidden="true">→</span>
            </Link>
          </div>

          <p className="mt-8 text-xs font-light leading-relaxed text-concrete">
            {hub.note}
          </p>
        </section>

        <SiteFooter lang={lang} />
      </div>
    </main>
  );
}
