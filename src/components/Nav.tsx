"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionary";
import AccentToggle from "./AccentToggle";
import ThemeToggle from "./ThemeToggle";

/** The sections of the one-page site, in the order they appear. */
const SECTIONS = ["about", "experience", "projects", "skills", "cv", "contact"] as const;

export default function Nav({ lang, t }: { lang: Locale; t: Dictionary }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("");
  const onHome = pathname === `/${lang}`;
  const other: Locale = lang === "en" ? "ar" : "en";

  // Highlight the link of the section currently in view
  useEffect(() => {
    if (!onHome) return;
    const els = ["home", ...SECTIONS]
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      // A section counts as "active" when it crosses the upper middle of the screen
      { rootMargin: "-35% 0px -60% 0px" },
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [onHome]);

  // Switching language keeps you on the same section (or project page)
  const base = pathname.replace(/^\/(en|ar)(?=\/|$)/, `/${other}`) || `/${other}`;
  const switchHref = onHome && active && active !== "home" ? `${base}#${active}` : base;

  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-bg/75 backdrop-blur-md">
      <nav className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4">
        <Link href={`/${lang}#home`} className="font-mono text-lg font-bold" dir="ltr">
          <span className="text-accent">&gt;</span> lama<span className="text-accent">.</span>dev
        </Link>

        <div className="hidden items-center gap-6 lg:flex">
          {SECTIONS.map((id) => (
            <Link
              key={id}
              href={`/${lang}#${id}`}
              className={`text-sm transition-colors hover:text-accent ${active === id ? "text-accent" : "text-muted"}`}
            >
              {t.nav[id]}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <ThemeToggle label={t.theme.label} />
          <AccentToggle label={t.accent.label} />
          <Link
            href={switchHref}
            className="rounded-md border border-border px-3 py-1.5 text-sm text-fg transition-colors hover:border-accent hover:text-accent"
            lang={other}
          >
            {t.switchLang}
          </Link>
          <button
            className="rounded-md border border-border p-2 lg:hidden"
            onClick={() => setOpen((o) => !o)}
            aria-label="Menu"
            aria-expanded={open}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </nav>

      {open && (
        <div className="border-t border-border px-5 py-3 lg:hidden">
          {SECTIONS.map((id) => (
            <Link
              key={id}
              href={`/${lang}#${id}`}
              onClick={() => setOpen(false)}
              className={`block py-2 ${active === id ? "text-accent" : "text-muted"}`}
            >
              {t.nav[id]}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}
