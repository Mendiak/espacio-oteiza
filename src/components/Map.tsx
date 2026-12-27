"use client";

import { useMemo, useEffect, useState } from "react";
import MapGL, { Marker, MapRef } from "react-map-gl/maplibre";
import maplibregl from "maplibre-gl";
import type { StyleSpecification } from "maplibre-gl";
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

const LIGHT_STYLE = "https://basemaps.cartocdn.com/gl/positron-gl-style/style.json";
const DARK_STYLE = "https://basemaps.cartocdn.com/gl/dark-matter-gl-style/style.json";

type Lang = "es" | "en" | "eu";

// CARTO's basemap styles prefer `name:en` for most place labels, so by default
// the map shows "Spain" even on the Spanish site. Swap that field for the
// active locale. The tiles have no `name:eu`, so Basque falls back to the local
// `name` (which carries Basque toponyms such as "Donostia / San Sebastián").
const LABEL_NAME_FIELD: Record<Lang, string> = {
  es: "name:es",
  en: "name:en",
  eu: "name",
};

const rawStyleCache = new Map<string, StyleSpecification>();

function rewriteNameField(expression: unknown, field: string): unknown {
  if (!Array.isArray(expression)) return expression;
  if (expression[0] === "get" && expression[1] === "name:en") {
    return ["get", field];
  }
  return expression.map((part) => rewriteNameField(part, field));
}

function localizeStyle(style: StyleSpecification, lang: Lang): StyleSpecification {
  const field = LABEL_NAME_FIELD[lang];
  if (field === "name:en") return style;

  const layers = style.layers.map((layer) => {
    if (layer.type !== "symbol") return layer;
    const layout = layer.layout as Record<string, unknown> | undefined;
    const textField = layout?.["text-field"];
    if (!textField) return layer;
    return {
      ...layer,
      layout: {
        ...layer.layout,
        "text-field": rewriteNameField(textField, field),
      },
    };
  });

  return { ...style, layers } as StyleSpecification;
}

async function loadStyle(url: string, lang: Lang, signal?: AbortSignal): Promise<StyleSpecification> {
  let raw = rawStyleCache.get(url);
  if (!raw) {
    const response = await fetch(url, { signal });
    if (!response.ok) throw new Error(`Failed to load map style: ${response.status}`);
    raw = (await response.json()) as StyleSpecification;
    rawStyleCache.set(url, raw);
  }
  return localizeStyle(raw, lang);
}

const WEBGL_MESSAGES: Record<"es" | "en" | "eu", string> = {
  es: "Mapa no disponible: WebGL no es compatible con este navegador",
  en: "Map unavailable — WebGL not supported in this browser",
  eu: "Mapa ez dago erabilgarri: WebGL ez da bateragarria nabigatzaile honekin",
};

export default function Map({ artworks, activeRegion, activeCategory, activeMaterial, onSelectArtwork, mapRef, lang }: MapProps) {
  const { theme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [webglSupported, setWebglSupported] = useState(true);
  const [localizedStyle, setLocalizedStyle] = useState<StyleSpecification | null>(null);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
    setWebglSupported(isWebGLSupported());
  }, []);

  const styleUrl = mounted && theme === "dark" ? DARK_STYLE : LIGHT_STYLE;

  useEffect(() => {
    if (!mounted) return;
    const controller = new AbortController();
    let cancelled = false;

    loadStyle(styleUrl, lang, controller.signal)
      .then((style) => {
        if (!cancelled) setLocalizedStyle(style);
      })
      .catch(() => {
        // Keep the previous style (or the plain basemap URL) if the fetch fails.
      });

    return () => {
      cancelled = true;
      controller.abort();
    };
  }, [mounted, styleUrl, lang]);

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
        mapStyle={localizedStyle ?? styleUrl}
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
                onSelectArtwork(artwork);
              }}
              className="group relative flex h-11 w-11 cursor-pointer items-center justify-center border-0 bg-transparent p-0"
            >
              <span className={`block h-4 w-4 border-2 shadow-lg transition-all duration-700 ease-in-out group-hover:scale-150 group-hover:bg-rust group-focus-visible:scale-150 group-focus-visible:bg-rust ${getMarkerStyle(artwork.category)}`} />

              <span className="pointer-events-none absolute top-full left-1/2 hidden -translate-x-1/2 whitespace-nowrap border border-charcoal/10 bg-offwhite/80 px-2 py-1 text-[10px] uppercase tracking-widest text-charcoal backdrop-blur-sm transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100 md:block md:opacity-0">
                {getTitle(artwork)}
              </span>
            </button>
          </Marker>
        ))}
      </MapGL>
      <div className="pointer-events-auto absolute bottom-[calc(5.5rem+env(safe-area-inset-bottom))] left-3 z-10 bg-offwhite/60 px-1 text-[9px] leading-tight text-charcoal/70 backdrop-blur-sm transition-colors duration-500 md:bottom-1 md:left-[442px]">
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
