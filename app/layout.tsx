import type { Metadata } from "next";
import { SiteFooter } from "@/app/components/site-footer";
import { SiteHeader } from "@/app/components/site-header";
import { getSiteUrl, siteName } from "@/app/data/site";
import "./globals.css";

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteName,
    template: `%s | ${siteName}`,
  },
  description:
    "Marcio Monzon, desarrollador de software con más de 12 años de experiencia en desarrollo, arquitectura y liderazgo técnico.",
  applicationName: siteName,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: siteName,
    description:
      "Desarrollo de software, arquitectura de sistemas y liderazgo técnico. Siempre aprendiendo.",
    locale: "es",
    type: "website",
    url: "/",
    siteName,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: siteName,
    url: siteUrl,
    description:
      "Desarrollador de software con más de 12 años de experiencia en desarrollo, arquitectura y liderazgo técnico.",
    sameAs: [
      "https://www.linkedin.com/in/marcio-cm/",
      "https://github.com/marciomonzon",
      "https://medium.com/@marcio.pcmonzon",
    ],
  };

  return (
    <html lang="es">
      <body className="m-0 min-h-screen bg-[#f7f8fc] font-sans text-ink antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <a className="sr-only rounded-full bg-ink px-4 py-2 text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50" href="#contenido">
          Saltar al contenido
        </a>
        <SiteHeader />
        <div id="contenido">{children}</div>
        <SiteFooter />
      </body>
    </html>
  );
}
