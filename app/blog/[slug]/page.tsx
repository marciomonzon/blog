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
                {section.links?.map((link) => (
                  <a
                    className="inline-flex text-sm font-semibold text-brand underline decoration-violet-200 underline-offset-4 transition hover:text-violet-800 sm:text-base"
                    href={link.url}
                    key={link.url}
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </section>
          ))}
        </div>
      </article>

    </main>
  );
}
