import Link from "next/link";
import { SmoothSectionLink } from "@/app/components/smooth-section-link";

export function SiteFooter() {
  return (
    <footer className="border-t border-slate-200/80 bg-white/60">
      <div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 py-7 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <Link className="font-semibold tracking-tight text-ink" href="/">Marcio Monzon</Link>
        <p className="m-0">Ideas y proyectos, contados sin complicaciones.</p>
        <SmoothSectionLink className="w-fit font-medium transition hover:text-brand" href="/#top">
          Volver arriba <span aria-hidden="true">↑</span>
        </SmoothSectionLink>
        <span className="text-slate-400">© {new Date().getFullYear()}</span>
      </div>
    </footer>
  );
}
