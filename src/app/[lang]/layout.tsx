import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import Script from "next/script";
import "../globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import JsonLd from "@/components/JsonLd";
import {
  LOCALES,
  OG_LOCALES,
  SITE_NAME,
  SITE_URL,
  getUI,
  toLocale,
} from "@/lib/i18n";
import { personJsonLd, websiteJsonLd } from "@/lib/seo";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

const GA_MEASUREMENT_ID = "G-16610923106";

export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F4F4F0" },
    { media: "(prefers-color-scheme: dark)", color: "#121212" },
  ],
};

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang: rawLang } = await params;
  const lang = toLocale(rawLang);
  const ui = getUI(lang);

  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: ui.metaHomeTitle,
      template: `%s | ${SITE_NAME}`,
    },
    description: ui.metaHomeDescription,
    keywords: [...ui.keywords],
    applicationName: SITE_NAME,
    authors: [{ name: "Mikel Aramendia", url: "https://mendiak.github.io/portfolio/" }],
    creator: "Mikel Aramendia",
    openGraph: {
      type: "website",
      locale: OG_LOCALES[lang],
      siteName: SITE_NAME,
      title: ui.metaHomeTitle,
      description: ui.metaHomeDescription,
      images: [{ url: "/images/oteiza.jpg", alt: "Jorge Oteiza" }],
    },
    twitter: {
      card: "summary_large_image",
      title: ui.metaHomeTitle,
      description: ui.metaHomeDescription,
      images: ["/images/oteiza.jpg"],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
      },
    },
    verification: {
      google: "YQRsFuAu9kLLD9W473-R49ZQyvsYI7rhe6cfmgxsOvs",
    },
  };
}

export default async function LangLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}>) {
  const { lang: rawLang } = await params;
  const lang = toLocale(rawLang);

  return (
    <html lang={lang} className={inter.variable} suppressHydrationWarning>
      <body>
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@graph": [websiteJsonLd(lang), personJsonLd()],
          }}
        />
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${GA_MEASUREMENT_ID}');
          `}
        </Script>
      </body>
    </html>
  );
}
