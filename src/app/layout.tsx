import type { Metadata } from "next";
import { Anton, Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { JsonLd, organizationJsonLd, websiteJsonLd } from "@/lib/seo";
import { SITE } from "@/lib/site";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Anton: heavy condensed display face for the 3D headline treatment
// (hero title, logo wordmark, section + article titles). Free, OFL licence.
const anton = Anton({
  variable: "--font-display",
  subsets: ["latin"],
  weight: "400",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  other: { "content-language": "en" },
  title: {
    default: `${SITE.name} — Cricket News, Reports, Players, Records & Guides`,
    template: `%s | ${SITE.name}`,
  },
  description: SITE.description,
  keywords: [
    "cricket news",
    "IPL",
    "PSL",
    "ICC",
    "BBL",
    "CPL",
    "WPL",
    "international cricket",
    "cricket match reports",
    "cricket records",
    "cricket guides",
  ],
  authors: [{ name: SITE.author }],
  creator: SITE.name,
  publisher: SITE.name,
  robots: { index: true, follow: true },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "48x48", type: "image/x-icon" },
      { url: "/icon-48.png", sizes: "48x48", type: "image/png" },
      { url: "/icon-96.png", sizes: "96x96", type: "image/png" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
  },
  manifest: "/manifest.webmanifest",
  openGraph: {
    type: "website",
    siteName: SITE.name,
    title: `${SITE.name} — Cricket News, Reports, Players, Records & Guides`,
    description: SITE.description,
    url: SITE.url,
    locale: "en_US",
    images: [
      {
        url: "/images/logo-og.jpg",
        width: 1200,
        height: 630,
        alt: "WC Stats Pro News — Cricket News & Guides",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE.name} — Cricket News & Guides`,
    description: SITE.description,
    images: ["/images/logo-og.jpg"],
  },
  alternates: { canonical: SITE.url, languages: { en: SITE.url, "x-default": SITE.url } },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${anton.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-white text-ink-900">
        <JsonLd data={organizationJsonLd()} />
        <JsonLd data={websiteJsonLd()} />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
