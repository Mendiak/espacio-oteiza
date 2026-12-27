"use client";

import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { getUI, type Locale } from "@/lib/i18n";
import { toDisplayText } from "@/lib/text";
import {
  FILTER_CATEGORIES,
  FILTER_MATERIALS,
  FILTER_REGIONS,
  FILTER_REGION_LABELS,
  FILTER_T,
} from "@/components/Filters";

interface MobileFiltersSheetProps {
  open: boolean;
  onClose: () => void;
  lang: Locale;
  activeRegion: string | null;
  setActiveRegion: (region: string | null) => void;
  activeCategory: string | null;
  setActiveCategory: (category: string | null) => void;
  activeMaterial: string | null;
  setActiveMaterial: (material: string | null) => void;
  onResetView: () => void;
  resultsCount: number;
}

function categoryGlyph(category: string) {
  if (category === "intervention") {
    return "rotate-45 border-rust bg-rust/80";
  }
  if (category === "unbuilt") {
    return "border-dashed border-concrete bg-concrete/20 opacity-70";
  }
  return "border-charcoal bg-charcoal";
}

export default function MobileFiltersSheet({
  open,
  onClose,
  lang,
  activeRegion,
  setActiveRegion,
  activeCategory,
  setActiveCategory,
  activeMaterial,
  setActiveMaterial,
  onResetView,
  resultsCount,
}: MobileFiltersSheetProps) {
  const ui = getUI(lang);
  const t = FILTER_T[lang];
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      previouslyFocused?.focus?.();
    };
  }, [open, onClose]);

  const optionClass = (active: boolean) =>
    `flex min-h-11 w-full cursor-pointer items-center justify-between gap-2 border px-3 py-2 text-left text-xs transition-colors duration-300 ${
      active
        ? "border-rust/60 bg-rust/[0.05] text-rust"
        : "border-charcoal/10 bg-offwhite text-charcoal active:bg-charcoal/[0.03]"
    }`;

  const dotClass = (active: boolean) =>
    `h-2 w-2 shrink-0 rounded-full transition-colors ${
      active ? "bg-rust" : "border border-charcoal/25 bg-transparent"
    }`;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[60] flex items-end justify-center bg-charcoal/50 backdrop-blur-sm md:hidden"
          onClick={onClose}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="mobile-filters-title"
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", stiffness: 380, damping: 38 }}
            className="flex max-h-[90dvh] w-full flex-col border-t border-charcoal/15 bg-offwhite oteiza-grain transition-colors duration-500"
            onClick={(event) => event.stopPropagation()}
          >
            {/* Header */}
            <div className="flex shrink-0 items-center justify-between gap-3 border-b border-charcoal/10 px-5 py-4">
              <div className="flex items-center gap-3">
                <h2
                  id="mobile-filters-title"
                  className="text-[11px] font-semibold uppercase tracking-[0.35em] text-charcoal"
                >
                  {toDisplayText(ui.filters)}
                </h2>
                <span className="text-[10px] font-semibold tabular-nums text-concrete">
                  {resultsCount}
                </span>
              </div>
              <button
                ref={closeRef}
                type="button"
                onClick={onClose}
                aria-label={ui.close}
                className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center border border-charcoal/10 text-concrete transition-colors hover:text-rust"
              >
                <X size={18} strokeWidth={1.5} />
              </button>
            </div>

            {/* Groups */}
            <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 py-5">
              <div className="flex flex-col gap-6">
                <section aria-labelledby="mobile-filter-territory">
                  <h3
                    id="mobile-filter-territory"
                    className="mb-3 text-[10px] font-bold uppercase tracking-[0.3em] text-concrete"
                  >
                    {toDisplayText(t.territory)}
                  </h3>
                  <div className="grid grid-cols-2 gap-2">
                    {FILTER_REGIONS.map((region) => {
                      const active = activeRegion === region;
                      return (
                        <button
                          key={region}
                          type="button"
                          aria-pressed={active}
                          onClick={() => setActiveRegion(active ? null : region)}
                          className={optionClass(active)}
                        >
                          <span>{FILTER_REGION_LABELS[lang][region]}</span>
                          <span className={dotClass(active)} />
                        </button>
                      );
                    })}
                  </div>
                </section>

                <div className="h-px w-8 bg-concrete/30" />

                <section aria-labelledby="mobile-filter-spatiality">
                  <h3
                    id="mobile-filter-spatiality"
                    className="mb-3 text-[10px] font-bold uppercase tracking-[0.3em] text-concrete"
                  >
                    {toDisplayText(t.spatiality)}
                  </h3>
                  <div className="flex flex-col gap-2">
                    {FILTER_CATEGORIES.map((category) => {
                      const active = activeCategory === category;
                      return (
                        <button
                          key={category}
                          type="button"
                          aria-pressed={active}
                          onClick={() => setActiveCategory(active ? null : category)}
                          className={optionClass(active)}
                        >
                          <span className="flex items-center gap-3">
                            <span
                              className={`h-3 w-3 shrink-0 border ${categoryGlyph(category)}`}
                            />
                            {t[category as keyof typeof t]}
                          </span>
                          <span className={dotClass(active)} />
                        </button>
                      );
                    })}
                  </div>
                </section>

                <div className="h-px w-8 bg-concrete/30" />

                <section aria-labelledby="mobile-filter-material">
                  <h3
                    id="mobile-filter-material"
                    className="mb-3 text-[10px] font-bold uppercase tracking-[0.3em] text-concrete"
                  >
                    {toDisplayText(t.material)}
                  </h3>
                  <div className="grid grid-cols-2 gap-2">
                    {FILTER_MATERIALS.map((material) => {
                      const active = activeMaterial === material;
                      return (
                        <button
                          key={material}
                          type="button"
                          aria-pressed={active}
                          onClick={() => setActiveMaterial(active ? null : material)}
                          className={optionClass(active)}
                        >
                          <span>{t[material as keyof typeof t]}</span>
                          <span className={dotClass(active)} />
                        </button>
                      );
                    })}
                  </div>
                </section>
              </div>
            </div>

            {/* Actions */}
            <div className="flex shrink-0 items-center gap-3 border-t border-charcoal/10 bg-offwhite px-5 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] transition-colors duration-500">
              <button
                type="button"
                onClick={onResetView}
                className="flex min-h-12 shrink-0 cursor-pointer items-center gap-2 px-1 text-[9px] font-semibold uppercase tracking-[0.08em] text-concrete transition-colors hover:text-rust"
              >
                <span className="h-1.5 w-1.5 shrink-0 bg-rust/50" />
                {t.reset}
              </button>
              <button
                type="button"
                onClick={onClose}
                className="min-h-12 flex-1 cursor-pointer whitespace-nowrap bg-charcoal px-4 text-[10px] font-bold uppercase tracking-[0.15em] text-offwhite transition-colors hover:bg-rust"
              >
                {ui.viewResults} ({resultsCount})
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
