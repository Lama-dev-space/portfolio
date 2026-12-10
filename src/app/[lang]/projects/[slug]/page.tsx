import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { isLocale, locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionary";
import { categories, getProject, projects } from "@/content/projects";
import { categoryIcon } from "@/components/ProjectCard";

// Every real project is prebuilt by generateStaticParams; only unknown slugs
// (which render "not found") are resolved at request time.
export const instant = false;

export function generateStaticParams() {
  return locales.flatMap((lang) => projects.map((p) => ({ lang, slug: p.slug })));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/projects/[slug]">): Promise<Metadata> {
  const { lang, slug } = await params;
  const project = getProject(slug);
  if (!isLocale(lang) || !project) return {};
  return { title: project.title[lang], description: project.summary[lang] };
}

export default async function ProjectPage({ params }: PageProps<"/[lang]/projects/[slug]">) {
  const { lang, slug } = await params;
  const project = getProject(slug);
  if (!isLocale(lang) || !project) notFound();
  const t = getDictionary(lang);
  const category = categories.find((c) => c.id === project.category);

  const meta = [
    [t.projects.role, project.role[lang]],
    [t.projects.year, project.year],
    ...(project.team ? [[t.projects.team, project.team[lang]]] : []),
  ];

  return (
    <article className="mx-auto max-w-4xl px-5 py-16">
      <Link href={`/${lang}#projects`} className="mb-10 inline-flex items-center gap-2 font-mono text-sm text-muted hover:text-accent">
        <span className="rtl:-scale-x-100">←</span> {t.projects.back}
      </Link>

      <p className="mb-4 font-mono text-sm text-accent">
        <span dir="ltr">{categoryIcon[project.category]}</span> {category?.label[lang]}
      </p>
      <h1 className="mb-5 text-4xl font-bold leading-tight sm:text-5xl">{project.title[lang]}</h1>
      <p className="mb-10 text-xl leading-relaxed text-muted">{project.summary[lang]}</p>

      <dl className="card mb-14 grid gap-6 p-6 sm:grid-cols-3">
        {meta.map(([label, value]) => (
          <div key={label}>
            <dt className="mb-1 font-mono text-xs text-muted">{label}</dt>
            <dd className="text-sm">{value}</dd>
          </div>
        ))}
      </dl>

      <section className="mb-12">
        <h2 className="mb-4 text-2xl font-semibold"><span className="font-mono text-accent">#</span> {t.projects.overview}</h2>
        <div className="space-y-4 text-lg leading-relaxed text-muted">
          {project.overview.map((p) => <p key={p.en}>{p[lang]}</p>)}
        </div>
      </section>

      <section className="mb-12">
        <h2 className="mb-4 text-2xl font-semibold"><span className="font-mono text-accent">#</span> {t.projects.contributions}</h2>
        <ul className="space-y-3 text-lg text-muted">
          {project.contributions.map((c) => (
            <li key={c.en} className="flex gap-3">
              <span className="font-mono text-accent">▹</span>
              <span>{c[lang]}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="mb-12">
        <h2 className="mb-4 text-2xl font-semibold"><span className="font-mono text-accent">#</span> {t.projects.stack}</h2>
        <div className="flex flex-wrap gap-2" dir="ltr">
          {project.stack.map((s) => (
            <span key={s} className="rounded-md border border-accent/30 bg-accent/10 px-3 py-1.5 font-mono text-sm text-accent">{s}</span>
          ))}
        </div>
      </section>

      {project.links && project.links.length > 0 && (
        <section>
          <h2 className="mb-4 text-2xl font-semibold"><span className="font-mono text-accent">#</span> {t.projects.links}</h2>
          <div className="flex flex-wrap gap-3">
            {project.links.map((l) => (
              <a key={l.url} href={l.url} target="_blank" rel="noreferrer" className="rounded-lg border border-border px-4 py-2 transition-colors hover:border-accent hover:text-accent">
                {l.label} ↗
              </a>
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
