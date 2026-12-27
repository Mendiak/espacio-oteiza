import type { MetadataRoute } from "next";
import { artworks, getArtworkSlug } from "@/lib/artworks";
import { LOCALES, type Locale } from "@/lib/i18n";
import {
  aboutPaths,
  absoluteUrl,
  artworkPaths,
  homePaths,
  learnGlossaryPaths,
  learnHubPaths,
  learnPillarPaths,
  learnRoutePaths,
  worksIndexPaths,
  type LocalePaths,
} from "@/lib/seo";

const LAST_MODIFIED = new Date("2026-12-23");
const LEARN_LAST_MODIFIED = new Date("2026-12-27");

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
    lastModified?: Date;
  }
): MetadataRoute.Sitemap {
  const alternates = alternatesFor(paths);
  return LOCALES.map((lang: Locale) => ({
    url: absoluteUrl(paths[lang]),
    lastModified: options.lastModified ?? LAST_MODIFIED,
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
  entries.push(
    ...entriesFor(learnHubPaths(), {
      changeFrequency: "monthly",
      priority: 0.8,
      lastModified: LEARN_LAST_MODIFIED,
    }),
    ...entriesFor(learnPillarPaths(), {
      changeFrequency: "monthly",
      priority: 0.9,
      lastModified: LEARN_LAST_MODIFIED,
    }),
    ...entriesFor(learnGlossaryPaths(), {
      changeFrequency: "monthly",
      priority: 0.7,
      lastModified: LEARN_LAST_MODIFIED,
    }),
    ...entriesFor(learnRoutePaths(), {
      changeFrequency: "monthly",
      priority: 0.8,
      lastModified: LEARN_LAST_MODIFIED,
    })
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
