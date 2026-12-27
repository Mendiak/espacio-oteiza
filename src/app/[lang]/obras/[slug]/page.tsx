import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, MapPin } from "lucide-react";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import JsonLd from "@/components/JsonLd";
import { getLocalized, getUI, isLocale, type Locale, type UIStrings } from "@/lib/i18n";
import { getLearnContent, getLearnPaths } from "@/lib/learn";
import { toDisplayText } from "@/lib/text";
import {
  artworks,
  getArtworkBySlug,
  getArtworkSlug,
  getRelatedArtworks,
} from "@/lib/artworks";
import {
  artworkJsonLd,
  artworkPaths,
  breadcrumbJsonLd,
  buildAlternates,
  openGraphFor,
  truncate,
  twitterFor,
} from "@/lib/seo";

type Params = Promise<{ lang: string; slug: string }>;

export function generateStaticParams() {
  return artworks.map((artwork) => ({ slug: getArtworkSlug(artwork) }));
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const { lang: rawLang, slug } = await params;
  if (!isLocale(rawLang)) notFound();
  const lang = rawLang;
  const artwork = getArtworkBySlug(slug);
  if (!artwork) notFound();

  const title = getLocalized(artwork, "title", lang);
  const city = getLocalized(artwork, "city", lang);
  const paths = artworkPaths(slug);
  const pageTitle = `${title} (${artwork.year}) — ${city}`;
  const description = truncate(getLocalized(artwork, "description", lang), 158);

  return {
    title: pageTitle,
    description,
    alternates: buildAlternates(lang, paths),
    openGraph: openGraphFor({
      lang,
      title: pageTitle,
      description,
      url: paths[lang],
      image: artwork.image,
      imageAlt: title,
      type: "article",
    }),
    twitter: twitterFor({
      title: pageTitle,
      description,
      image: artwork.image,
    }),
  };
}

