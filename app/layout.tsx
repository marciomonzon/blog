import type { Metadata } from "next";
import { SiteFooter } from "@/app/components/site-footer";
import { SiteHeader } from "@/app/components/site-header";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Marcio Monzon",
    template: "%s | Marcio Monzon",
  },
  description:
    "Marcio Monzon, desarrollador de software con más de 12 años de experiencia en desarrollo, arquitectura y liderazgo técnico.",
  applicationName: "Marcio Monzon",
  openGraph: {
    title: "Marcio Monzon",
    description:
      "Desarrollo de software, arquitectura de sistemas y liderazgo técnico. Siempre aprendiendo.",
    locale: "es",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es">
      <body className="m-0 min-h-screen bg-[#f7f8fc] font-sans text-ink antialiased">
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
