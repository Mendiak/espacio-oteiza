"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { useTheme } from "next-themes";
import { Sun, Moon } from "lucide-react";
import { LOCALES, getUI, type Locale } from "@/lib/i18n";

interface NavigationProps {
  lang: Locale;
}

const TRANSLATIONS = {
  es: { themeToggle: "Cambiar a modo oscuro", themeToggleLight: "Cambiar a modo claro" },
  en: { themeToggle: "Switch to dark mode", themeToggleLight: "Switch to light mode" },
  eu: { themeToggle: "Modu ilunera aldatu", themeToggleLight: "Modu argira aldatu" },
};

export default function Navigation({ lang }: NavigationProps) {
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
      <nav className="absolute top-0 left-0 right-0 z-40 p-6 flex justify-between items-center pointer-events-none">
        <div className="pointer-events-auto">
          <Link href={`/${lang}`}>
            <h1 className="text-2xl uppercase tracking-tighter text-charcoal drop-shadow-md bg-offwhite/50 px-2 py-1 backdrop-blur-md transition-colors duration-500">
              espacio oteiza
            </h1>
          </Link>
        </div>

        <div className="pointer-events-auto flex items-center gap-3">
          <div className="hidden md:flex items-center gap-6 text-xs font-semibold uppercase tracking-[0.2em] text-charcoal bg-offwhite/50 px-4 py-2 backdrop-blur-md border border-charcoal/10 shadow-sm transition-colors duration-500">
            <Link href={`/${lang}/obras`} className="hover:text-rust transition-colors">
              {ui.navWorks}
            </Link>
            <Link href={`/${lang}/sobre`} className="hover:text-rust transition-colors">
              {ui.navAbout}
            </Link>
          </div>

          <div className="flex gap-2 text-[10px] font-bold tracking-wider text-concrete bg-offwhite/50 px-3 py-2 backdrop-blur-md border border-charcoal/10 shadow-sm transition-colors duration-500">
            {LOCALES.map((locale, index) => (
              <span key={locale} className="flex items-center gap-2">
                {index > 0 && (
                  <span className="opacity-30" aria-hidden="true">
                    /
                  </span>
                )}
                <Link
                  href={`/${locale}`}
                  hrefLang={locale}
                  aria-current={locale === lang ? "true" : undefined}
                  className={`uppercase hover:text-rust transition-colors ${
                    locale === lang ? "text-rust font-black" : ""
                  }`}
                >
                  {locale}
                </Link>
              </span>
            ))}
          </div>

          <button
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            aria-label={theme === "dark" ? t.themeToggleLight : t.themeToggle}
            className="flex items-center justify-center w-9 h-9 bg-offwhite/50 backdrop-blur-md border border-charcoal/10 text-charcoal hover:text-rust transition-all duration-500 shadow-sm"
          >
            {mounted && (theme === "dark" ? <Sun size={14} /> : <Moon size={14} />)}
          </button>
        </div>
      </nav>
    </>
  );
}
