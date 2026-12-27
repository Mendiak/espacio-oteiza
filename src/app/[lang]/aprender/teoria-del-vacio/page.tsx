import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import JsonLd from "@/components/JsonLd";
import RichText from "@/components/learn/RichText";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { SITE_NAME, SITE_URL, getUI, isLocale, type Locale } from "@/lib/i18n";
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
  learnPillarPaths,
  openGraphFor,
  twitterFor,
} from "@/lib/seo";

const CARD_LINK =
  "group flex items-center justify-between gap-4 border border-charcoal/10 px-4 py-3.5 text-[11px] font-semibold uppercase tracking-[0.15em] text-charcoal transition-colors hover:border-rust/50 hover:text-rust";

function P({ children, lead = false }: { children: ReactNode; lead?: boolean }) {
  return (
    <p
      className={
        lead
          ? "text-lg font-light leading-[1.75] text-charcoal/85 md:text-xl"
          : "text-[17px] font-light leading-[1.8] text-charcoal/85"
      }
    >
      {children}
    </p>
  );
}

function SectionTitle({ id, children }: { id: string; children: ReactNode }) {
  return (
    <h2
      id={`${id}-title`}
      className="scroll-mt-28 font-display text-3xl leading-[1.05] tracking-tight md:text-4xl"
    >
      {typeof children === "string" ? toDisplayText(children) : children}
    </h2>
  );
}

