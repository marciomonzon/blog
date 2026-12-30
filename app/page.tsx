import Link from "next/link";
import { articles, formatDate } from "@/app/data/articles";
import { projects } from "@/app/data/projects";
import { SmoothSectionLink } from "@/app/components/smooth-section-link";

const profileCards = [
  {
    title: "IA y desarrollo asistido",
    skills: ["Agentes", "SDD", "OpenSpec", "Microsoft Copilot", "Claude"],
  },
  {
    title: "Backend y calidad",
    skills: ["C#", ".NET Core", "PHP", "Entity Framework Core", "Dapper", "Pruebas unitarias"],
  },
  {
    title: "Arquitectura de software",
    skills: ["Clean Architecture", "Vertical Slice", "Multicapa", "Microservicios"],
  },
  {
    title: "Datos y cloud",
    skills: ["SQL Server", "Oracle", "PostgreSQL", "Azure Cloud Services"],
  },
  {
    title: "DevOps",
    skills: ["Git", "Azure DevOps", "CI/CD", "Jenkins", "GitHub"],
  },
  {
    title: "Frontend",
    skills: ["Angular", "React", "JavaScript", "jQuery", "Vue.js"],
  },
  {
    title: "Liderazgo técnico",
    skills: ["Tech Lead", "Team Lead"],
  },
  {
    title: "Certificaciones",
    skills: ["AZ-900", "Agile Scrum Foundation", "Kanban Foundation"],
  },
  {
    title: "Formación académica",
    skills: ["Sistemas de Información", "Posgrado en Metodologías Ágiles"],
  },
];

const socialLinks = [
  { name: "LinkedIn", href: "https://www.linkedin.com/in/marcio-cm/" },
  { name: "GitHub", href: "https://github.com/marciomonzon" },
  { name: "Medium", href: "https://medium.com/@marcio.pcmonzon" },
];

