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
  LEARN_PUBLISHED,
  getGlossaryTerm,
  getLearnContent,
  getLearnPaths,
  getSourceUrl,
  resolveExample,
} from "@/lib/learn";
import {
  absoluteUrl,
  breadcrumbJsonLd,
  buildAlternates,
  learnGlossaryPaths,
  learnHubPaths,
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
  const { glossary } = getLearnContent(lang);
  const paths = learnGlossaryPaths();

  return {
    title: glossary.metaTitle,
    description: glossary.metaDescription,
    alternates: buildAlternates(lang, paths),
    openGraph: openGraphFor({
      lang,
      title: glossary.metaTitle,
      description: glossary.metaDescription,
      url: paths[lang],
      type: "article",
    }),
    twitter: twitterFor({
      title: glossary.metaTitle,
      description: glossary.metaDescription,
    }),
  };
}

export default async function GlossaryPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang: rawLang } = await params;
  if (!isLocale(rawLang)) notFound();
  const lang: Locale = rawLang;
  const ui = getUI(lang);
  const content = getLearnContent(lang);
  const glossary = content.glossary;
  const paths = getLearnPaths(lang);
  const alternatePaths = learnGlossaryPaths();
  const pageUrl = absoluteUrl(alternatePaths[lang]);

  return (
    <main className="oteiza-grain min-h-dvh bg-offwhite text-charcoal transition-colors duration-500">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: ui.breadcrumbHome, url: `/${lang}` },
          { name: ui.navLearn, url: learnHubPaths()[lang] },
          { name: glossary.breadcrumbLabel, url: alternatePaths[lang] },
        ])}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "DefinedTermSet",
          "@id": `${pageUrl}#glossary`,
          name: glossary.metaTitle,
          description: glossary.metaDescription,
          url: pageUrl,
          inLanguage: lang,
          datePublished: LEARN_PUBLISHED,
          dateModified: LEARN_PUBLISHED,
          isPartOf: { "@id": `${SITE_URL}/#website` },
          about: { "@id": `${SITE_URL}/#jorge-oteiza` },
          hasDefinedTerm: glossary.terms.map((term) => ({
            "@type": "DefinedTerm",
            "@id": `${pageUrl}#${term.id}`,
            name: term.term,
            description: term.definition,
            inDefinedTermSet: `${pageUrl}#glossary`,
            url: `${pageUrl}#${term.id}`,
          })),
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
          <span className="text-charcoal">{glossary.breadcrumbLabel}</span>
        </nav>

        <header className="max-w-3xl">
          <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.3em] text-rust">
            {glossary.eyebrow}
          </p>
          <h1 className="font-display text-4xl leading-[0.95] tracking-tight md:text-6xl">
            {toDisplayText(glossary.title)}
          </h1>
          <div className="mt-5 h-0.5 w-16 bg-rust transition-colors duration-500" />
          <p className="mt-7 text-lg font-light leading-[1.75] text-charcoal/85">
            {glossary.intro}
          </p>
          <p className="mt-4 text-[15px] font-light leading-relaxed text-charcoal/75">
            {glossary.note}
          </p>
        </header>

        <nav aria-label={glossary.jumpLabel} className="mt-10 border-y border-charcoal/10 py-6">
          <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-concrete">
            {glossary.jumpLabel}
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {glossary.terms.map((term) => (
              <a
                key={term.id}
                href={`#${term.id}`}
                className="border border-charcoal/10 bg-charcoal/[0.02] px-2.5 py-1.5 text-[11px] font-medium leading-none text-charcoal/80 transition-colors hover:border-rust/50 hover:text-rust"
              >
                {term.term}
              </a>
            ))}
          </div>
        </nav>

        <div className="mt-4">
          {glossary.terms.map((term, index) => {
            const examples = term.examples.map((example) => resolveExample(lang, example));
            const seeAlso = term.seeAlso.map((id) => getGlossaryTerm(content, id));

            return (
              <article
                key={term.id}
                id={term.id}
                className="scroll-mt-28 border-t border-charcoal/10 py-10 first:border-t-0 first:pt-6"
              >
                <div className="flex items-baseline gap-4">
                  <span className="shrink-0 font-mono text-[11px] text-rust">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h2 className="font-display text-2xl leading-tight tracking-tight md:text-3xl">
                    {toDisplayText(term.term)}
                  </h2>
                </div>

                <div className="mt-4 space-y-3 text-[17px] font-light leading-[1.8] text-charcoal/85">
                  <p>{term.definition}</p>
                  <p className="text-charcoal/75">{term.keyIdea}</p>
                </div>

                <div className="mt-6 grid gap-6 border-t border-charcoal/10 pt-5 sm:grid-cols-2">
                  <div>
                    <h3 className="text-[9px] font-bold uppercase tracking-[0.22em] text-concrete">
                      {toDisplayText(glossary.examplesLabel)}
                    </h3>
                    <ul className="mt-2.5 space-y-2">
                      {examples.map((example) =>
                        example.external ? (
                          <li key={example.href}>
                            <a
                              href={example.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-start gap-1.5 text-sm font-medium leading-snug text-charcoal transition-colors hover:text-rust"
                            >
                              <span>{example.label}</span>
                              <ArrowUpRight
                                size={12}
                                className="mt-1 shrink-0 text-concrete"
                                aria-hidden="true"
                              />
                            </a>
                          </li>
                        ) : (
                          <li key={example.href}>
                            <Link
                              href={example.href}
                              className="text-sm font-medium leading-snug text-charcoal underline decoration-charcoal/20 underline-offset-4 transition-colors hover:text-rust hover:decoration-rust/40"
                            >
                              {example.label}
                            </Link>
                          </li>
                        )
                      )}
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-[9px] font-bold uppercase tracking-[0.22em] text-concrete">
                      {toDisplayText(glossary.sourceLabel)}
                    </h3>
                    <ul className="mt-2.5 space-y-2">
                      {term.sources.map((sourceId) => {
                        const url = getSourceUrl(sourceId);
                        return (
                          <li key={sourceId}>
                            <a
                              href={url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-start gap-1.5 text-[13px] font-light leading-relaxed text-charcoal/75 transition-colors hover:text-rust"
                            >
                              <span>{content.sourceLabels[sourceId]}</span>
                              <ArrowUpRight
                                size={12}
                                className="mt-1 shrink-0 text-concrete"
                                aria-hidden="true"
                              />
                            </a>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                </div>

                {seeAlso.length > 0 && (
                  <p className="mt-5 flex flex-wrap items-baseline gap-x-2 gap-y-1 text-[12px] text-concrete">
                    <span className="text-[9px] font-bold uppercase tracking-[0.2em]">
                      {glossary.seeAlsoLabel}
                    </span>
                    {seeAlso.map((related, relatedIndex) => (
                      <span key={related.id}>
                        {relatedIndex > 0 && <span className="mr-2 opacity-40">·</span>}
                        <a
                          href={`#${related.id}`}
                          className="font-medium text-charcoal/80 underline decoration-charcoal/20 underline-offset-4 transition-colors hover:text-rust"
                        >
                          {related.term}
                        </a>
                      </span>
                    ))}
                  </p>
                )}
              </article>
            );
          })}
        </div>

        <section className="mt-4 border-t border-charcoal/10 pt-10">
          <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-rust">
            {glossary.ctaEyebrow}
          </p>
          <h2 className="mt-3 font-display text-2xl uppercase tracking-tight md:text-3xl">
            {toDisplayText(glossary.ctaTitle)}
          </h2>
          <p className="mt-4 max-w-2xl text-[16px] font-light leading-relaxed text-charcoal/80">
            {glossary.ctaText}
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href={paths.pillar}
              className="inline-flex items-center gap-2 bg-charcoal px-4 py-3 text-[10px] font-bold uppercase tracking-[0.2em] text-offwhite transition-colors hover:bg-rust"
            >
              {glossary.ctaPillar} <span aria-hidden="true">→</span>
            </Link>
            <Link
              href={paths.route}
              className="inline-flex items-center gap-2 border border-charcoal/20 px-4 py-3 text-[10px] font-bold uppercase tracking-[0.2em] text-charcoal transition-colors hover:border-rust hover:text-rust"
            >
              {glossary.ctaRoute} <span aria-hidden="true">→</span>
            </Link>
            <Link
              href={paths.hub}
              className="inline-flex items-center gap-2 border border-charcoal/20 px-4 py-3 text-[10px] font-bold uppercase tracking-[0.2em] text-charcoal transition-colors hover:border-rust hover:text-rust"
            >
              {glossary.ctaBack} <span aria-hidden="true">→</span>
            </Link>
          </div>
          <p className="mt-6 text-xs font-light leading-relaxed text-concrete">
            {glossary.updatedNote}
          </p>
        </section>

        <SiteFooter lang={lang} />
      </div>
    </main>
  );
}
