import type { Metadata } from "next";
import HomeClient from "@/components/HomeClient";
import { LOCALES, getUI, toLocale } from "@/lib/i18n";
import { buildAlternates, homePaths, openGraphFor, twitterFor } from "@/lib/seo";

export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang: rawLang } = await params;
  const lang = toLocale(rawLang);
  const ui = getUI(lang);
  const paths = homePaths();

  return {
    title: { absolute: ui.metaHomeTitle },
    description: ui.metaHomeDescription,
    alternates: buildAlternates(lang, paths),
    openGraph: openGraphFor({
      lang,
      title: ui.metaHomeTitle,
      description: ui.metaHomeDescription,
      url: paths[lang],
    }),
    twitter: twitterFor({
      title: ui.metaHomeTitle,
      description: ui.metaHomeDescription,
    }),
  };
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang: rawLang } = await params;
  const lang = toLocale(rawLang);

  return <HomeClient initialLang={lang} />;
}