export default function Home() {
  return (
    <main>
      <section className="relative isolate mx-auto grid max-w-7xl items-center gap-14 px-5 py-16 sm:px-8 sm:py-24 lg:grid-cols-[1.08fr_0.92fr] lg:gap-10 lg:py-28">
        <div className="pointer-events-none absolute -left-28 top-20 -z-10 h-72 w-72 rounded-full bg-violet-200/45 blur-3xl" />
        <div className="pointer-events-none absolute right-8 top-10 -z-10 h-52 w-52 rounded-full bg-sky-200/45 blur-3xl" />

        <div>
          <p className="inline-flex items-center gap-2 rounded-full border border-slate-200/80 bg-white/75 px-4 py-2 text-xs font-medium text-slate-600 shadow-sm shadow-slate-200/50 backdrop-blur">
            <span className="h-2 w-2 rounded-full bg-emerald-500 ring-4 ring-emerald-100" />
            Desarrollo · Diseño · Tecnología
          </p>
          <h1 className="mt-7 max-w-3xl text-5xl font-semibold leading-[1.02] tracking-[-0.065em] text-ink sm:text-6xl lg:text-7xl">
            Hola, soy
            <br />
            <span className="bg-gradient-to-r from-violet-600 via-indigo-600 to-sky-500 bg-clip-text text-transparent">
              Marcio Monzon.
            </span>
          </h1>
          <p className="mt-7 max-w-xl text-base leading-8 text-muted sm:text-lg">
            Me enfoco en el desarrollo de software, la arquitectura y el diseño
            de sistemas para construir soluciones sólidas, escalables y fáciles
            de evolucionar.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <SmoothSectionLink
              className="hero-action hero-action-primary group inline-flex items-center gap-3 rounded-full bg-ink px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-slate-900/15 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
              href="#proyectos"
            >
              Ver proyectos
              <span aria-hidden="true" className="hero-action-icon">↗</span>
            </SmoothSectionLink>
            <SmoothSectionLink
              className="hero-action hero-action-secondary group inline-flex items-center gap-2 rounded-full border border-slate-200/90 bg-white/75 px-5 py-3 text-sm font-semibold text-slate-600 shadow-sm shadow-slate-200/40 backdrop-blur focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
              href="#articulos"
            >
              Leer artículos
              <span aria-hidden="true" className="hero-action-icon">→</span>
            </SmoothSectionLink>
          </div>
          <p className="mt-10 text-xs font-medium tracking-wide text-slate-400">
            Ideas y proyectos, contados sin complicaciones.
          </p>
        </div>

        <div className="relative mx-auto w-full max-w-lg">
          <div className="absolute -inset-5 rounded-[3rem] bg-gradient-to-br from-violet-200/60 via-sky-100/60 to-rose-100/70 blur-2xl" />
          <div className="relative rotate-1 rounded-[2rem] border border-white/80 bg-white/80 p-3 shadow-2xl shadow-indigo-900/10 backdrop-blur transition-transform duration-500 hover:rotate-0 sm:p-4">
            <div className="overflow-hidden rounded-[1.55rem] bg-gradient-to-br from-slate-950 via-indigo-950 to-violet-900 px-7 py-8 text-white sm:px-9 sm:py-10">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-indigo-200/80">
                  Cuaderno digital
                </span>
                <span className="rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[10px] text-indigo-100">
                  2026
                </span>
              </div>
              <div className="py-14 sm:py-16">
                <p className="text-sm text-indigo-200">Pensar. Diseñar. Construir.</p>
                <p className="mt-4 max-w-sm text-4xl font-medium leading-[1.08] tracking-[-0.05em] sm:text-5xl">
                  Lo digital,
                  <br />
                  hecho con
                  <span className="text-sky-300"> intención.</span>
                </p>
              </div>
              <div className="flex items-center justify-between border-t border-white/15 pt-4 text-xs text-indigo-100/75">
                <span>PORTAFOLIO PERSONAL</span>
                <span>01 — 03</span>
              </div>
            </div>
          </div>
          <div className="absolute -bottom-6 -left-4 rounded-2xl border border-white/80 bg-white/90 px-4 py-3 shadow-xl shadow-slate-900/10 backdrop-blur sm:-left-9">
            <p className="text-[10px] font-semibold uppercase tracking-widest text-slate-400">Enfoque</p>
            <p className="mt-1 text-sm font-semibold text-ink">Claridad antes que ruido</p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl scroll-mt-8 px-5 py-16 sm:px-8 sm:py-24" id="proyectos">
        <div className="mb-10 flex flex-col justify-between gap-5 sm:mb-12 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand">Experiencia profesional</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-[-0.05em] text-ink sm:text-5xl">
              Proyectos y soluciones<span className="text-brand">.</span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-7 text-muted">
            Experiencia en desarrollo y modernización de sistemas, liderazgo
            técnico y diseño de arquitecturas.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {projects.map((project, index) => (
            <article
              className="group flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-slate-200/70 bg-white/85 shadow-lg shadow-slate-900/[0.035] transition duration-300 hover:-translate-y-1 hover:border-violet-200 hover:bg-white hover:shadow-xl hover:shadow-violet-900/[0.07]"
              key={project.title}
            >
              <div className="relative flex min-h-32 items-start justify-between overflow-hidden bg-gradient-to-br from-violet-50 via-indigo-50 to-sky-100/80 px-6 py-5">
                <div className="absolute -right-8 -top-16 h-40 w-40 rounded-full bg-violet-200/50 blur-2xl transition-transform duration-500 group-hover:scale-125" />
                <span className="relative mt-1 rounded-full border border-white/80 bg-white/70 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-violet-800 shadow-sm">
                  {project.category}
                </span>
                <span className="relative text-4xl font-semibold tracking-[-0.08em] text-indigo-200/90">
                  0{index + 1}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-6 sm:p-7">
                <h3 className="text-xl font-semibold leading-snug tracking-[-0.04em] text-ink">
                  {project.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-muted">
                  {project.description}
                </p>
                {project.contribution && (
                  <p className="mt-4 w-fit rounded-full bg-violet-50 px-3 py-1.5 text-[10px] font-semibold text-violet-800">
                    {project.contribution}
                  </p>
                )}
                <div className="mt-auto flex flex-wrap gap-2 pt-6">
                  {project.technologies.map((technology) => (
                    <span className="rounded-full bg-slate-100 px-3 py-1.5 text-[10px] font-medium text-slate-600" key={technology}>
                      {technology}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl scroll-mt-8 px-5 py-16 sm:px-8 sm:py-24" id="articulos">
        <div className="mb-9 flex flex-col justify-between gap-5 sm:mb-12 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand">El cuaderno</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-[-0.05em] text-ink sm:text-5xl">
              Ideas para llevar<span className="text-brand">.</span>
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-7 text-muted">
            Notas prácticas sobre ingeniería, producto y el trabajo diario.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {articles.map((article, index) => (
            <article
              className="group flex min-h-72 flex-col rounded-[1.75rem] border border-slate-200/70 bg-white/80 p-6 shadow-sm shadow-slate-900/[0.025] transition duration-300 hover:-translate-y-1 hover:border-violet-200 hover:bg-white hover:shadow-xl hover:shadow-violet-900/[0.07] sm:p-7"
              key={article.slug}
            >
              <div className="flex items-center justify-between gap-3">
                <span className="rounded-full bg-violet-50 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-violet-700">
                  {article.category}
                </span>
                <span className="text-xs font-medium text-slate-300">0{index + 1}</span>
              </div>
              <p className="mt-5 text-[11px] text-slate-400">{formatDate(article.date)} · {article.readingTime}</p>
              <h3 className="mt-3 text-xl font-semibold leading-snug tracking-[-0.035em] text-ink">
                <Link className="transition-colors group-hover:text-violet-700" href={`/blog/${article.slug}/`}>
                  {article.title}
                </Link>
              </h3>
              <p className="mt-3 text-sm leading-6 text-muted">{article.description}</p>
              <Link
                aria-label={`Leer: ${article.title}`}
                className="mt-auto inline-flex w-fit items-center gap-2 pt-6 text-xs font-semibold text-ink transition-colors hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
                href={`/blog/${article.slug}/`}
              >
                Leer artículo <span aria-hidden="true">↗</span>
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl scroll-mt-8 px-5 pb-20 sm:px-8 sm:pb-28" id="sobre-mi">
        <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-violet-100 via-white to-sky-100 p-7 shadow-sm shadow-violet-900/[0.04] sm:p-12 lg:p-16">
          <div className="absolute -right-16 -top-28 h-72 w-72 rounded-full bg-sky-200/40 blur-3xl" />
          <div className="relative">
            <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-violet-700">Sobre mí</p>
                <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-[-0.05em] text-ink sm:text-5xl">
                  Desarrollo, arquitectura y liderazgo técnico.
                </h2>
              </div>
              <div className="max-w-2xl self-end">
                <p className="text-base leading-8 text-slate-600">
                  Soy Marcio Monzon, desarrollador de software con más de 12 años
                  de experiencia en desarrollo, arquitectura de software y
                  liderazgo técnico.
                </p>
                <p className="mt-4 text-base leading-8 text-slate-600">
                  Mi trayectoria combina la construcción de soluciones backend
                  y frontend, el diseño de sistemas y el acompañamiento de
                  equipos técnicos. Me interesa seguir aprendiendo y aplicar
                  cada herramienta con criterio para resolver problemas reales.
                </p>
                <p className="mt-5 inline-flex rounded-full border border-white/90 bg-white/70 px-4 py-2 text-xs font-semibold text-violet-800 shadow-sm shadow-indigo-900/[0.03]">
                  Siempre aprendiendo
                </p>
              </div>
            </div>

            <div aria-label="Experiencia y áreas de especialidad" className="mt-12 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
              {profileCards.map((area) => (
                <div className="rounded-2xl border border-white/80 bg-white/65 p-5 shadow-sm shadow-indigo-900/[0.025] backdrop-blur-sm" key={area.title}>
                  <h3 className="text-sm font-semibold tracking-tight text-ink">{area.title}</h3>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {area.skills.map((skill) => (
                      <li className="list-none rounded-full bg-slate-100/80 px-3 py-1.5 text-[10px] font-medium text-slate-600" key={skill}>
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section
        aria-labelledby="social-heading"
        className="mx-auto max-w-7xl px-5 pb-16 sm:px-8 sm:pb-20"
      >
        <div className="flex flex-col gap-6 rounded-[2rem] border border-slate-200/70 bg-white/75 p-7 shadow-sm shadow-slate-900/[0.025] sm:flex-row sm:items-center sm:justify-between sm:p-9">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand">
              También estoy en
            </p>
            <h2
              className="mt-2 text-2xl font-semibold tracking-[-0.05em] text-ink sm:text-3xl"
              id="social-heading"
            >
              Sigamos conectados<span className="text-brand">.</span>
            </h2>
          </div>
          <ul aria-label="Redes sociales" className="flex flex-wrap gap-3">
            {socialLinks.map((social) => (
              <li key={social.name}>
                <a
                  className="inline-flex items-center gap-3 rounded-full border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-600 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-violet-200 hover:text-brand hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
                  href={social.href}
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  {social.name}
                  <span aria-hidden="true">↗</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}
