"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { MotionConfig } from "framer-motion";
import Navigation from "@/components/Navigation";
import Landing from "@/components/Landing";
import Map from "@/components/Map";
import Sidebar from "@/components/Sidebar";
import Filters from "@/components/Filters";
import MobileArchiveSheet from "@/components/MobileArchiveSheet";
import MobileFiltersSheet from "@/components/MobileFiltersSheet";
import CustomCursor from "@/components/CustomCursor";
import artworksData from "@/data/artworks.json";
import { getArtworkBySlug } from "@/lib/artworks";
import { filterArtworks } from "@/lib/filterArtworks";
import type { Locale } from "@/lib/i18n";
import type { Artwork } from "@/lib/types";
import type { MapRef } from "react-map-gl/maplibre";

const isMobileViewport = () =>
  typeof window !== "undefined" && window.matchMedia("(max-width: 767px)").matches;

export default function HomeClient({ initialLang }: { initialLang: Locale }) {
  const lang = initialLang;
  const [activeRegion, setActiveRegion] = useState<string | null>(null);
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [activeMaterial, setActiveMaterial] = useState<string | null>(null);
  const [selectedArtwork, setSelectedArtwork] = useState<Artwork | null>(null);
  const [showLanding, setShowLanding] = useState(true);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [resetSignal, setResetSignal] = useState(0);

  const mapRef = useRef<MapRef | null>(null);

  /**
   * Move the map to an artwork. On mobile the archive sheet covers the lower ~56%
   * of the viewport, so we add bottom padding to centre the marker in the visible
   * strip above the sheet instead of behind it.
   */
  const focusOnArtwork = useCallback((artwork: Artwork, duration?: number) => {
    const map = mapRef.current;
    if (!map) return;

    if (isMobileViewport()) {
      const viewportHeight = window.innerHeight;
      const sheetHeight = Math.round(viewportHeight * 0.56);
      const bottomPadding = Math.max(
        0,
        Math.min(viewportHeight - 160, sheetHeight - 64)
      );
      map.flyTo({
        center: [artwork.longitude, artwork.latitude],
        zoom: 11.5,
        pitch: 30,
        duration: duration ?? 1400,
        padding: { top: 0, bottom: bottomPadding, left: 0, right: 0 },
        essential: true,
      });
      return;
    }

    map.flyTo({
      center: [artwork.longitude, artwork.latitude],
      zoom: 13,
      pitch: 45,
      duration: duration ?? 2500,
      essential: true,
    });
  }, []);

  // Skip the intro on deep links from artwork pages and on repeat visits in the same session.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const hasDeepLink = params.has("obra");
    let seen = false;
    try {
      seen = sessionStorage.getItem("oteiza-intro-seen") === "1";
    } catch {
      seen = false;
    }
    if (hasDeepLink || seen) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setShowLanding(false);
    } else {
      try {
        sessionStorage.setItem("oteiza-intro-seen", "1");
      } catch {
        // ignore storage errors (private mode, etc.)
      }
    }
  }, []);

  // Honor ?obra=<slug> deep links coming from the artwork pages.
  useEffect(() => {
    const slug = new URLSearchParams(window.location.search).get("obra");
    if (!slug) return;
    const artwork = getArtworkBySlug(slug);
    if (!artwork) return;
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setSelectedArtwork(artwork);
    const mobile = isMobileViewport();
    const timer = setTimeout(() => {
      focusOnArtwork(artwork, mobile ? 1300 : 2000);
    }, 350);
    return () => clearTimeout(timer);
  }, [focusOnArtwork]);

  const artworks = artworksData as Artwork[];

  const handleSelectArtwork = useCallback(
    (artwork: Artwork) => {
      setSelectedArtwork(artwork);
      const mobile = isMobileViewport();
      focusOnArtwork(artwork, mobile ? 1400 : 2500);
    },
    [focusOnArtwork]
  );

  const handleResetView = () => {
    // Reset filters
    setActiveRegion(null);
    setActiveCategory(null);
    setActiveMaterial(null);
    // Close artwork panel and any open mobile sheets
    setSelectedArtwork(null);
    setFiltersOpen(false);
    setResetSignal((value) => value + 1);

    // Animate map back to initial view
    if (mapRef.current) {
      const mobile = isMobileViewport();
      mapRef.current.flyTo({
        center: [-3.0, 42.0],
        zoom: 4,
        pitch: mobile ? 0 : 10,
        duration: mobile ? 1400 : 2500,
        essential: true,
      });
    }
  };

  const handleHomeClick = () => {
    handleResetView();
    window.scrollTo({ top: 0, behavior: "auto" });
  };

  const openFilters = useCallback(() => setFiltersOpen(true), []);
  const closeFilters = useCallback(() => setFiltersOpen(false), []);

  const activeFilterCount =
    (activeRegion ? 1 : 0) + (activeCategory ? 1 : 0) + (activeMaterial ? 1 : 0);

  const filteredCount = filterArtworks(artworks, {
    activeRegion,
    activeCategory,
    activeMaterial,
  }).length;

  return (
    <MotionConfig reducedMotion="user">
      <main className="relative h-dvh w-full overflow-hidden bg-offwhite transition-colors duration-500 md:h-screen">
        <CustomCursor />
        {showLanding && <Landing lang={lang} />}

        {/* Layout Grid / Margins for "Spatial Air" */}
        <div className="pointer-events-none absolute inset-4 z-20 border border-charcoal/5 md:inset-8" />

        <Navigation lang={lang} onHomeClick={handleHomeClick} />

        <Map
          mapRef={mapRef}
          artworks={artworks}
          activeRegion={activeRegion}
          activeCategory={activeCategory}
          activeMaterial={activeMaterial}
          onSelectArtwork={handleSelectArtwork}
          lang={lang}
        />

        {/* Desktop layout: archive sidebar + floating filters */}
        <div className="hidden md:block">
          <Sidebar
            artworks={artworks}
            lang={lang}
            selectedArtwork={selectedArtwork}
            onClearSelection={() => setSelectedArtwork(null)}
            onSelectArtwork={handleSelectArtwork}
            activeRegion={activeRegion}
            activeCategory={activeCategory}
            activeMaterial={activeMaterial}
            onHomeClick={handleHomeClick}
          />
        </div>

        <div className="absolute bottom-8 right-8 z-30 hidden md:block">
          <Filters
            activeRegion={activeRegion}
            setActiveRegion={setActiveRegion}
            activeCategory={activeCategory}
            setActiveCategory={setActiveCategory}
            activeMaterial={activeMaterial}
            setActiveMaterial={setActiveMaterial}
            onResetView={handleResetView}
            lang={lang}
          />
        </div>

        {/* Mobile layout: draggable archive sheet + filters sheet */}
        <MobileArchiveSheet
          artworks={artworks}
          lang={lang}
          selectedArtwork={selectedArtwork}
          onClearSelection={() => setSelectedArtwork(null)}
          onSelectArtwork={handleSelectArtwork}
          activeRegion={activeRegion}
          activeCategory={activeCategory}
          activeMaterial={activeMaterial}
          onOpenFilters={openFilters}
          activeFilterCount={activeFilterCount}
          resetSignal={resetSignal}
        />

        <MobileFiltersSheet
          open={filtersOpen}
          onClose={closeFilters}
          lang={lang}
          activeRegion={activeRegion}
          setActiveRegion={setActiveRegion}
          activeCategory={activeCategory}
          setActiveCategory={setActiveCategory}
          activeMaterial={activeMaterial}
          setActiveMaterial={setActiveMaterial}
          onResetView={handleResetView}
          resultsCount={filteredCount}
        />
      </main>
    </MotionConfig>
  );
}
