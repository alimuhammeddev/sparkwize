import type { Metadata, Viewport } from "next";
import { Archivo, Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { JsonLd } from "@/components/json-ld";
import { MobileCallBar } from "@/components/mobile-call-bar";
import { MotionProvider } from "@/components/motion-provider";
import { services } from "@/lib/services";
import { site } from "@/lib/site";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });
const archivo = Archivo({ variable: "--font-archivo", subsets: ["latin"], weight: ["500", "600", "700"] });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Sparkwize | 24hr Emergency Electrician in Oxford",
    template: "%s | Sparkwize",
  },
  description: site.description,
  applicationName: site.name,
  keywords: [
    "emergency electrician Oxford",
    "24 hour electrician Oxford",
    "electrician Oxford",
    "electrician near me",
    "power cut electrician",
    "fuse box repair Oxford",
    "EICR Oxford",
    "PAT testing Oxford",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_GB",
    url: site.url,
    siteName: site.name,
    title: "Sparkwize | 24hr Emergency Electrician in Oxford",
    description: "When the lights go out, we show up. 24/7 emergency electricians with a 45-minute average response and fixed pricing.",
    images: [
      {
        url: "/images/hero-powercut.jpg",
        width: 1920,
        height: 1080,
        alt: "A dark residential street at dusk with warm light glowing from a single window",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sparkwize | 24hr Emergency Electrician in Oxford",
    description: "When the lights go out, we show up. 45-minute average response. Fixed pricing. 24/7.",
    images: ["/images/hero-powercut.jpg"],
  },
  robots: { index: true, follow: true },
  formatDetection: { telephone: true },
};

export const viewport: Viewport = {
  themeColor: "#0a0d12",
  colorScheme: "dark",
};

const localBusiness = {
  "@context": "https://schema.org",
  "@type": "Electrician",
  "@id": `${site.url}/#business`,
  name: site.name,
  alternateName: site.legalName,
  description: site.description,
  url: site.url,
  telephone: site.phone.international,
  image: `${site.url}/images/hero-powercut.jpg`,
  areaServed: { "@type": "City", name: site.area.primary },
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
    opens: "00:00",
    closes: "23:59",
  },
  priceRange: "Fixed quotes",
  sameAs: [site.whatsapp.href],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Electrical services",
    itemListElement: services.map((s) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: s.title, description: s.summary, url: `${site.url}/services/${s.slug}` },
    })),
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en-GB"
      data-scroll-behavior="smooth"
      className={`${geistSans.variable} ${geistMono.variable} ${archivo.variable} antialiased`}
    >
      <body className="min-h-dvh overflow-x-clip">
        <a
          href="#main"
          className="sr-only z-[60] rounded-full bg-spark px-5 py-3 font-medium text-ink focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Skip to content
        </a>
        <JsonLd data={localBusiness} />
        <MotionProvider>
          <Header />
          <main id="main">{children}</main>
          <Footer />
          <MobileCallBar />
        </MotionProvider>
      </body>
    </html>
  );
}
