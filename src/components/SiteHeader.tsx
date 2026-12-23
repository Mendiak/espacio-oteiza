"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";
import { LOCALES, getUI, type Locale } from "@/lib/i18n";

interface SiteHeaderProps {
  lang: Locale;
  alternatePaths: Record<Locale, string>;
  active?: "obras" | "sobre";
}

export default function SiteHeader({ lang, alternatePaths, active }: SiteHeaderProps) {
  const [mounted, setMounted] = useState(false);
  const { theme, setTheme } = useTheme();
  const ui = getUI(lang);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
  }, []);

  const navItems = [
    { key: "map", href: `/${lang}`, label: ui.navMap },
    { key: "obras", href: `/${lang}/obras`, label: ui.navWorks },
    { key: "sobre", href: `/${lang}/sobre`, label: ui.navAbout },
  ] as const;

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-charcoal/10 bg-offwhite/85 backdrop-blur-md transition-colors duration-500">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 md:px-8">
        <Link
          href={`/${lang}`}
          className="font-display text-xl uppercase leading-none tracking-tighter text-charcoal md:text-2xl"
        >
          espacio oteiza
        </Link>

        <nav aria-label="Principal" className="hidden items-center gap-6 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.key}
              href={item.href}
              aria-current={active === item.key ? "page" : undefined}
              className={`text-[10px] font-semibold uppercase tracking-[0.2em] transition-colors hover:text-rust ${
                active === item.key ? "text-rust" : "text-charcoal"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <div
            className="flex gap-2 border border-charcoal/10 bg-offwhite/50 px-3 py-2 text-[10px] font-bold tracking-wider text-concrete"
            aria-label={ui.languageLabel}
          >
            {LOCALES.map((locale, index) => (
              <span key={locale} className="flex items-center gap-2">
                {index > 0 && (
                  <span className="opacity-30" aria-hidden="true">
                    /
                  </span>
                )}
                <Link
                  href={alternatePaths[locale]}
                  hrefLang={locale}
                  aria-current={locale === lang ? "true" : undefined}
                  className={`uppercase transition-colors hover:text-rust ${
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
            aria-label={theme === "dark" ? ui.themeToLight : ui.themeToDark}
            className="flex h-9 w-9 items-center justify-center border border-charcoal/10 bg-offwhite/50 text-charcoal shadow-sm transition-all duration-500 hover:text-rust"
          >
            {mounted && (theme === "dark" ? <Sun size={14} /> : <Moon size={14} />)}
          </button>
        </div>
      </div>
    </header>
  );
}
