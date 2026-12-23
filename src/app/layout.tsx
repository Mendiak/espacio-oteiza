import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

const GA_MEASUREMENT_ID = "G-16610923106";

export const metadata: Metadata = {
  metadataBase: new URL("https://espacio-oteiza.vercel.app"),
  title: {
    default: "Espacio Oteiza | Obra y legado de Jorge Oteiza",
    template: "%s | Espacio Oteiza",
  },
  description:
    "Explora en un mapa interactivo las esculturas y espacios de Jorge Oteiza: su obra pública, sus investigaciones sobre el vacío y su legado.",
  keywords: [
    "Jorge Oteiza",
    "Espacio Oteiza",
    "escultura vasca",
    "arte contemporáneo",
    "obra pública",
    "vacío",
    "desocupación de la esfera",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "es_ES",
    url: "/",
    siteName: "Espacio Oteiza",
    title: "Espacio Oteiza | Obra y legado de Jorge Oteiza",
    description:
      "Explora en un mapa interactivo las esculturas y espacios de Jorge Oteiza: su obra pública, sus investigaciones sobre el vacío y su legado.",
    images: [{ url: "/images/oteiza.jpg", alt: "Jorge Oteiza" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Espacio Oteiza | Obra y legado de Jorge Oteiza",
    description:
      "Explora en un mapa interactivo las esculturas y espacios de Jorge Oteiza.",
    images: ["/images/oteiza.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
  verification: {
    google: "YQRsFuAu9kLLD9W473-R49ZQyvsYI7rhe6cfmgxsOvs",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={inter.variable} suppressHydrationWarning>
      <body>
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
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
