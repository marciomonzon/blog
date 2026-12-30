import Link from "next/link";
import { SmoothSectionLink } from "@/app/components/smooth-section-link";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-20 border-b border-slate-200/70 bg-white/75 backdrop-blur-xl" id="top">
      <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-5 sm:px-8">
        <Link
          aria-label="Marcio Monzon, inicio"
          className="text-base font-semibold tracking-[-0.04em] text-ink sm:text-lg"
          href="/"
        >
          Marcio Monzon
        </Link>
        <nav aria-label="Navegación principal" className="flex items-center gap-3 sm:gap-7">
          <SmoothSectionLink className="hidden text-xs font-medium text-slate-600 transition hover:text-brand sm:inline" href="/#proyectos">Proyectos</SmoothSectionLink>
          <SmoothSectionLink className="hidden text-xs font-medium text-slate-600 transition hover:text-brand sm:inline" href="/#articulos">Artículos</SmoothSectionLink>
          <SmoothSectionLink className="hidden text-xs font-medium text-slate-600 transition hover:text-brand md:inline" href="/#sobre-mi">Sobre mí</SmoothSectionLink>
          <SmoothSectionLink className="rounded-full bg-ink px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-violet-700 sm:px-5" href="/#proyectos">
            Explorar <span aria-hidden="true">↗</span>
          </SmoothSectionLink>
        </nav>
      </div>
    </header>
  );
}
