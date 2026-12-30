import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { articles, formatDate } from "@/app/data/articles";

export const dynamicParams = false;

export function generateStaticParams() {
  return articles.map(({ slug }) => ({ slug }));
}

type ArticlePageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({
  params,
}: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = articles.find((item) => item.slug === slug);

  if (!article) {
    return { title: "Artículo no encontrado" };
  }

  return {
    title: article.title,
    description: article.description,
    alternates: {
      canonical: `/blog/${article.slug}/`,
    },
    openGraph: {
      title: article.title,
      description: article.description,
      type: "article",
      publishedTime: article.date,
      locale: "es",
      url: `/blog/${article.slug}/`,
    },
  };
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params;
  const article = articles.find((item) => item.slug === slug);

  if (!article) {
    notFound();
  }

  const otherArticles = articles.filter((item) => item.slug !== article.slug).slice(0, 2);

  return (
    <main className="mx-auto max-w-7xl px-5 py-8 sm:px-8 sm:py-12">
      <Link className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/80 px-4 py-2 text-xs font-medium text-slate-600 shadow-sm transition hover:border-violet-200 hover:text-brand" href="/#articulos">
        <span aria-hidden="true">←</span> Volver a los artículos
      </Link>

      <article className="mx-auto my-10 max-w-4xl overflow-hidden rounded-[2rem] border border-white/80 bg-white/85 shadow-xl shadow-slate-900/[0.04] sm:my-14">
        <header className="bg-gradient-to-br from-violet-50 via-white to-sky-50 px-6 py-10 sm:px-12 sm:py-14">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-[11px] text-slate-500">
            <span className="rounded-full bg-violet-100 px-3 py-1.5 font-semibold uppercase tracking-wider text-violet-700">{article.category}</span>
            <time dateTime={article.date}>{formatDate(article.date)}</time>
            <span aria-hidden="true">·</span>
            <span>{article.readingTime} de lectura</span>
          </div>
          <h1 className="mt-7 max-w-3xl text-4xl font-semibold leading-[1.08] tracking-[-0.055em] text-ink sm:text-6xl">{article.title}</h1>
          <p className="mt-6 max-w-3xl text-base leading-8 text-muted sm:text-lg">{article.introduction}</p>
          <p className="mt-8 text-xs font-semibold text-slate-500">Por Marcio Monzon</p>
        </header>

        <div className="mx-auto max-w-3xl space-y-9 px-6 py-9 sm:px-12 sm:py-12">
          {article.sections.map((section, index) => (
            <section key={section.heading}>
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-brand">0{index + 1} / Reflexiones</p>
              <h2 className="mt-2 text-2xl font-semibold tracking-[-0.04em] text-ink sm:text-3xl">{section.heading}</h2>
              <div className="mt-4 space-y-4">
                {section.paragraphs.map((paragraph) => (
                  <p className="m-0 text-sm leading-8 text-slate-600 sm:text-base" key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </section>
          ))}
        </div>
      </article>

      <aside className="mx-auto max-w-4xl pb-12">
        <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand">Sigue leyendo</p>
            <h2 className="mt-2 text-2xl font-semibold tracking-[-0.04em] text-ink">Más ideas<span className="text-brand">.</span></h2>
          </div>
          <Link className="text-xs font-semibold text-slate-600 transition hover:text-brand" href="/#articulos">Todos los artículos <span aria-hidden="true">↗</span></Link>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          {otherArticles.map((item) => (
            <Link className="group rounded-2xl border border-slate-200/80 bg-white/80 p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-violet-200 hover:shadow-lg hover:shadow-violet-900/[0.05]" href={`/blog/${item.slug}/`} key={item.slug}>
              <span className="text-[10px] font-semibold uppercase tracking-wider text-brand">{item.category}</span>
              <span className="mt-2 block font-semibold leading-snug tracking-tight text-ink transition group-hover:text-brand">{item.title}</span>
              <span className="mt-4 block text-xs text-slate-400">{item.readingTime} de lectura <span aria-hidden="true">↗</span></span>
            </Link>
          ))}
        </div>
      </aside>
    </main>
  );
}
