import type { Metadata, Viewport } from "next";
import { Inter, Manrope } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { LanguageProvider } from "@/lib/language-context";
import WhatsAppFloatingButton from "@/components/WhatsAppFloatingButton";
import { SITE } from "@/lib/config";
import { GOOGLE_ADS_ID } from "@/lib/gtag";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

const title =
  "Fernando Alves | Investir e Comprar Imóvel em Miami para Brasileiros";
const description =
  "Assessoria completa em português para brasileiros que querem investir ou comprar um imóvel em Miami e na Flórida — do primeiro contato ao fechamento. Fernando Alves, Compass.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: title,
    template: "%s | Fernando Alves",
  },
  description,
  keywords: [
    "investir em Miami",
    "como investir nos Estados Unidos",
    "comprar imóvel em Miami",
    "corretor de imóveis em Miami",
    "imóveis para brasileiros em Miami",
    "investimento imobiliário na Flórida",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title,
    description,
    url: SITE.url,
    siteName: "Fernando Alves | Miami Real Estate",
    locale: "pt_BR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#121212",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "RealEstateAgent",
  name: SITE.name,
  description,
  url: SITE.url,
  image: `${SITE.url}/media/fernando-portrait-1.jpg`,
  telephone: SITE.phoneDisplay,
  email: SITE.email,
  areaServed: {
    "@type": "City",
    name: "Miami",
  },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Miami",
    addressRegion: "FL",
    addressCountry: "US",
  },
  knowsLanguage: ["pt-BR", "en-US"],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt"
      className={`${inter.variable} ${manrope.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-paper text-ink">
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${GOOGLE_ADS_ID}`}
          strategy="afterInteractive"
        />
        <Script id="gtag-init" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${GOOGLE_ADS_ID}');
          `}
        </Script>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <LanguageProvider>
          {children}
          <WhatsAppFloatingButton />
        </LanguageProvider>
      </body>
    </html>
  );
}