function H3({ children }: { children: ReactNode }) {
  return (
    <h3 className="font-sans text-base font-semibold tracking-[0.01em] text-charcoal">
      {children}
    </h3>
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
  const { pillar } = getLearnContent(lang);
  const paths = learnPillarPaths();

  return {
    title: pillar.metaTitle,
    description: pillar.metaDescription,
    alternates: buildAlternates(lang, paths),
    openGraph: openGraphFor({
      lang,
      title: pillar.metaTitle,
      description: pillar.metaDescription,
      url: paths[lang],
      type: "article",
    }),
    twitter: twitterFor({
      title: pillar.metaTitle,
      description: pillar.metaDescription,
    }),
  };
}

export default async function TheoryPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang: rawLang } = await params;
  if (!isLocale(rawLang)) notFound();
  const lang: Locale = rawLang;
  const ui = getUI(lang);
  const content = getLearnContent(lang);
  const pillar = content.pillar;
  const paths = getLearnPaths(lang);
  const alternatePaths = learnPillarPaths();
  const pageUrl = absoluteUrl(alternatePaths[lang]);

  return (
    <main className="oteiza-grain min-h-dvh bg-offwhite text-charcoal transition-colors duration-500">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: ui.breadcrumbHome, url: `/${lang}` },
          { name: ui.navLearn, url: learnHubPaths()[lang] },
          { name: pillar.breadcrumbLabel, url: alternatePaths[lang] },
        ])}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": ["Article", "LearningResource"],
          "@id": `${pageUrl}#article`,
          name: pillar.metaTitle,
          headline: pillar.title,
          description: pillar.metaDescription,
          url: pageUrl,
          mainEntityOfPage: pageUrl,
          inLanguage: lang,
          datePublished: LEARN_PUBLISHED,
          dateModified: LEARN_PUBLISHED,
          author: {
            "@type": "Person",
            name: "Mikel Aramendia",
            url: "https://mendiak.github.io/portfolio/",
          },
          publisher: {
            "@type": "Organization",
            name: SITE_NAME,
            url: SITE_URL,
          },
          isPartOf: { "@id": `${SITE_URL}/#website` },
          about: { "@id": `${SITE_URL}/#jorge-oteiza` },
          learningResourceType: pillar.schema.learningResourceType,
          educationalLevel: pillar.schema.educationalLevel,
          audience: {
            "@type": "Audience",
            audienceType: pillar.schema.audienceType,
          },
          teaches: pillar.schema.teaches,
          citation: pillar.sourceIds.map(getSourceUrl),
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
          <span className="text-charcoal">{pillar.breadcrumbLabel}</span>
        </nav>

        <article className="max-w-3xl">
          <header>
            <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.3em] text-rust">
              {pillar.eyebrow}
            </p>
            <h1 className="font-display text-4xl leading-[0.95] tracking-tight md:text-6xl">
              {toDisplayText(pillar.title)}
            </h1>
            <div className="mt-5 h-0.5 w-16 bg-rust transition-colors duration-500" />
            <p className="mt-7 text-lg font-light leading-[1.75] text-charcoal/85 md:text-xl">
              <RichText value={pillar.intro} lang={lang} content={content} />
            </p>
            <p className="mt-5 text-[10px] font-semibold uppercase tracking-[0.18em] text-concrete">
              {pillar.metaLine}
            </p>
          </header>

          <aside className="mt-10 border border-charcoal/10 bg-charcoal/[0.025] p-5 md:p-6">
            <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-rust">
              {pillar.summaryTitle}
            </p>
            <ul className="mt-4 space-y-3 text-[15px] font-light leading-relaxed text-charcoal/85">
              {pillar.summary.map((item, index) => (
                <li key={index} className="flex gap-3">
                  <span
                    className="mt-[0.6rem] h-1 w-1 shrink-0 rounded-full bg-rust"
                    aria-hidden="true"
                  />
                  <span>
                    <RichText value={item} lang={lang} content={content} />
                  </span>
                </li>
              ))}
            </ul>
          </aside>

          <nav
            aria-label={pillar.tocTitle}
            className="mt-10 border-y border-charcoal/10 py-6"
          >
            <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-concrete">
              {pillar.tocTitle}
            </p>
            <ol className="mt-4 grid gap-x-8 gap-y-2 sm:grid-cols-2">
              {pillar.toc.map((item, index) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="group flex items-baseline gap-3 py-0.5 text-[13px] font-light leading-snug text-charcoal/80 transition-colors hover:text-rust"
                  >
                    <span className="font-mono text-[10px] text-concrete group-hover:text-rust">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    {toDisplayText(item.label)}
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          <div className="mt-14 flex flex-col gap-14">
            <section id={pillar.who.id} className="scroll-mt-28 space-y-5">
              <SectionTitle id={pillar.who.id}>{pillar.who.heading}</SectionTitle>
              {pillar.who.paragraphs.map((paragraph, index) => (
                <P key={index}>
                  <RichText value={paragraph} lang={lang} content={content} />
                </P>
              ))}
            </section>

            <section id={pillar.desocupar.id} className="scroll-mt-28 space-y-5">
              <SectionTitle id={pillar.desocupar.id}>{pillar.desocupar.heading}</SectionTitle>
              {pillar.desocupar.paragraphs.map((paragraph, index) => (
                <P key={index}>
                  <RichText value={paragraph} lang={lang} content={content} />
                </P>
              ))}
            </section>

            <section id={pillar.etapas.id} className="scroll-mt-28 space-y-6">
              <SectionTitle id={pillar.etapas.id}>{pillar.etapas.heading}</SectionTitle>
              <P>
                <RichText value={pillar.etapas.intro} lang={lang} content={content} />
              </P>
              <ol className="mt-2 space-y-0 border-l border-charcoal/15 pl-6">
                {pillar.etapas.items.map((item) => (
                  <li key={item.period} className="relative pb-8 last:pb-0">
                    <span
                      className="absolute -left-[1.75rem] top-1.5 h-2 w-2 rounded-full border border-rust bg-offwhite"
                      aria-hidden="true"
                    />
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-rust">
                      {item.period}
                    </p>
                    <h3 className="mt-1 font-sans text-sm font-semibold tracking-[0.01em] text-charcoal">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-[16px] font-light leading-relaxed text-charcoal/80">
                      {item.text}
                    </p>
                  </li>
                ))}
              </ol>
            </section>

            <section id={pillar.families.id} className="scroll-mt-28 space-y-6">
              <SectionTitle id={pillar.families.id}>{pillar.families.heading}</SectionTitle>
              <P>
                <RichText value={pillar.families.intro} lang={lang} content={content} />
              </P>
              {pillar.families.items.map((item) => (
                <div key={item.title} className="space-y-2 border-l border-rust/30 pl-5">
                  <H3>{item.title}</H3>
                  <P>
                    <RichText value={item.text} lang={lang} content={content} />
                  </P>
                </div>
              ))}
            </section>

            <section id={pillar.boxes.id} className="scroll-mt-28 space-y-5">
              <SectionTitle id={pillar.boxes.id}>{pillar.boxes.heading}</SectionTitle>
              {pillar.boxes.paragraphs.map((paragraph, index) => (
                <P key={index}>
                  <RichText value={paragraph} lang={lang} content={content} />
                </P>
              ))}
              <div className="border-l-2 border-rust/50 bg-charcoal/[0.02] px-5 py-4 text-[15px] font-light leading-relaxed text-charcoal/80">
                <strong className="font-semibold text-charcoal">
                  {pillar.boxes.noteTitle}
                </strong>{" "}
                <RichText value={pillar.boxes.note} lang={lang} content={content} />
              </div>
            </section>

            <section id={pillar.proposito.id} className="scroll-mt-28 space-y-5">
              <SectionTitle id={pillar.proposito.id}>{pillar.proposito.heading}</SectionTitle>
              {pillar.proposito.beforeQuote.map((paragraph, index) => (
                <P key={index}>
                  <RichText value={paragraph} lang={lang} content={content} />
                </P>
              ))}
              <blockquote className="border-l-2 border-rust py-1 pl-5">
                <p className="font-display text-xl leading-snug tracking-tight text-charcoal/90 md:text-2xl">
                  {toDisplayText(pillar.proposito.quote.text)}
                </p>
                <footer className="mt-3 font-sans text-[10px] font-semibold uppercase tracking-[0.18em] text-concrete">
                  {pillar.proposito.quote.attribution}
                </footer>
              </blockquote>
              {pillar.proposito.afterQuote.map((paragraph, index) => (
                <P key={index}>
                  <RichText value={paragraph} lang={lang} content={content} />
                </P>
              ))}
            </section>

            <section id={pillar.howTo.id} className="scroll-mt-28 space-y-5">
              <SectionTitle id={pillar.howTo.id}>{pillar.howTo.heading}</SectionTitle>
              <P>
                <RichText value={pillar.howTo.intro} lang={lang} content={content} />
              </P>
              <ul className="list-disc space-y-3 pl-5 text-[17px] font-light leading-relaxed text-charcoal/85 marker:text-rust">
                {pillar.howTo.questions.map((question, index) => (
                  <li key={index}>
                    <RichText value={question} lang={lang} content={content} />
                  </li>
                ))}
              </ul>
              <P>
                <RichText value={pillar.howTo.afterList} lang={lang} content={content} />
              </P>
              <aside className="border border-charcoal/10 bg-charcoal/[0.02] p-5">
                <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-rust">
                  {pillar.howTo.asideTitle}
                </p>
                <p className="mt-2 text-[15px] font-light leading-relaxed text-charcoal/80">
                  <RichText value={pillar.howTo.asideText} lang={lang} content={content} />
                </p>
              </aside>
            </section>

            <section id={pillar.faq.id} className="scroll-mt-28 space-y-6">
              <SectionTitle id={pillar.faq.id}>{pillar.faq.heading}</SectionTitle>
              <div className="space-y-6">
                {pillar.faq.items.map((faq) => (
                  <div key={faq.question} className="border-t border-charcoal/10 pt-6">
                    <h3 className="font-sans text-base font-semibold leading-snug tracking-[0.01em] text-charcoal">
                      {faq.question}
                    </h3>
                    <p className="mt-2 text-[16px] font-light leading-[1.75] text-charcoal/80">
                      <RichText value={faq.answer} lang={lang} content={content} />
                    </p>
                  </div>
                ))}
              </div>
              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  href={`/${lang}`}
                  className="inline-flex items-center gap-2 bg-charcoal px-4 py-3 text-[10px] font-bold uppercase tracking-[0.2em] text-offwhite transition-colors hover:bg-rust"
                >
                  {pillar.mapCta} <span aria-hidden="true">→</span>
                </Link>
                <Link
                  href={`/${lang}/obras`}
                  className="inline-flex items-center gap-2 border border-charcoal/20 px-4 py-3 text-[10px] font-bold uppercase tracking-[0.2em] text-charcoal transition-colors hover:border-rust hover:text-rust"
                >
                  {pillar.catalogCta} <span aria-hidden="true">→</span>
                </Link>
              </div>
            </section>

            <section id={pillar.sources.id} className="scroll-mt-28 space-y-5">
              <SectionTitle id={pillar.sources.id}>{pillar.sources.heading}</SectionTitle>
              <P>
                <RichText value={pillar.sources.intro} lang={lang} content={content} />
              </P>
              <ol className="space-y-4 border-t border-charcoal/10 pt-5">
                {pillar.sourceIds.map((sourceId, index) => (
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
              <div className="border border-charcoal/10 bg-charcoal/[0.02] p-5 text-[13px] font-light leading-relaxed text-charcoal/75">
                <p>
                  <strong className="font-semibold text-charcoal">
                    {pillar.sources.methodTitle}
                  </strong>{" "}
                  <RichText value={pillar.sources.method} lang={lang} content={content} />
                </p>
              </div>
            </section>
          </div>

          <section className="mt-16 border-t border-charcoal/10 pt-10">
            <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-rust">
              {pillar.relatedEyebrow}
            </p>
            <h2 className="mt-3 font-display text-2xl uppercase tracking-tight md:text-3xl">
              {toDisplayText(pillar.relatedTitle)}
            </h2>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <Link href={paths.glossary} className={CARD_LINK}>
                <span>{pillar.glossaryCta}</span>
                <span aria-hidden="true" className="text-rust">
                  →
                </span>
              </Link>
              <Link href={paths.route} className={CARD_LINK}>
                <span>{pillar.routeCta}</span>
                <span aria-hidden="true" className="text-rust">
                  →
                </span>
              </Link>
              {pillar.relatedWorkIds.map((id) => {
                const item = workRef(lang, id);
                return (
                  <Link key={id} href={item.href} className={CARD_LINK}>
                    <span>{item.title}</span>
                    <span aria-hidden="true" className="text-rust">
                      →
                    </span>
                  </Link>
                );
              })}
            </div>
          </section>
        </article>

        <SiteFooter lang={lang} />
      </div>
    </main>
  );
}
