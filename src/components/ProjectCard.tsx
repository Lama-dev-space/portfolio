import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionary";
import { categories, type Project } from "@/content/projects";

export const categoryIcon: Record<string, string> = { ml: "◈", data: "▤", web: "</>" };

export default function ProjectCard({ project, lang, t }: { project: Project; lang: Locale; t: Dictionary }) {
  const category = categories.find((c) => c.id === project.category);
  return (
    <Link
      href={`/${lang}/projects/${project.slug}`}
      className="card card-hover group flex h-full flex-col p-6"
    >
      <div className="mb-5 flex items-center justify-between font-mono text-xs">
        <span className="rounded-full border border-accent/30 bg-accent/10 px-2.5 py-1 text-accent">
          <span dir="ltr">{categoryIcon[project.category]}</span> {category?.label[lang]}
        </span>
        <span className="text-muted">{project.year}</span>
      </div>
      <h3 className="mb-2 text-lg font-semibold transition-colors group-hover:text-accent">
        {project.title[lang]}
      </h3>
      <p className="mb-6 flex-1 text-sm leading-relaxed text-muted">{project.summary[lang]}</p>
      <div className="flex flex-wrap gap-2" dir="ltr">
        {project.stack.slice(0, 4).map((s) => (
          <span key={s} className="font-mono text-xs text-muted/80">
            #{s.toLowerCase().replace(/\s+/g, "-")}
          </span>
        ))}
      </div>
      <span className="mt-5 font-mono text-xs text-accent">
        {t.projects.viewProject} <span className="inline-block transition-transform group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1">→</span>
      </span>
    </Link>
  );
}

/** Placeholder card for a field that has no projects yet. */
export function ComingSoonCard({ categoryId, lang, t }: { categoryId: string; lang: Locale; t: Dictionary }) {
  const category = categories.find((c) => c.id === categoryId);
  return (
    <div className="flex h-full min-h-[240px] flex-col items-center justify-center rounded-[0.875rem] border border-dashed border-border p-6 text-center">
      <span className="mb-3 font-mono text-2xl text-accent/60" dir="ltr">{categoryIcon[categoryId]}</span>
      <p className="font-semibold">{category?.label[lang]}</p>
      <p className="mt-1 font-mono text-xs text-accent">{t.projects.comingSoon}</p>
      <p className="mt-3 max-w-[220px] text-sm text-muted">{t.projects.comingSoonText}</p>
    </div>
  );
}
