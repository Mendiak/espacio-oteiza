"use client";

import { useMemo, useEffect, useState } from "react";
import MapGL, { Marker, MapRef } from "react-map-gl/maplibre";
import maplibregl from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";
import { useTheme } from "next-themes";
import type { Artwork } from "@/lib/types";
import { filterArtworks } from "@/lib/filterArtworks";

function isWebGLSupported(): boolean {
  if (typeof document === "undefined") return false;
  try {
    const canvas = document.createElement("canvas");
    return !!(
      canvas.getContext("webgl") ||
      canvas.getContext("webgl2") ||
      canvas.getContext("experimental-webgl")
    );
  } catch {
    return false;
  }
}

interface MapProps {
  artworks: Artwork[];
  activeRegion: string | null;
  activeCategory: string | null;
  activeMaterial: string | null;
  onSelectArtwork: (artwork: Artwork) => void;
  mapRef: React.RefObject<MapRef | null> | null;
  lang: "es" | "en" | "eu";
}

const LIGHT_STYLE = "https://basemaps.cartocdn.com/gl/positron-nolabels-gl-style/style.json";
const DARK_STYLE = "https://basemaps.cartocdn.com/gl/dark-matter-nolabels-gl-style/style.json";

const WEBGL_MESSAGES: Record<"es" | "en" | "eu", string> = {
  es: "Mapa no disponible: WebGL no es compatible con este navegador",
  en: "Map unavailable — WebGL not supported in this browser",
  eu: "Mapa ez dago erabilgarri: WebGL ez da bateragarria nabigatzaile honekin",
};

export default function Map({ artworks, activeRegion, activeCategory, activeMaterial, onSelectArtwork, mapRef, lang }: MapProps) {
  const { theme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [webglSupported, setWebglSupported] = useState(true);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
    setWebglSupported(isWebGLSupported());
  }, []);

  const filteredArtworks = useMemo(
    () => filterArtworks(artworks, { activeRegion, activeCategory, activeMaterial }),
    [artworks, activeRegion, activeCategory, activeMaterial]
  );

  const getTitle = (artwork: Artwork) => {
    switch (lang) {
      case "en":
        return artwork.title_en;
      case "eu":
        return artwork.title_eu;
      case "es":
      default:
        return artwork.title_es;
    }
  };

  const getMarkerStyle = (category: string) => {
    switch (category) {
      case "intervention":
        return "bg-rust rotate-45 scale-110 border-offwhite";
      case "unbuilt":
        return "bg-charcoal/30 border-charcoal/20 opacity-60 scale-90 dashed";
      case "built":
      default:
        return "bg-charcoal border-offwhite";
    }
  };

  if (mounted && !webglSupported) {
    return (
      <div className="absolute inset-0 z-0 flex items-center justify-center bg-offwhite text-charcoal/60 text-sm uppercase tracking-widest">
        <span>{WEBGL_MESSAGES[lang]}</span>
      </div>
    );
  }

  return (
    <div className="absolute inset-0 z-0 transition-opacity duration-1000">
      <MapGL
        ref={mapRef}
        initialViewState={{
          longitude: -3.0,
          latitude: 42.0,
          zoom: 4,
          pitch: 10,
        }}
        mapStyle={mounted && theme === "dark" ? DARK_STYLE : LIGHT_STYLE}
        mapLib={maplibregl}
        attributionControl={false}
        canvasContextAttributes={{ contextType: "webgl" }}
      >
        {filteredArtworks.map(artwork => (
          <Marker
            key={artwork.id}
            longitude={artwork.longitude}
            latitude={artwork.latitude}
            anchor="center"
          >
            <button
              type="button"
              aria-label={`${getTitle(artwork)}, ${artwork.year}`}
              onClick={(e) => {
                e.stopPropagation();
                mapRef?.current?.flyTo({
                  center: [artwork.longitude, artwork.latitude],
                  zoom: 13,
                  pitch: 45,
                  duration: 2500,
                  essential: true,
                });
                onSelectArtwork(artwork);
              }}
              className="group relative block cursor-pointer border-0 bg-transparent p-0"
            >
              <span className={`block w-4 h-4 border-2 transition-all duration-700 ease-in-out shadow-lg group-hover:scale-150 group-hover:bg-rust group-focus-visible:scale-150 group-focus-visible:bg-rust ${getMarkerStyle(artwork.category)}`} />
              
              <span className="absolute top-6 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-500 pointer-events-none whitespace-nowrap bg-offwhite/80 backdrop-blur-sm px-2 py-1 text-[10px] uppercase tracking-widest text-charcoal border border-charcoal/10">
                {getTitle(artwork)}
              </span>
            </button>
          </Marker>
        ))}
      </MapGL>
      <div className="pointer-events-auto absolute bottom-1 left-[442px] z-10 bg-offwhite/60 px-1 text-[9px] leading-tight text-charcoal/70 backdrop-blur-sm transition-colors duration-500">
        ©{" "}
        <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer" className="underline hover:text-rust">
          OpenStreetMap
        </a>{" "}
        contributors · ©{" "}
        <a href="https://carto.com/attributions" target="_blank" rel="noopener noreferrer" className="underline hover:text-rust">
          CARTO
        </a>
      </div>
    </div>
  );
}
