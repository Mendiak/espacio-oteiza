"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { Menu as MenuIcon, Moon, Sun, X } from "lucide-react";
import { LOCALES, getUI, type Locale } from "@/lib/i18n";

interface SiteHeaderProps {
  lang: Locale;
  alternatePaths: Partial<Record<Locale, string>>;
  active?: "obras" | "sobre" | "aprender" | "rutas";
}

export default function SiteHeader({ lang, alternatePaths, active }: SiteHeaderProps) {
  const [mounted, setMounted] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { theme, setTheme } = useTheme();
  const ui = getUI(lang);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  const availableLocales = LOCALES.filter((locale) => Boolean(alternatePaths[locale]));

  const navItems: {
    key: "map" | "obras" | "aprender" | "rutas" | "sobre";
    href: string;
    label: string;
  }[] = [
    { key: "map", href: `/${lang}`, label: ui.navMap },
    { key: "obras", href: `/${lang}/obras`, label: ui.navWorks },
    { key: "aprender", href: `/${lang}/aprender`, label: ui.navLearn },
    { key: "rutas", href: `/${lang}/rutas/oteiza-en-pamplona`, label: ui.navRoutes },
    { key: "sobre", href: `/${lang}/sobre`, label: ui.navAbout },
  ];

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-charcoal/10 bg-offwhite/85 pt-[env(safe-area-inset-top)] backdrop-blur-md transition-colors duration-500">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 md:px-8">
        <Link
          href={`/${lang}`}
          onClick={() => setMenuOpen(false)}
          className="shrink-0 font-display text-xl uppercase leading-none tracking-tighter text-charcoal md:text-2xl"
        >
          espacio oteiza
        </Link>

        <nav aria-label="Principal" className="hidden items-center gap-4 lg:flex xl:gap-6">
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

        <div className="flex items-center gap-2 md:gap-3">
          <div
            className="hidden gap-2 border border-charcoal/10 bg-offwhite/50 px-3 py-2 text-[10px] font-bold tracking-wider text-concrete lg:flex"
            aria-label={ui.languageLabel}
          >
            {availableLocales.map((locale, index) => (
              <span key={locale} className="flex items-center gap-2">
                {index > 0 && (
                  <span className="opacity-30" aria-hidden="true">
                    /
                  </span>
                )}
                <Link
                  href={alternatePaths[locale] ?? `/${locale}`}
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
            aria-label={mounted && theme === "dark" ? ui.themeToLight : ui.themeToDark}
            className="flex h-10 w-10 items-center justify-center border border-charcoal/10 bg-offwhite/50 text-charcoal shadow-sm transition-all duration-500 hover:text-rust md:h-9 md:w-9"
          >
            {mounted && (theme === "dark" ? <Sun size={14} /> : <Moon size={14} />)}
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? ui.close : ui.menuLabel}
            aria-expanded={menuOpen}
            aria-controls="mobile-site-menu"
            className="flex h-10 w-10 items-center justify-center border border-charcoal/10 bg-offwhite/50 text-charcoal shadow-sm transition-colors hover:text-rust lg:hidden"
          >
            {menuOpen ? <X size={18} /> : <MenuIcon size={18} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div
          id="mobile-site-menu"
          className="border-t border-charcoal/10 bg-offwhite/95 backdrop-blur-md lg:hidden"
        >
          <nav aria-label={ui.menuLabel} className="flex flex-col px-4 pt-1">
            {navItems.map((item) => (
              <Link
                key={item.key}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                aria-current={active === item.key ? "page" : undefined}
                className={`flex min-h-12 items-center justify-between border-b border-charcoal/5 text-[11px] font-semibold uppercase tracking-[0.2em] transition-colors last:border-b-0 ${
                  active === item.key ? "text-rust" : "text-charcoal"
                }`}
              >
                {item.label}
                {active === item.key && (
                  <span className="h-1 w-1 rounded-full bg-rust" aria-hidden="true" />
                )}
              </Link>
            ))}
          </nav>

          <div className="flex items-center justify-between gap-3 border-t border-charcoal/10 px-4 py-3">
            <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-concrete">
              {ui.languageLabel}
            </span>
            <div className="flex gap-2">
              {availableLocales.map((locale) => (
                <Link
                  key={locale}
                  href={alternatePaths[locale] ?? `/${locale}`}
                  hrefLang={locale}
                  onClick={() => setMenuOpen(false)}
                  aria-current={locale === lang ? "true" : undefined}
                  className={`flex min-h-10 min-w-11 items-center justify-center border px-3 text-[11px] font-bold uppercase tracking-wider transition-colors ${
                    locale === lang
                      ? "border-rust/50 bg-rust/[0.06] text-rust"
                      : "border-charcoal/10 text-charcoal"
                  }`}
                >
                  {locale}
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
