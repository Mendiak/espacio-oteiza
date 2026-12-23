"use client";

import { useState, useRef, useEffect } from "react";
import { MotionConfig } from "framer-motion";
import Navigation from "@/components/Navigation";
import Landing from "@/components/Landing";
import Map from "@/components/Map";
import Sidebar from "@/components/Sidebar";
import Filters from "@/components/Filters";
import CustomCursor from "@/components/CustomCursor";
import artworksData from "@/data/artworks.json";
import { getArtworkBySlug } from "@/lib/artworks";
import type { Locale } from "@/lib/i18n";
import type { Artwork } from "@/lib/types";
import type { MapRef } from "react-map-gl/maplibre";

export default function HomeClient({ initialLang }: { initialLang: Locale }) {
  const lang = initialLang;
  const [activeRegion, setActiveRegion] = useState<string | null>(null);
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [activeMaterial, setActiveMaterial] = useState<string | null>(null);
  const [selectedArtwork, setSelectedArtwork] = useState<Artwork | null>(null);
  const [showLanding, setShowLanding] = useState(true);

  const mapRef = useRef<MapRef | null>(null);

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
    const timer = setTimeout(() => {
      mapRef.current?.flyTo({
        center: [artwork.longitude, artwork.latitude],
        zoom: 13,
        pitch: 45,
        duration: 2000,
        essential: true,
      });
    }, 350);
    return () => clearTimeout(timer);
  }, []);

  const artworks = artworksData as Artwork[];

  const handleSelectArtwork = (artwork: Artwork) => {
    setSelectedArtwork(artwork);
    if (mapRef.current) {
      mapRef.current.flyTo({
        center: [artwork.longitude, artwork.latitude],
        zoom: 13,
        pitch: 45,
        duration: 2500,
        essential: true,
      });
    }
  };

  const handleResetView = () => {
    // Reset filters
    setActiveRegion(null);
    setActiveCategory(null);
    setActiveMaterial(null);
    // Close artwork panel
    setSelectedArtwork(null);

    // Animate map back to initial view
    if (mapRef.current) {
      mapRef.current.flyTo({
        center: [-3.0, 42.0],
        zoom: 4,
        pitch: 10,
        duration: 2500,
        essential: true,
      });
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <main className="relative w-full h-screen overflow-hidden bg-offwhite transition-colors duration-500">
        <CustomCursor />
        {showLanding && <Landing lang={lang} />}

        {/* Layout Grid / Margins for "Spatial Air" */}
        <div className="absolute inset-4 md:inset-8 pointer-events-none z-20 border border-charcoal/5" />

        <Navigation lang={lang} />

        <Map
          mapRef={mapRef}
          artworks={artworks}
          activeRegion={activeRegion}
          activeCategory={activeCategory}
          activeMaterial={activeMaterial}
          onSelectArtwork={setSelectedArtwork}
          lang={lang}
        />

        <div className="absolute bottom-8 right-8 z-30">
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

        <Sidebar
          artworks={artworks}
          lang={lang}
          selectedArtwork={selectedArtwork}
          onClearSelection={() => setSelectedArtwork(null)}
          onSelectArtwork={handleSelectArtwork}
          activeRegion={activeRegion}
          activeCategory={activeCategory}
          activeMaterial={activeMaterial}
        />
      </main>
    </MotionConfig>
  );
}
