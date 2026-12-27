"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  animate,
  AnimatePresence,
  motion,
  useDragControls,
  useMotionValue,
  useReducedMotion,
} from "framer-motion";
import Link from "next/link";
import { ArrowUpRight, ChevronLeft, ChevronUp, SlidersHorizontal } from "lucide-react";
import type { PanInfo } from "framer-motion";
import type { Artwork } from "@/lib/types";
import { filterArtworks } from "@/lib/filterArtworks";
import { getLocalized, getUI, type LocalizedField, type Locale } from "@/lib/i18n";
import {
  ARTWORK_LABELS,
  ArtworkListItem,
  DetailView,
  formatArtworkTitle,
} from "@/components/Sidebar";

interface MobileArchiveSheetProps {
  artworks: Artwork[];
  lang: Locale;
  selectedArtwork?: Artwork | null;
  onClearSelection?: () => void;
  onSelectArtwork?: (artwork: Artwork) => void;
  activeRegion?: string | null;
  activeCategory?: string | null;
  activeMaterial?: string | null;
  onOpenFilters: () => void;
  activeFilterCount: number;
  /** Incremented when the view should return to its initial state (home/reset). */
  resetSignal: number;
}

type Snap = "peek" | "half" | "full";

const SPRING = { type: "spring" as const, stiffness: 420, damping: 42, mass: 0.9 };

