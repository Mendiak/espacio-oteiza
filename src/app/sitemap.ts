import type { MetadataRoute } from "next";
import { artworks, getArtworkSlug } from "@/lib/artworks";
import { LOCALES, type Locale } from "@/lib/i18n";
import {
  aboutPaths,
  absoluteUrl,
  artworkPaths,
  homePaths,
  worksIndexPaths,
  type LocalePaths,
} from "@/lib/seo";

const LAST_MODIFIED = new Date("2026-12-23");

function alternatesFor(paths: LocalePaths) {
  return {
    languages: Object.fromEntries(
      LOCALES.map((locale) => [locale, absoluteUrl(paths[locale])])
    ) as Record<string, string>,
  };
}

function entriesFor(
  paths: LocalePaths,
  options: {
    changeFrequency: "monthly" | "weekly" | "yearly";
    priority: number;
    images?: string[];
  }
): MetadataRoute.Sitemap {
  const alternates = alternatesFor(paths);
  return LOCALES.map((lang: Locale) => ({
    url: absoluteUrl(paths[lang]),
    lastModified: LAST_MODIFIED,
    changeFrequency: options.changeFrequency,
    priority: options.priority,
    alternates,
    ...(options.images ? { images: options.images } : {}),
  }));
}

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [];

  entries.push(
    ...entriesFor(homePaths(), { changeFrequency: "weekly", priority: 1 })
  );
  entries.push(
    ...entriesFor(worksIndexPaths(), { changeFrequency: "monthly", priority: 0.8 })
  );
  entries.push(
    ...entriesFor(aboutPaths(), { changeFrequency: "monthly", priority: 0.6 })
  );

  for (const artwork of artworks) {
    entries.push(
      ...entriesFor(artworkPaths(getArtworkSlug(artwork)), {
        changeFrequency: "monthly",
        priority: 0.7,
        images: [absoluteUrl(artwork.image)],
      })
    );
  }

  return entries;
}
