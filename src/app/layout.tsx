import { Roboto } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { Toaster } from "@/components/ui/sonner";
import { Providers } from "@/components/providers";
import { Header } from "@/components/header";
// import { MathJaxRegistry } from "@/components/mathjax-registry"; // Removed MathJax
import "katex/dist/katex.min.css"; // Added KaTeX styles

const roboto = Roboto({
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
  variable: "--font-roboto",
  display: "swap", // Prevents FOIT (Flash of Invisible Text)
  preload: true,
  fallback: ["system-ui", "arial"],
});

import type { Metadata, Viewport } from "next";
import { getSiteUrl } from "@/lib/site-url";

// ... existing code ...

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  viewportFit: "cover",
  themeColor: "#0f172a",
  colorScheme: "dark",
};

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  applicationName: "NAGCHI MATH ACADEMY",
  title: {
    default: "NAGCHI MATH ACADEMY — Nagchi Math | Cours, Exercices & Examens (Maroc)",
    template: "%s | NAGCHI MATH ACADEMY",
  },
  description:
    "Nagchi Math Academy (Nagchi Math / Nagchi Academy) par Prof Mohamed Nagchi : la plateforme gratuite de mathématiques au Maroc du collège à l'université. Cours, exercices corrigés, examens, fiches pédagogiques, classes en direct et solveur IA.",
  keywords: [
    "nagchi",
    "nagchi math",
    "nagchi academy",
    "nagchi math academy",
    "nagchimath",
    "Mohamed Nagchi",
    "Prof Mohamed Nagchi",
    "Mathématiques",
    "Maroc",
    "Cours de maths Maroc",
    "Exercices corrigés",
    "Examens nationaux maths",
    "Fiches pédagogiques mathématiques",
    "Baccalauréat",
    "Collège",
    "Lycée",
    "Université",
    "Soutien scolaire",
    "IA mathématiques",
  ],
  authors: [{ name: "Prof. Mohamed Nagchi" }, { name: "NAGCHI MATH ACADEMY" }],
  creator: "Mohamed Nagchi",
  publisher: "NAGCHI MATH ACADEMY",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  alternates: {
    canonical: `${siteUrl}/`,
  },
  openGraph: {
    type: "website",
    locale: "fr_MA",
    url: `${siteUrl}/`,
    title: "NAGCHI MATH ACADEMY — Nagchi Math | Plateforme de Mathématiques",
    description:
      "Nagchi Math Academy (Prof Mohamed Nagchi) : cours, exercices corrigés, examens, fiches pédagogiques et classes en direct pour les élèves du Maroc.",
    siteName: "NAGCHI MATH ACADEMY",
    images: [
      {
        url: "/images/nagchi-og.png",
        width: 1200,
        height: 630,
        alt: "NAGCHI MATH ACADEMY — Nagchi Math",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "NAGCHI MATH ACADEMY — Nagchi Math",
    description:
      "Cours, exercices corrigés, examens, fiches pédagogiques et IA avec Prof Mohamed Nagchi.",
    images: ["/images/nagchi-og.png"],
  },
  verification: {
    google: "7XFOa_oGsf3lPZA1xbqFA6T3uDheLigUfEaQomxsvIo",
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "Nagchi Math",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        name: "NAGCHI MATH ACADEMY",
        alternateName: [
          "Nagchi",
          "Nagchi Math",
          "Nagchi Academy",
          "Nagchi Math Academy",
          "NagchiMath",
          "Prof Mohamed Nagchi",
          "NMA",
        ],
        url: `${siteUrl}/`,
        description:
          "Nagchi Math Academy par Prof Mohamed Nagchi : plateforme éducative interactive au Maroc pour les mathématiques, du collège à l'université.",
        inLanguage: "fr-MA",
        potentialAction: {
          "@type": "SearchAction",
          target: `${siteUrl}/lessons?search={search_term_string}`,
          "query-input": "required name=search_term_string",
        },
      },
      {
        "@type": "EducationalOrganization",
        "@id": `${siteUrl}/#organization`,
        name: "NAGCHI MATH ACADEMY",
        alternateName: ["Nagchi", "Nagchi Math", "Nagchi Academy", "NagchiMath"],
        url: `${siteUrl}/`,
        logo: `${siteUrl}/icon-512.png`,
        image: `${siteUrl}/images/nagchi-og.png`,
        founder: {
          "@type": "Person",
          name: "Mohamed Nagchi",
          alternateName: "Prof Mohamed Nagchi",
          jobTitle: "Professeur de mathématiques",
        },
        areaServed: {
          "@type": "Country",
          name: "Morocco",
        },
        inLanguage: "fr-MA",
      },
    ],
  };

  return (
    <html
      lang="fr"
      suppressHydrationWarning
      className={`${roboto.variable} dark`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        suppressHydrationWarning={true}
        className="antialiased min-h-screen flex flex-col bg-gray-950 text-gray-50"
      >
        <Providers>
          <ThemeProvider>
            <Header />
            {children}
            <Toaster />
          </ThemeProvider>
        </Providers>
      </body>
    </html>
  );
}
