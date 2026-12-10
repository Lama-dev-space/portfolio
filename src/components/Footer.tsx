import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionary";
import { profile } from "@/content/profile";
import SocialLinks from "./SocialLinks";

export default function Footer({ lang, t }: { lang: Locale; t: Dictionary }) {
  return (
    <footer className="border-t border-border/60">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 py-8 sm:flex-row">
        <p className="font-mono text-xs text-muted">
          {t.footer} <span className="text-accent">{profile.name[lang]}</span>
        </p>
        <SocialLinks />
      </div>
    </footer>
  );
}
