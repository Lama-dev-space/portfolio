"use client";

import { useState } from "react";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionary";
import { categories, projects } from "@/content/projects";
import ProjectCard, { ComingSoonCard } from "./ProjectCard";

export default function ProjectFilter({ lang, t }: { lang: Locale; t: Dictionary }) {
  const [active, setActive] = useState<string>("all");
  const shown = active === "all" ? projects : projects.filter((p) => p.category === active);
  // Fields with no projects yet get a "coming soon" card
  const empty = categories.filter(
    (c) => (active === "all" || active === c.id) && !projects.some((p) => p.category === c.id),
  );

  const tabs = [{ id: "all", label: t.projects.all }, ...categories.map((c) => ({ id: c.id, label: c.label[lang] }))];

  return (
    <>
      <div className="mb-10 flex flex-wrap gap-2" role="tablist">
        {tabs.map((tab) => {
          const count = tab.id === "all" ? projects.length : projects.filter((p) => p.category === tab.id).length;
          const on = active === tab.id;
          return (
            <button
              key={tab.id}
              role="tab"
              aria-selected={on}
              onClick={() => setActive(tab.id)}
              className={`rounded-full border px-4 py-2 text-sm transition-colors ${
                on ? "border-accent bg-accent text-bg font-semibold" : "border-border text-muted hover:border-accent/50 hover:text-fg"
              }`}
            >
              {tab.label} <span className="font-mono text-xs opacity-70">{count}</span>
            </button>
          );
        })}
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((p) => (
          <ProjectCard key={p.slug} project={p} lang={lang} t={t} />
        ))}
        {empty.map((c) => (
          <ComingSoonCard key={c.id} categoryId={c.id} lang={lang} t={t} />
        ))}
      </div>
    </>
  );
}
