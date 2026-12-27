"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { MapPin, Calendar, Box, Maximize2, ChevronLeft, Crosshair, Copy, ArrowUpRight } from "lucide-react";
import type { Artwork } from "@/lib/types";
import { filterArtworks } from "@/lib/filterArtworks";
import { getArtworkSlug } from "@/lib/artworks";
import { getLocalized as getLocalizedField } from "@/lib/i18n";

interface SidebarProps {
  artworks: Artwork[];
  lang: "es" | "en" | "eu";
  selectedArtwork?: Artwork | null;
  onClearSelection?: () => void;
  onSelectArtwork?: (artwork: Artwork) => void;
  activeRegion?: string | null;
  activeCategory?: string | null;
  activeMaterial?: string | null;
  /** Reset the map/view when the brand title is pressed. */
  onHomeClick?: () => void;
}

export const ARTWORK_LABELS = {
  materials: { es: "Materiales", en: "Materials", eu: "Materialak" },
  spatiality: { es: "Espacialidad", en: "Spatiality", eu: "Espazialitatea" },
  built: { es: "Obra Construida", en: "Built Work", eu: "Eraikitako Obra" },
  intervention: { es: "Intervención", en: "Intervention", eu: "Interbentzioa" },
  unbuilt: { es: "No Realizada", en: "Unbuilt", eu: "Eraiki Gabea" },
  visual: { es: "Archivo Visual", en: "Visual Archive", eu: "Artxibo Bisuala" },
  sculpture: { es: "Escultura", en: "Sculpture", eu: "Eskultura" },
  landscape: { es: "Paisaje", en: "Landscape", eu: "Paisaia" },
  monument: { es: "Monumento", en: "Monument", eu: "Monumentua" },
  project: { es: "Proyecto", en: "Project", eu: "Proiektua" },
  location: { es: "Ubicación", en: "Location", eu: "Kokalekua" },
  coordinates: { es: "Coordenadas", en: "Coordinates", eu: "Koordenadak" },
  year: { es: "Año", en: "Year", eu: "Urtea" },
  back: { es: "Volver", en: "Back", eu: "Itzuli" },
  backToList: { es: "Volver al listado", en: "Back to list", eu: "Itzuli zerrendara" },
  steel: { es: "Acero", en: "Steel", eu: "Altzairua" },
  iron: { es: "Hierro", en: "Iron", eu: "Burdina" },
  stone: { es: "Piedra", en: "Stone", eu: "Harria" },
  bronze: { es: "Bronce", en: "Bronze", eu: "Brontzea" },
  archive: { es: "Archivo", en: "Archive", eu: "Artxiboa" },
  reference: { es: "Referencia", en: "Reference", eu: "Erreferentzia" },
  copied: { es: "¡Copiado!", en: "Copied!", eu: "Kopiatuta!" },
  viewFullPage: { es: "Ver ficha completa", en: "View full record", eu: "Ikusi fitxa osoa" },
};

export type ArtworkLabelKey = keyof typeof ARTWORK_LABELS;

export function formatArtworkTitle(artwork: Artwork, lang: "es" | "en" | "eu"): string {
  const key = `title_${lang}` as keyof Artwork;
  return (artwork[key] as string)
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toUpperCase();
}

