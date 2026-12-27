"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { DEFAULT_LOCALE, getUI, isLocale, type Locale } from "@/lib/i18n";
import { toDisplayText } from "@/lib/text";

export default function NotFound() {
  const pathname = usePathname();
  const segment = pathname?.split("/")[1] ?? "";
  const lang: Locale = isLocale(segment) ? segment : DEFAULT_LOCALE;
  const ui = getUI(lang);

  return (
    <main className="oteiza-grain flex min-h-dvh flex-col items-center justify-center overflow-x-hidden bg-offwhite px-6 pt-[env(safe-area-inset-top)] pb-[env(safe-area-inset-bottom)] text-center text-charcoal">
      <p className="mb-4 text-[10px] font-bold uppercase tracking-[0.35em] text-rust">404</p>
      <h1 className="font-display text-4xl uppercase tracking-tight md:text-6xl">
        {toDisplayText(ui.notFoundTitle)}
      </h1>
      <p className="mt-4 max-w-md text-sm font-light leading-relaxed text-charcoal/75">
        {ui.notFoundText}
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          href={`/${lang}`}
          className="bg-charcoal px-4 py-3 text-[10px] font-bold uppercase tracking-[0.2em] text-offwhite transition-colors hover:bg-rust"
        >
          {ui.notFoundCta}
        </Link>
        <Link
          href={`/${lang}/obras`}
          className="border border-charcoal/20 px-4 py-3 text-[10px] font-bold uppercase tracking-[0.2em] text-charcoal transition-colors hover:border-rust hover:text-rust"
        >
          {ui.notFoundWorksCta}
        </Link>
      </div>
    </main>
  );
}
