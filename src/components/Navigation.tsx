"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { useTheme } from "next-themes";
import { Sun, Moon } from "lucide-react";
import { LOCALES, SITE_NAME, getUI, type Locale } from "@/lib/i18n";

interface NavigationProps {
  lang: Locale;
  /** Reset the map/view when the brand title is pressed on the home page. */
  onHomeClick?: () => void;
}

const TRANSLATIONS = {
  es: { themeToggle: "Cambiar a modo oscuro", themeToggleLight: "Cambiar a modo claro" },
  en: { themeToggle: "Switch to dark mode", themeToggleLight: "Switch to light mode" },
  eu: { themeToggle: "Modu ilunera aldatu", themeToggleLight: "Modu argira aldatu" },
};

export default function Navigation({ lang, onHomeClick }: NavigationProps) {
  const [mounted, setMounted] = useState(false);
  const { theme, setTheme } = useTheme();
  const ui = getUI(lang);

  const t = TRANSLATIONS[lang];

  // Avoid hydration mismatch
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
  }, []);

  return (
    <>
      <nav className="pointer-events-none absolute top-0 right-0 left-0 z-40 flex items-center justify-between gap-3 p-4 pt-[max(1rem,env(safe-area-inset-top))] md:p-6">
        <div className="pointer-events-auto min-w-0">
          <Link href={`/${lang}`} onClick={onHomeClick} aria-label={`${SITE_NAME} — ${ui.navMap}`}>
            <h1 className="bg-offwhite/50 px-2 py-1 font-display text-lg uppercase tracking-tighter text-charcoal backdrop-blur-md transition-colors duration-500 md:text-2xl">
              espacio oteiza
            </h1>
          </Link>
        </div>

        <div className="pointer-events-auto flex shrink-0 items-center gap-2 md:gap-3">
          <div className="hidden items-center gap-5 border border-charcoal/10 bg-offwhite/50 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-charcoal shadow-sm backdrop-blur-md transition-colors duration-500 lg:flex">
            <Link href={`/${lang}/obras`} className="hover:text-rust transition-colors">
              {ui.navWorks}
            </Link>
            <Link href={`/${lang}/aprender`} className="hover:text-rust transition-colors">
              {ui.navLearn}
            </Link>
            <Link
              href={`/${lang}/rutas/oteiza-en-pamplona`}
              className="hover:text-rust transition-colors"
            >
              {ui.navRoutes}
            </Link>
            <Link href={`/${lang}/sobre`} className="hover:text-rust transition-colors">
              {ui.navAbout}
            </Link>
          </div>

          <div className="flex gap-1.5 border border-charcoal/10 bg-offwhite/50 px-2 py-1 text-[10px] font-bold tracking-wider text-concrete shadow-sm backdrop-blur-md transition-colors duration-500 md:gap-2 md:px-3 md:py-2">
            {LOCALES.map((locale, index) => (
              <span key={locale} className="flex items-center gap-1.5 md:gap-2">
                {index > 0 && (
                  <span className="opacity-30" aria-hidden="true">
                    /
                  </span>
                )}
                <Link
                  href={`/${locale}`}
                  hrefLang={locale}
                  aria-current={locale === lang ? "true" : undefined}
                  className={`inline-flex min-h-8 items-center px-0.5 uppercase transition-colors hover:text-rust md:min-h-0 ${
                    locale === lang ? "font-black text-rust" : ""
                  }`}
                >
                  {locale}
                </Link>
              </span>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            aria-label={mounted && theme === "dark" ? t.themeToggleLight : t.themeToggle}
            className="flex h-10 w-10 shrink-0 items-center justify-center border border-charcoal/10 bg-offwhite/50 text-charcoal shadow-sm backdrop-blur-md transition-all duration-500 hover:text-rust md:h-9 md:w-9"
          >
            {mounted && (theme === "dark" ? <Sun size={14} /> : <Moon size={14} />)}
          </button>
        </div>
      </nav>
    </>
  );
}