export default function Sidebar({ artworks, lang, selectedArtwork, onClearSelection, onSelectArtwork, activeRegion, activeCategory, activeMaterial, onHomeClick }: SidebarProps) {
  const [listSelected, setListSelected] = useState<Artwork | null>(null);
  const backButtonRef = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const lastDetailIdRef = useRef<string | null>(null);
  const wasDetailRef = useRef(false);

  const filteredArtworks = filterArtworks(artworks, {
    activeRegion,
    activeCategory,
    activeMaterial,
  });

  // Use external selection (map marker) when set, otherwise local list selection
  const activeArtwork = selectedArtwork ?? listSelected;
  const isDetail = activeArtwork !== null;

  // Move focus into the detail view and back to the previous list item on return
  useEffect(() => {
    if (isDetail) {
      lastDetailIdRef.current = activeArtwork?.id ?? null;
      if (!wasDetailRef.current) backButtonRef.current?.focus();
    } else if (wasDetailRef.current) {
      const id = lastDetailIdRef.current;
      let raf = requestAnimationFrame(() => {
        raf = requestAnimationFrame(() => {
          const target = id
            ? listRef.current?.querySelector<HTMLElement>(
                `[data-artwork-id="${CSS.escape(id)}"]`
              )
            : null;
          target?.focus();
        });
      });
      wasDetailRef.current = isDetail;
      return () => cancelAnimationFrame(raf);
    }
    wasDetailRef.current = isDetail;
  }, [isDetail, activeArtwork?.id]);

  const t = (key: string) => {
    const entry = (ARTWORK_LABELS as Record<string, Record<string, string>>)[key];
    return entry?.[lang] ?? key;
  };

  const getLocalized = (artwork: Artwork, field: string) => {
    const key = `${field}_${lang}` as keyof Artwork;
    return artwork[key] as string;
  };

  const handleSelect = (artwork: Artwork) => {
    setListSelected(artwork);
    onClearSelection?.();
    onSelectArtwork?.(artwork);
  };

  const handleBack = () => {
    setListSelected(null);
    if (selectedArtwork) onClearSelection?.();
  };

  const title = (artwork: Artwork) => formatArtworkTitle(artwork, lang);

  return (
    <motion.aside
      initial={{ x: "-100%", opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-0 left-0 bottom-0 w-[min(430px,100vw)] bg-offwhite z-40 border-r border-charcoal/10 shadow-2xl flex flex-col transition-colors duration-500 oteiza-grain"
    >
      {/* Header */}
      <div className="shrink-0 p-6 pb-4">
        <Link
          href={`/${lang}`}
          onClick={onHomeClick}
          className="mb-3 inline-block bg-offwhite/50 px-2 py-1 font-display text-2xl uppercase tracking-tighter text-charcoal drop-shadow-md backdrop-blur-md transition-colors duration-500"
        >
          espacio oteiza
        </Link>
        <div className="flex items-center gap-3 mb-1">
          {isDetail ? (
            <button
              ref={backButtonRef}
              onClick={handleBack}
              className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.15em] text-rust hover:text-rust/70 transition-colors cursor-pointer group"
            >
              <ChevronLeft size={14} strokeWidth={2} className="transition-transform group-hover:-translate-x-0.5" />
              {t("backToList")}
            </button>
          ) : (
            <span className="text-[11px] font-semibold uppercase tracking-[0.4em] text-charcoal transition-colors duration-500">
              {t("archive")}
            </span>
          )}
        </div>
        <div className="w-full h-px bg-charcoal/15 transition-colors duration-500 mt-3" />
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto px-6 pb-6">
        <AnimatePresence mode="wait">
          {!isDetail ? (
            <motion.div
              key="list"
              ref={listRef}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col gap-3"
            >
              {filteredArtworks.map((artwork) => (
                <ArtworkListItem
                  key={artwork.id}
                  artwork={artwork}
                  lang={lang}
                  t={t}
                  onSelect={handleSelect}
                />
              ))}
            </motion.div>
          ) : activeArtwork ? (
            <DetailView
              key="detail"
              artwork={activeArtwork}
              lang={lang}
              t={t}
              getLocalized={getLocalized}
              title={title}
            />
          ) : null}
        </AnimatePresence>
      </div>
    </motion.aside>
  );
}

export function ArtworkListItem({
  artwork,
  lang,
  t,
  onSelect,
}: {
  artwork: Artwork;
  lang: "es" | "en" | "eu";
  t: (key: string) => string;
  onSelect: (artwork: Artwork) => void;
}) {
  const localizedTitle = formatArtworkTitle(artwork, lang);
  return (
    <button
      type="button"
      data-artwork-id={artwork.id}
      onClick={() => onSelect(artwork)}
      className="flex w-full cursor-pointer gap-4 border border-charcoal/5 bg-offwhite p-3 text-left transition-all duration-300 hover:border-charcoal/20 hover:bg-charcoal/[0.02] group"
    >
      {/* Thumbnail */}
      <div className="relative flex h-24 w-24 shrink-0 items-center justify-center overflow-hidden border border-charcoal/10 bg-charcoal/5">
        {artwork.image && !artwork.image.includes("placeholder") ? (
          <Image
            src={artwork.image}
            alt={localizedTitle}
            fill
            sizes="96px"
            className="object-contain grayscale transition-all duration-500 group-hover:grayscale-0"
          />
        ) : (
          <div className="flex h-10 w-10 rotate-45 items-center justify-center border border-concrete/20">
            <div className="h-6 w-6 -rotate-12 border border-rust/20" />
          </div>
        )}
      </div>

      {/* Info */}
      <div className="min-w-0 flex-1">
        <h3 className="line-clamp-2 text-xs font-medium uppercase leading-snug tracking-[0.05em] text-charcoal transition-colors duration-500">
          {localizedTitle}
        </h3>
        <div className="mt-1.5 flex flex-col gap-0.5">
          <span className="text-[9px] font-medium uppercase tracking-[0.15em] text-concrete">
            {artwork.year}
          </span>
          <span className="truncate text-[9px] font-medium uppercase tracking-[0.15em] text-concrete">
            {getLocalizedField(artwork, "city", lang)}
          </span>
          <span className="truncate text-[9px] font-medium uppercase tracking-[0.15em] text-concrete">
            {t(artwork.category)}
          </span>
        </div>
        <div className="mt-1.5 flex items-center gap-1.5">
          {artwork.material.map((m) => (
            <span
              key={m}
              className="rounded-[1px] bg-charcoal/5 px-1.5 py-[1px] text-[7px] font-semibold uppercase tracking-widest text-concrete"
            >
              {t(m)}
            </span>
          ))}
        </div>
      </div>
    </button>
  );
}

export function DetailView({
  artwork,
  lang,
  t,
  getLocalized,
  title,
}: {
  artwork: Artwork;
  lang: "es" | "en" | "eu";
  t: (key: string) => string;
  getLocalized: (artwork: Artwork, field: string) => string;
  title: (artwork: Artwork) => string;
}) {
  const [copied, setCopied] = useState(false);
  const city = getLocalized(artwork, "city");
  const country = getLocalized(artwork, "country");
  const description = getLocalized(artwork, "description");
  const materialsText = getLocalized(artwork, "materials");

  const copyCoords = () => {
    void navigator.clipboard.writeText(`${artwork.latitude}, ${artwork.longitude}`).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      {/* Image */}
      <div className="relative h-[260px] bg-charcoal/5 border border-charcoal/10 overflow-hidden mb-6 transition-colors duration-500 group/img">
        {artwork.image && !artwork.image.includes("placeholder") ? (
          <>
            <Image
              src={artwork.image}
              alt={getLocalized(artwork, "title")}
              fill
              sizes="(max-width: 430px) 100vw, 430px"
              fetchPriority="low"
              className="object-contain grayscale filter transition-all duration-1000 group-hover/img:grayscale-0"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-charcoal/20 to-transparent opacity-0 group-hover/img:opacity-100 transition-opacity duration-700" />
          </>
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-4">
            <div className="w-16 h-16 border border-concrete/20 rotate-45 flex items-center justify-center">
              <div className="w-10 h-10 border border-rust/20 -rotate-12" />
            </div>
            <span className="text-[10px] uppercase tracking-[0.4em] text-concrete/60 font-semibold">
              {t("visual")}
            </span>
          </div>
        )}
        <div className="absolute bottom-3 left-4 flex gap-2">
          {artwork.material.map((m) => (
            <span
              key={m}
              className="px-2 py-0.5 bg-offwhite/90 backdrop-blur-sm border border-charcoal/10 text-[8px] uppercase tracking-widest text-charcoal/70 font-bold rounded-sm"
            >
              {t(m)}
            </span>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-col gap-6">
        <div>
          <div className="flex items-center gap-2 text-rust mb-2">
            <div className="w-6 h-px bg-rust/30" />
            <span className="text-[10px] uppercase tracking-[0.3em] font-bold">
              {t(artwork.category)}
            </span>
          </div>
          <h2 className="text-xl md:text-2xl mb-4 leading-[1.1] text-charcoal font-light tracking-tight transition-colors duration-500">
            {title(artwork)}
          </h2>

          <div className="grid grid-cols-2 gap-3">
            <div className="flex items-start gap-2">
              <Calendar size={13} className="text-concrete mt-0.5 shrink-0" />
              <div className="flex flex-col">
                <span className="text-[8px] uppercase tracking-wider text-concrete font-bold">{t("year")}</span>
                <span className="text-xs text-charcoal font-medium">{artwork.year}</span>
              </div>
            </div>
            <div className="flex items-start gap-2 min-w-0">
              <MapPin size={13} className="text-concrete mt-0.5 shrink-0" />
              <div className="flex flex-col min-w-0">
                <span className="text-[8px] uppercase tracking-wider text-concrete font-bold">{t("location")}</span>
                <span className="text-xs text-charcoal font-medium break-words">{city}, {country}</span>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={copyCoords}
            aria-label={`${t("coordinates")}: ${artwork.latitude.toFixed(4)}, ${artwork.longitude.toFixed(4)}`}
            className="flex items-start gap-2 mt-3 cursor-pointer group text-left"
          >
            <Crosshair size={13} className="text-concrete mt-0.5 shrink-0" />
            <div className="flex flex-col">
              <span className="text-[8px] uppercase tracking-wider text-concrete font-bold flex items-center gap-1.5">
                {t("coordinates")}
                <span role="status" aria-live="polite" className="text-rust font-bold">
                  {copied ? t("copied") : ""}
                </span>
                <Copy size={9} className="text-concrete/40 group-hover:text-rust transition-colors" />
              </span>
              <span className="text-xs text-charcoal font-medium font-mono">
                {artwork.latitude.toFixed(4)}, {artwork.longitude.toFixed(4)}
              </span>
            </div>
          </button>
        </div>

        <div className="relative pl-5">
          <div className="absolute left-0 top-0 bottom-0 w-px bg-rust/20" />
          <p className="text-sm leading-relaxed text-charcoal/90 font-light text-justify transition-colors duration-500">
            {description}
          </p>
          {artwork.reference && (
            <a
              href={artwork.reference}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 mt-3 text-[10px] uppercase tracking-[0.15em] text-rust/70 hover:text-rust transition-colors duration-300 font-semibold"
            >
              <span className="w-3 h-px bg-rust/30" />
              {t("reference")}
            </a>
          )}
        </div>

        <div className="pt-5 border-t border-charcoal/10 grid grid-cols-2 gap-6">
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-2">
              <Box size={13} className="text-concrete shrink-0" />
              <h4 className="text-[9px] uppercase tracking-[0.2em] text-concrete font-bold transition-colors duration-500">
                {t("materials")}
              </h4>
            </div>
            <p className="text-[11px] text-charcoal/80 leading-relaxed font-medium transition-colors duration-500">
              {materialsText}
            </p>
          </div>

          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-2">
              <Maximize2 size={13} className="text-concrete shrink-0" />
              <h4 className="text-[9px] uppercase tracking-[0.2em] text-concrete font-bold transition-colors duration-500">
                {t("spatiality")}
              </h4>
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-[11px] text-charcoal/80 font-medium capitalize transition-colors duration-500">
                {t(artwork.category)}
              </span>
              {artwork.subtype && (
                <span className="text-[9px] uppercase tracking-[0.1em] text-rust font-bold italic transition-colors duration-500">
                  {t(artwork.subtype)}
                </span>
              )}
            </div>
          </div>
        </div>

        <Link
          href={`/${lang}/obras/${getArtworkSlug(artwork)}`}
          className="flex items-center justify-between gap-3 px-4 py-3 border border-charcoal/15 hover:border-rust bg-charcoal/[0.02] hover:bg-rust/[0.04] text-[10px] uppercase tracking-[0.2em] font-bold text-charcoal hover:text-rust transition-all duration-300 group"
        >
          <span>{t("viewFullPage")}</span>
          <ArrowUpRight size={14} className="shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </Link>
      </div>
    </motion.div>
  );
}