export default async function ArtworkPage({ params }: { params: Params }) {
  const { lang: rawLang, slug } = await params;
  if (!isLocale(rawLang)) notFound();
  const lang: Locale = rawLang;
  const artwork = getArtworkBySlug(slug);
  if (!artwork) notFound();

  const ui = getUI(lang);
  const paths = artworkPaths(slug);
  const pageUrl = paths[lang];

  const title = getLocalized(artwork, "title", lang);
  const city = getLocalized(artwork, "city", lang);
  const country = getLocalized(artwork, "country", lang);
  const description = getLocalized(artwork, "description", lang);
  const materials = getLocalized(artwork, "materials", lang);
  const categoryLabel = ui[artwork.category];
  const subtypeLabel = artwork.subtype
    ? (ui[artwork.subtype as keyof UIStrings] ?? artwork.subtype)
    : null;
  const related = getRelatedArtworks(artwork);
  const learnContent = getLearnContent(lang);
  const learnPaths = getLearnPaths(lang);
  const isPamplonaRoute = artwork.city_en === "Pamplona";
  const osmUrl = `https://www.openstreetmap.org/?mlat=${artwork.latitude}&mlon=${artwork.longitude}#map=15/${artwork.latitude}/${artwork.longitude}`;

  return (
    <main className="oteiza-grain min-h-dvh bg-offwhite text-charcoal transition-colors duration-500">
      <JsonLd data={artworkJsonLd(artwork, lang, pageUrl)} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: ui.breadcrumbHome, url: `/${lang}` },
          { name: ui.breadcrumbWorks, url: paths[lang].replace(/\/[^/]+$/, "") },
          { name: title, url: pageUrl },
        ])}
      />

      <SiteHeader lang={lang} alternatePaths={paths} active="obras" />

      <article className="mx-auto max-w-6xl px-5 pb-4 pt-[calc(5.5rem+env(safe-area-inset-top))] sm:px-6 md:px-8 md:pt-28">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-8 flex flex-wrap items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-concrete">
          <Link href={`/${lang}`} className="transition-colors hover:text-rust">
            {ui.breadcrumbHome}
          </Link>
          <span aria-hidden="true">/</span>
          <Link href={`/${lang}/obras`} className="transition-colors hover:text-rust">
            {ui.breadcrumbWorks}
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-charcoal">{title}</span>
        </nav>

        {/* Header */}
        <header className="mb-10">
          <div className="mb-3 flex items-center gap-2 text-rust">
            <div className="h-px w-6 bg-rust/40" />
            <span className="text-[10px] font-bold uppercase tracking-[0.3em]">
              {ui.artworkSheet} · {categoryLabel}
            </span>
          </div>
          <h1 className="max-w-4xl font-display text-4xl leading-[0.95] tracking-tight md:text-6xl">
            {toDisplayText(title)}
          </h1>
          <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-concrete">
            {artwork.year} · {city}, {country}
          </p>
        </header>

        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Image */}
          <div className="lg:col-span-5">
            <div className="group/img relative aspect-[4/3] overflow-hidden border border-charcoal/10 bg-charcoal/5">
              <Image
                src={artwork.image}
                alt={title}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 480px"
                className="object-contain p-4 grayscale transition-all duration-1000 group-hover/img:grayscale-0"
              />
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {artwork.material.map((material) => (
                <span
                  key={material}
                  className="rounded-sm border border-charcoal/10 bg-charcoal/5 px-2 py-0.5 text-[8px] font-bold uppercase tracking-widest text-concrete"
                >
                  {ui[material as keyof UIStrings] ?? material}
                </span>
              ))}
            </div>
          </div>

          {/* Content */}
          <div className="flex flex-col gap-8 lg:col-span-7">
            <div className="relative border-l border-rust/20 pl-5">
              <p className="text-base font-light leading-relaxed text-charcoal/90">
                {description}
              </p>
              {artwork.reference && (
                <a
                  href={artwork.reference}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.15em] text-rust/80 transition-colors hover:text-rust"
                >
                  <span className="h-px w-3 bg-rust/40" />
                  {ui.reference} ↗
                </a>
              )}
            </div>

            <dl className="grid gap-x-8 gap-y-5 border-t border-charcoal/10 pt-6 sm:grid-cols-2">
              <div>
                <dt className="mb-1 text-[9px] font-bold uppercase tracking-[0.2em] text-concrete">
                  {ui.year}
                </dt>
                <dd className="text-sm font-medium text-charcoal">{artwork.year}</dd>
              </div>
              <div>
                <dt className="mb-1 text-[9px] font-bold uppercase tracking-[0.2em] text-concrete">
                  {ui.location}
                </dt>
                <dd className="flex items-start gap-1.5 text-sm font-medium text-charcoal">
                  <MapPin size={13} className="mt-0.5 shrink-0 text-concrete" />
                  <span>
                    {city}, {country}
                  </span>
                </dd>
              </div>
              <div>
                <dt className="mb-1 text-[9px] font-bold uppercase tracking-[0.2em] text-concrete">
                  {ui.materials}
                </dt>
                <dd className="text-sm font-medium text-charcoal">{materials}</dd>
              </div>
              <div>
                <dt className="mb-1 text-[9px] font-bold uppercase tracking-[0.2em] text-concrete">
                  {ui.spatiality}
                </dt>
                <dd className="flex flex-col gap-1 text-sm font-medium text-charcoal">
                  <span>{categoryLabel}</span>
                  {subtypeLabel && (
                    <span className="text-[10px] font-bold uppercase tracking-[0.1em] italic text-rust">
                      {subtypeLabel}
                    </span>
                  )}
                </dd>
              </div>
              <div className="sm:col-span-2">
                <dt className="mb-1 text-[9px] font-bold uppercase tracking-[0.2em] text-concrete">
                  {ui.coordinates}
                </dt>
                <dd className="font-mono text-xs text-charcoal">
                  {artwork.latitude.toFixed(4)}, {artwork.longitude.toFixed(4)}
                </dd>
              </div>
            </dl>

            <div className="flex flex-wrap gap-3">
              <Link
                href={`/${lang}?obra=${slug}`}
                className="inline-flex min-h-12 items-center gap-2 bg-charcoal px-4 py-3 text-[10px] font-bold uppercase tracking-[0.2em] text-offwhite transition-colors hover:bg-rust"
              >
                {ui.viewOnMap} →
              </Link>
              <a
                href={osmUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center gap-2 border border-charcoal/20 px-4 py-3 text-[10px] font-bold uppercase tracking-[0.2em] text-charcoal transition-colors hover:border-rust hover:text-rust"
              >
                {ui.openInOsm} <ArrowUpRight size={13} />
              </a>
            </div>

            {isPamplonaRoute && (
              <div className="border border-charcoal/10 bg-charcoal/[0.02] p-4">
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-rust">
                  {learnContent.route.breadcrumbLabel}
                </p>
                <p className="mt-2 text-sm font-light leading-relaxed text-charcoal/80">
                  {learnContent.route.workCallout}
                </p>
                <Link
                  href={learnPaths.route}
                  className="mt-3 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-rust transition-colors hover:text-charcoal"
                >
                  {learnContent.route.workCalloutCta} <span aria-hidden="true">→</span>
                </Link>
              </div>
            )}
          </div>
        </div>

        {/* Related */}
        {related.length > 0 && (
          <section aria-labelledby="related-title" className="mt-20 border-t border-charcoal/10 pt-10">
            <h2
              id="related-title"
              className="mb-6 font-display text-2xl uppercase tracking-tight md:text-3xl"
            >
              {ui.relatedWorks}
            </h2>
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {related.map((item) => {
                const itemTitle = getLocalized(item, "title", lang);
                const itemCity = getLocalized(item, "city", lang);
                return (
                  <li key={item.id}>
                    <Link
                      href={`/${lang}/obras/${getArtworkSlug(item)}`}
                      className="group flex h-full flex-col border border-charcoal/10 p-3 transition-all duration-300 hover:border-rust/60 hover:bg-charcoal/[0.02]"
                    >
                      <div className="relative mb-3 aspect-[4/3] overflow-hidden border border-charcoal/10 bg-charcoal/5">
                        <Image
                          src={item.image}
                          alt={itemTitle}
                          fill
                          sizes="(max-width: 640px) 100vw, 240px"
                          className="object-contain p-2 grayscale transition-all duration-500 group-hover:grayscale-0"
                        />
                      </div>
                      <h3 className="text-xs font-medium uppercase leading-snug tracking-[0.04em] text-charcoal transition-colors group-hover:text-rust">
                        {toDisplayText(itemTitle)}
                      </h3>
                      <p className="mt-1.5 text-[9px] uppercase tracking-[0.15em] text-concrete">
                        {item.year} · {itemCity}
                      </p>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </section>
        )}

        <div className="mt-14 flex flex-wrap items-center gap-x-6 gap-y-2 text-[10px] font-bold uppercase tracking-[0.2em]">
          <Link
            href={`/${lang}/obras`}
            className="inline-flex min-h-11 items-center gap-2 text-rust transition-colors hover:text-charcoal"
          >
            <ArrowLeft size={13} /> {ui.backToWorks}
          </Link>
          <Link
            href={`/${lang}`}
            className="inline-flex min-h-11 items-center text-concrete transition-colors hover:text-rust"
          >
            {ui.backToMap}
          </Link>
        </div>

        <SiteFooter lang={lang} />
      </article>
    </main>
  );
}
