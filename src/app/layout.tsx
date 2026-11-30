import type { Metadata, Viewport } from "next";
import { Allura, Cormorant_Garamond, Montserrat } from "next/font/google";
import "./globals.css";
import { site } from "@/content/site";
import { Providers } from "@/components/ui/Providers";
import { Cursor, Grain, Preloader, Tooltip } from "@/components/ui/Effects";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});
const montserrat = Montserrat({ subsets: ["latin"], weight: ["300", "400", "500", "600"], variable: "--font-montserrat", display: "swap" });
const allura = Allura({ subsets: ["latin"], weight: "400", variable: "--font-allura", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: site.seo.title,
  description: site.seo.description,
  applicationName: site.name,
  alternates: { canonical: "/" },
  robots: site.demoMode
    ? { index: false, follow: false, googleBot: { index: false, follow: false, noimageindex: true } }
    : { index: true, follow: true },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "/",
    siteName: site.name,
    title: site.seo.title,
    description: site.seo.description,
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Joana Verenuci — Estética Avançada" }],
  },
  twitter: { card: "summary_large_image", title: site.seo.title, description: site.seo.description, images: ["/og-image.jpg"] },
  formatDetection: { telephone: true, email: true, address: true },
};

export const viewport: Viewport = { themeColor: "#F8F5F0", width: "device-width", initialScale: 1 };

/** Local business data limited to verified information supplied by the client. */
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "HealthAndBeautyBusiness",
  name: site.name,
  url: site.url,
  image: `${site.url}/og-image.jpg`,
  telephone: site.phoneIntl,
  email: site.email,
  taxID: site.cnpj,
  founder: { "@type": "Person", name: site.professional, jobTitle: site.profession },
  address: {
    "@type": "PostalAddress",
    streetAddress: site.address.street,
    addressLocality: site.address.city,
    addressRegion: site.address.state,
    addressCountry: site.address.country,
  },
  sameAs: [site.instagram],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${cormorant.variable} ${montserrat.variable} ${allura.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <a href="#inicio" className="sr">Pular para o conteúdo</a>
        <Providers>
          <Preloader />
          <Grain />
          <Cursor />
          <Tooltip />
          {children}
        </Providers>
      </body>
    </html>
  );
}
