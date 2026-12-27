import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import JsonLd from "@/components/JsonLd";
import {
  CATEGORY_KEYS,
  LOCALES,
  categoryPluralKey,
  getLocalized,
  getUI,
  isLocale,
  type Locale,
} from "@/lib/i18n";
import { artworks, getArtworkSlug, getArtworksByCategory } from "@/lib/artworks";
import { toDisplayText } from "@/lib/text";
import {
  breadcrumbJsonLd,
  buildAlternates,
  openGraphFor,
  twitterFor,
  worksIndexPaths,
  worksItemListJsonLd,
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
  const paths = worksIndexPaths();
  const title = ui.metaWorksTitle;
  const description = ui.metaWorksDescription;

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

export default async function WorksIndexPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang: rawLang } = await params;
  if (!isLocale(rawLang)) notFound();
  const lang: Locale = rawLang;
  const ui = getUI(lang);
  const paths = worksIndexPaths();
  const pageUrl = paths[lang];

  return (
    <main className="oteiza-grain min-h-dvh bg-offwhite text-charcoal transition-colors duration-500">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: ui.breadcrumbHome, url: `/${lang}` },
          { name: ui.breadcrumbWorks, url: pageUrl },
        ])}
      />
      <JsonLd data={worksItemListJsonLd(lang, pageUrl)} />

      <SiteHeader lang={lang} alternatePaths={paths} active="obras" />

      <div className="mx-auto max-w-6xl px-5 pb-4 pt-[calc(6rem+env(safe-area-inset-top))] sm:px-6 md:px-8 md:pt-28">
        <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.3em] text-rust">
          {ui.worksEyebrow}
        </p>
        <h1 className="font-display text-4xl leading-[0.95] tracking-tight md:text-6xl">
          {toDisplayText(ui.worksTitle)}
        </h1>
        <p className="mt-5 max-w-2xl text-base font-light leading-relaxed text-charcoal/80">
          {ui.worksIntro}
        </p>

        <div className="mt-14 flex flex-col gap-16">
          {CATEGORY_KEYS.map((category) => {
            const items = getArtworksByCategory(category);
            if (items.length === 0) return null;
            return (
              <section key={category} aria-labelledby={`category-${category}`}>
                <div className="mb-6 flex items-baseline justify-between gap-4 border-b border-charcoal/15 pb-3">
                  <h2
                    id={`category-${category}`}
                    className="font-display text-2xl uppercase tracking-tight md:text-3xl"
                  >
                    {toDisplayText(ui[categoryPluralKey(category)])}
                  </h2>
                  <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-concrete">
                    {items.length}
                  </span>
                </div>

                <ul className="grid gap-4 sm:grid-cols-2">
                  {items.map((artwork) => {
                    const slug = getArtworkSlug(artwork);
                    const title = getLocalized(artwork, "title", lang);
                    const city = getLocalized(artwork, "city", lang);
                    return (
                      <li key={artwork.id}>
                        <Link
                          href={`/${lang}/obras/${slug}`}
                          className="group flex h-full gap-4 border border-charcoal/10 bg-offwhite p-3 transition-all duration-300 hover:border-rust/60 hover:bg-charcoal/[0.02]"
                        >
                          <div className="relative h-20 w-20 shrink-0 overflow-hidden border border-charcoal/10 bg-charcoal/5 sm:h-24 sm:w-24">
                            <Image
                              src={artwork.image}
                              alt={title}
                              fill
                              sizes="(max-width: 640px) 80px, 96px"
                              className="object-contain grayscale transition-all duration-500 group-hover:grayscale-0"
                            />
                          </div>
                          <div className="flex min-w-0 flex-1 flex-col justify-center">
                            <h3 className="text-sm font-medium uppercase leading-snug tracking-[0.04em] text-charcoal transition-colors group-hover:text-rust">
                              {toDisplayText(title)}
                            </h3>
                            <p className="mt-2 text-[10px] uppercase tracking-[0.15em] text-concrete">
                              {artwork.year} · {city}
                            </p>
                            <p className="mt-1 text-[10px] uppercase tracking-[0.15em] text-concrete/80">
                              {getLocalized(artwork, "materials", lang)}
                            </p>
                          </div>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </section>
            );
          })}
        </div>

        <p className="mt-10 text-[10px] uppercase tracking-[0.2em] text-concrete">
          {artworks.length} · {ui.worksEyebrow}
        </p>

        <SiteFooter lang={lang} />
      </div>
    </main>
  );
}
