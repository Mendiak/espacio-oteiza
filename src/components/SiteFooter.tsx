import Link from "next/link";
import { getUI, type Locale } from "@/lib/i18n";

export default function SiteFooter({ lang }: { lang: Locale }) {
  const ui = getUI(lang);

  return (
    <footer className="mt-24 border-t border-charcoal/10 py-8 pb-[calc(2rem+env(safe-area-inset-bottom))] text-[10px] uppercase tracking-[0.15em] text-concrete">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <p>{ui.footerTagline}</p>
        <div className="flex flex-wrap items-center gap-5">
          <Link href={`/${lang}/obras`} className="transition-colors hover:text-rust">
            {ui.navWorks}
          </Link>
          <Link href={`/${lang}/aprender`} className="transition-colors hover:text-rust">
            {ui.navLearn}
          </Link>
          <Link
            href={`/${lang}/rutas/oteiza-en-pamplona`}
            className="transition-colors hover:text-rust"
          >
            {ui.navRoutes}
          </Link>
          <Link href={`/${lang}/sobre`} className="transition-colors hover:text-rust">
            {ui.navAbout}
          </Link>
          <a
            href="https://mendiak.github.io/portfolio/"
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-rust"
          >
            {ui.footerCredit}
          </a>
        </div>
      </div>
    </footer>
  );
}