export default function MobileArchiveSheet({
  artworks,
  lang,
  selectedArtwork,
  onClearSelection,
  onSelectArtwork,
  activeRegion,
  activeCategory,
  activeMaterial,
  onOpenFilters,
  activeFilterCount,
  resetSignal,
}: MobileArchiveSheetProps) {
  const ui = getUI(lang);
  const prefersReducedMotion = useReducedMotion();

  const [listSelected, setListSelected] = useState<Artwork | null>(null);
  const [snap, setSnap] = useState<Snap>("peek");
  const [height, setHeight] = useState(0);
  const [peekHeight, setPeekHeight] = useState(0);

  const panelRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const hasPositionedRef = useRef(false);
  const prevDetailRef = useRef(false);
  const dragEndedAtRef = useRef(0);
  const lastResetRef = useRef(resetSignal);

  const dragControls = useDragControls();
  const y = useMotionValue(0);

  const activeArtwork = selectedArtwork ?? listSelected;
  const isDetail = activeArtwork !== null;
  const ready = height > 0 && peekHeight > 0;

  const filteredArtworks = filterArtworks(artworks, {
    activeRegion,
    activeCategory,
    activeMaterial,
  });

  const t = useCallback(
    (key: string) => {
      const entry = (ARTWORK_LABELS as Record<string, Record<string, string>>)[key];
      return entry?.[lang] ?? key;
    },
    [lang]
  );

  const getLocalizedText = useCallback(
    (artwork: Artwork, field: string) =>
      getLocalized(artwork, field as LocalizedField, lang),
    [lang]
  );

  const title = useCallback(
    (artwork: Artwork) => formatArtworkTitle(artwork, lang),
    [lang]
  );

  // Keep the sheet geometry in sync with viewport changes (URL bar, rotation, resize).
  useEffect(() => {
    const measure = () => {
      if (panelRef.current) setHeight(panelRef.current.offsetHeight);
      if (headerRef.current) setPeekHeight(headerRef.current.offsetHeight);
    };
    measure();
    const observer = new ResizeObserver(measure);
    if (panelRef.current) observer.observe(panelRef.current);
    if (headerRef.current) observer.observe(headerRef.current);
    window.addEventListener("resize", measure);
    window.addEventListener("orientationchange", measure);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
      window.removeEventListener("orientationchange", measure);
    };
  }, []);

  // In the detail view the sheet never collapses below "half" so the map stays visible.
  const snapTarget = useCallback(
    (target: Snap) => {
      if (height <= 0) return 0;
      const halfOffset = Math.max(0, height - Math.round(height * 0.56));
      if (target === "full") return 0;
      if (target === "half") return halfOffset;
      return isDetail ? halfOffset : Math.max(0, height - peekHeight);
    },
    [height, peekHeight, isDetail]
  );

  useEffect(() => {
    if (!ready) return;
    const target = snapTarget(snap);
    if (!hasPositionedRef.current) {
      hasPositionedRef.current = true;
      y.jump(target);
      return;
    }
    const controls = animate(
      y,
      target,
      prefersReducedMotion ? { duration: 0 } : SPRING
    );
    return () => controls.stop();
  }, [ready, snap, snapTarget, y, prefersReducedMotion]);

  // Opening a record brings the sheet up to half; closing it returns to the list at half.
  useEffect(() => {
    if (!ready) return;
    if (isDetail !== prevDetailRef.current) {
      setSnap("half");
      prevDetailRef.current = isDetail;
    }
  }, [isDetail, ready]);

  // Returning home collapses the sheet back to its peek state and clears the local selection.
  useEffect(() => {
    if (resetSignal === lastResetRef.current) return;
    lastResetRef.current = resetSignal;
    setListSelected(null);
    setSnap("peek");
  }, [resetSignal]);

  // Reset the scroll position when switching between list and detail views.
  useEffect(() => {
    if (contentRef.current) contentRef.current.scrollTop = 0;
  }, [activeArtwork?.id, isDetail]);

  const handleSelect = (artwork: Artwork) => {
    setListSelected(artwork);
    onClearSelection?.();
    onSelectArtwork?.(artwork);
  };

  const handleBack = () => {
    setListSelected(null);
    onClearSelection?.();
  };

  const cycleSnap = () => {
    if (performance.now() - dragEndedAtRef.current < 250) return;
    setSnap((current) => {
      if (isDetail) return current === "full" ? "half" : "full";
      if (current === "peek") return "half";
      if (current === "half") return "full";
      return "half";
    });
  };

  const handleDragEnd = (
    _: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo
  ) => {
    const moved = Math.abs(info.offset.y) > 6 || Math.abs(info.velocity.y) > 150;
    if (!moved) {
      // Treat as a tap: let the click handler toggle the snap state.
      animate(y, snapTarget(snap), prefersReducedMotion ? { duration: 0 } : SPRING);
      return;
    }
    dragEndedAtRef.current = performance.now();

    const targets: { snap: Snap; value: number }[] = [
      { snap: "full", value: 0 },
      { snap: "half", value: snapTarget("half") },
    ];
    if (!isDetail) {
      targets.push({ snap: "peek", value: snapTarget("peek") });
    }

    const projected = y.get() + info.velocity.y * 0.18;
    let next = targets[0];
    let bestDistance = Math.abs(projected - next.value);
    for (const candidate of targets) {
      const distance = Math.abs(projected - candidate.value);
      if (distance < bestDistance) {
        next = candidate;
        bestDistance = distance;
      }
    }

    setSnap(next.snap);
    animate(y, next.value, prefersReducedMotion ? { duration: 0 } : SPRING);
  };

  return (
    <motion.div
      ref={panelRef}
      drag="y"
      dragListener={false}
      dragControls={dragControls}
      dragConstraints={{ top: 0, bottom: Math.max(0, snapTarget("peek")) }}
      dragElastic={0.04}
      dragMomentum={false}
      onDragEnd={handleDragEnd}
      style={{ y, visibility: ready ? "visible" : "hidden" }}
      className="fixed inset-x-0 bottom-0 z-40 flex h-dvh flex-col border-t border-charcoal/15 bg-offwhite shadow-[0_-16px_40px_rgba(0,0,0,0.14)] transition-colors duration-500 md:hidden"
    >
      {/* Header: drag handle + actions */}
      <div
        ref={headerRef}
        className={`shrink-0 border-b border-charcoal/10 bg-offwhite transition-colors duration-500 ${
          snap === "peek"
            ? "pb-[max(0.75rem,env(safe-area-inset-bottom))]"
            : "pb-3"
        }`}
      >
        <button
          type="button"
          aria-label={ui.worksEyebrow}
          aria-expanded={snap !== "peek"}
          onPointerDown={(event) => {
            if (event.button === 0) dragControls.start(event);
          }}
          onClick={cycleSnap}
          className="flex h-8 w-full touch-none cursor-grab items-center justify-center active:cursor-grabbing"
        >
          <span className="h-1 w-10 rounded-full bg-charcoal/20" />
        </button>

        <div className="flex items-center justify-between gap-3 px-5">
          {isDetail ? (
            <button
              type="button"
              onClick={handleBack}
              className="inline-flex min-h-11 cursor-pointer items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.15em] text-rust transition-colors hover:text-rust/70"
            >
              <ChevronLeft size={15} strokeWidth={2} />
              {ui.backToList}
            </button>
          ) : (
            <button
              type="button"
              onClick={cycleSnap}
              className="inline-flex min-h-11 cursor-pointer items-center gap-2 text-left"
            >
              <span className="text-[11px] font-semibold uppercase tracking-[0.25em] text-charcoal">
                {ui.worksEyebrow}
              </span>
              <span className="text-[10px] font-semibold tabular-nums text-concrete">
                {filteredArtworks.length}
              </span>
              <ChevronUp
                size={14}
                className={`text-concrete transition-transform duration-300 ${
                  snap === "half" ? "rotate-180" : ""
                }`}
              />
            </button>
          )}

          {!isDetail && (
            <button
              type="button"
              onClick={onOpenFilters}
              className="inline-flex min-h-11 shrink-0 cursor-pointer items-center gap-1.5 border border-charcoal/15 bg-offwhite px-3 text-[10px] font-semibold uppercase tracking-[0.15em] text-charcoal transition-colors active:bg-charcoal/[0.03]"
            >
              <SlidersHorizontal size={13} />
              {ui.filters}
              {activeFilterCount > 0 && (
                <span className="ml-0.5 inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-rust px-1 text-[9px] font-bold leading-none text-offwhite">
                  {activeFilterCount}
                </span>
              )}
            </button>
          )}
        </div>
      </div>

      {/* Scrollable content.
          The panel is full-height and translated down, so at "half"/"peek" the bottom
          part of the scroll port sits below the viewport. Adding the hidden offset as
          bottom padding lets every record be scrolled fully into the visible area. */}
      <div
        ref={contentRef}
        style={{
          paddingBottom: `calc(1.5rem + env(safe-area-inset-bottom) + ${snapTarget(snap)}px)`,
        }}
        className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 pt-4 transition-colors duration-500"
      >
        <AnimatePresence mode="wait" initial={false}>
          {!isDetail ? (
            <motion.div
              key="list"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="flex flex-col gap-3"
            >
              {filteredArtworks.length === 0 ? (
                <div className="flex flex-col items-start gap-3 border border-dashed border-charcoal/15 p-5">
                  <p className="text-xs leading-relaxed text-concrete">{ui.noResults}</p>
                  <button
                    type="button"
                    onClick={onOpenFilters}
                    className="inline-flex min-h-11 items-center gap-2 border border-charcoal/15 px-3 text-[10px] font-semibold uppercase tracking-[0.15em] text-charcoal"
                  >
                    <SlidersHorizontal size={13} />
                    {ui.filters}
                  </button>
                </div>
              ) : (
                filteredArtworks.map((artwork) => (
                  <ArtworkListItem
                    key={artwork.id}
                    artwork={artwork}
                    lang={lang}
                    t={t}
                    onSelect={handleSelect}
                  />
                ))
              )}

              <nav className="mt-3 grid grid-cols-1 gap-2" aria-label={ui.menuLabel}>
                <Link
                  href={`/${lang}/obras`}
                  className="flex min-h-11 items-center justify-between border border-charcoal/10 px-3 text-[10px] font-semibold uppercase tracking-[0.15em] text-charcoal transition-colors active:bg-charcoal/[0.03]"
                >
                  {ui.viewAllWorks}
                  <ArrowUpRight size={13} />
                </Link>
                <Link
                  href={`/${lang}/sobre`}
                  className="flex min-h-11 items-center justify-between border border-charcoal/10 px-3 text-[10px] font-semibold uppercase tracking-[0.15em] text-charcoal transition-colors active:bg-charcoal/[0.03]"
                >
                  {ui.navAbout}
                  <ArrowUpRight size={13} />
                </Link>
              </nav>
            </motion.div>
          ) : (
            <motion.div
              key={activeArtwork.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <DetailView
                artwork={activeArtwork}
                lang={lang}
                t={t}
                getLocalized={getLocalizedText}
                title={title}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
