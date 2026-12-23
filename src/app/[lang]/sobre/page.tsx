import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import JsonLd from "@/components/JsonLd";
import { LOCALES, SITE_URL, getUI, isLocale, type Locale } from "@/lib/i18n";
import {
  aboutPaths,
  absoluteUrl,
  breadcrumbJsonLd,
  buildAlternates,
  openGraphFor,
  personJsonLd,
  twitterFor,
} from "@/lib/seo";

export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang: rawLang } = await params;
  if (!isLocale(rawLang)) notFound();
  const lang = rawLang;
  const ui = getUI(lang);
  const paths = aboutPaths();
  const title = ui.metaAboutTitle;
  const description = ui.metaAboutDescription;

  return {
    title,
    description,
    alternates: buildAlternates(lang, paths),
    openGraph: openGraphFor({
      lang,
      title,
      description,
      url: paths[lang],
    }),
    twitter: twitterFor({ title, description }),
  };
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang: rawLang } = await params;
  if (!isLocale(rawLang)) notFound();
  const lang: Locale = rawLang;
  const ui = getUI(lang);
  const paths = aboutPaths();
  const pageUrl = paths[lang];

  return (
    <main className="oteiza-grain h-screen overflow-y-auto bg-offwhite text-charcoal transition-colors duration-500">
      <JsonLd data={breadcrumbJsonLd([
        { name: ui.breadcrumbHome, url: `/${lang}` },
        { name: ui.breadcrumbAbout, url: pageUrl },
      ])} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "AboutPage",
          name: ui.metaAboutTitle,
          description: ui.metaAboutDescription,
          url: absoluteUrl(pageUrl),
          inLanguage: lang,
          isPartOf: { "@id": `${SITE_URL}/#website` },
          about: personJsonLd(),
        }}
      />

      <SiteHeader lang={lang} alternatePaths={paths} active="sobre" />

      <div className="mx-auto max-w-4xl px-6 pb-4 pt-28 md:px-8">
        <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.3em] text-rust">
          {ui.breadcrumbAbout}
        </p>
        <h1 className="font-display text-4xl leading-[0.95] tracking-tight md:text-6xl">
          {ui.aboutSubtitle}
        </h1>
        <div className="mt-5 h-0.5 w-16 bg-rust transition-colors duration-500" />

        <div className="mt-12 flex flex-col gap-10">
          <section>
            <h2 className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-concrete">
              {ui.aboutProjectTitle}
            </h2>
            <p className="text-base font-light leading-relaxed text-charcoal/85">
              {ui.aboutProjectText}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href={`/${lang}`}
                className="inline-flex items-center gap-2 bg-charcoal px-4 py-2.5 text-[10px] font-bold uppercase tracking-[0.2em] text-offwhite transition-colors hover:bg-rust"
              >
                {ui.navMap} →
              </Link>
              <Link
                href={`/${lang}/obras`}
                className="inline-flex items-center gap-2 border border-charcoal/20 px-4 py-2.5 text-[10px] font-bold uppercase tracking-[0.2em] text-charcoal transition-colors hover:border-rust hover:text-rust"
              >
                {ui.viewAllWorks}
              </Link>
            </div>
          </section>

          <section>
            <h2 className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-concrete">
              {ui.aboutTheoryTitle}
            </h2>
            <p className="text-base font-light leading-relaxed text-charcoal/85">
              {ui.aboutTheoryText}
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-concrete">
              {ui.aboutBioTitle}
            </h2>
            <div className="relative mb-5 h-[240px] overflow-hidden border border-charcoal/10 bg-charcoal/5 md:h-[320px] group/img">
              <Image
                src="/images/oteiza.jpg"
                alt="Jorge Oteiza"
                fill
                priority
                sizes="(max-width: 768px) 100vw, 896px"
                className="object-cover grayscale transition-all duration-1000 group-hover/img:grayscale-0"
              />
            </div>
            <p className="text-base font-light leading-relaxed text-charcoal/85">
              {ui.aboutBioText}
            </p>
            <a
              href={ui.wikipediaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-block self-start border-b border-rust/30 pb-0.5 text-[10px] font-bold uppercase tracking-[0.2em] text-rust transition-colors duration-300 hover:border-charcoal/30 hover:text-charcoal"
            >
              {ui.aboutReadMore} →
            </a>
          </section>
        </div>

        <SiteFooter lang={lang} />
      </div>
    </main>
  );
}
