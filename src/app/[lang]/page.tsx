import { notFound } from "next/navigation";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionary";
import { profile } from "@/content/profile";
import { certificates, education, experience, skills, spokenLanguages } from "@/content/cv";
import Terminal from "@/components/Terminal";
import SectionHeading from "@/components/SectionHeading";
import ProjectFilter from "@/components/ProjectFilter";
import SocialLinks from "@/components/SocialLinks";

/** The whole site is this one page. Each <section id="…"> is a stop in the top bar. */
export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = getDictionary(lang);

  return (
    <div className="mx-auto max-w-6xl px-5">
      {/* ── Hero ── */}
      <section id="home" className="grid min-h-[calc(100vh-72px)] scroll-mt-24 items-center gap-12 py-16 lg:grid-cols-[1.15fr_1fr]">
        <div className="fade-up">
          <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1 font-mono text-xs text-muted">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
            </span>
            {t.hero.available}
          </p>
          <p className="mb-3 font-mono text-accent">{t.hero.greeting}</p>
          <h1 className="mb-4 text-5xl font-bold tracking-tight sm:text-7xl">{profile.name[lang]}</h1>
          <h2 className="glow mb-6 text-3xl font-semibold text-accent sm:text-4xl">{profile.title[lang]}</h2>
          <p className="mb-10 max-w-xl text-lg leading-relaxed text-muted">{profile.tagline[lang]}</p>
          <div className="flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="rounded-lg bg-accent px-6 py-3 font-semibold text-bg transition hover:brightness-110"
            >
              {t.hero.cta}
            </a>
            <a
              href={profile.cvPdf}
              download
              className="rounded-lg border border-accent/50 px-6 py-3 font-semibold text-accent transition hover:bg-accent/10"
            >
              {t.hero.cv}
            </a>
            <SocialLinks />
          </div>
        </div>
        <div className="fade-up [animation-delay:200ms]">
          <Terminal lines={profile.terminal.map((l) => ({ cmd: l.cmd, out: l.out[lang] }))} />
        </div>
      </section>

      {/* ── About ── */}
      <section id="about" className="scroll-mt-24 py-20">
        <SectionHeading index="01">{t.sections.about}</SectionHeading>
        <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr]">
          <div className="space-y-5 text-lg leading-relaxed text-muted">
            {profile.about.map((p, i) => (
              <p key={i}>{p[lang]}</p>
            ))}
          </div>
          <div className="card p-6 font-mono text-sm">
            <p className="mb-4 text-xs text-muted" dir="ltr">{"// quick facts"}</p>
            <dl className="space-y-3">
              {[
                ["📍", profile.location[lang]],
                ["🎓", lang === "en" ? "BSc Computer Science · GPA 4.75/5" : "بكالوريوس علوم الحاسب · المعدل 4.75/5"],
                ["🔬", experience[0].role[lang] + " · AIST"],
                ["🗣️", lang === "en" ? "Arabic · English" : "العربية · الإنجليزية"],
              ].map(([icon, text]) => (
                <div key={icon} className="flex gap-3">
                  <dt aria-hidden>{icon}</dt>
                  <dd>{text}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* ── Experience ── */}
      <section id="experience" className="scroll-mt-24 py-20">
        <SectionHeading index="02">{t.sections.experience}</SectionHeading>
        <ol className="relative space-y-12 border-s border-border ps-8">
          {experience.map((job) => (
            <li key={job.org.en} className="relative">
              <span className="absolute -start-[37px] top-1.5 h-3 w-3 rounded-full border-2 border-accent bg-bg" />
              <p className="mb-1 font-mono text-xs text-accent">
                {job.period[lang]} · <span className="text-muted">{job.location[lang]}</span>
              </p>
              <h3 className="text-xl font-semibold">
                {job.role[lang]} <span className="text-muted">· {job.org[lang]}</span>
              </h3>
              <ul className="mt-3 space-y-2 text-muted">
                {job.points.map((pt) => (
                  <li key={pt.en} className="flex gap-3">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent/70" />
                    <span>{pt[lang]}</span>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </section>

      {/* ── Projects ── */}
      <section id="projects" className="scroll-mt-24 py-20">
        <SectionHeading index="03">{t.sections.projects}</SectionHeading>
        <p className="-mt-4 mb-8 max-w-2xl text-lg text-muted">{t.projects.intro}</p>
        <ProjectFilter lang={lang} t={t} />
      </section>

      {/* ── Skills ── */}
      <section id="skills" className="scroll-mt-24 py-20">
        <SectionHeading index="04">{t.sections.skills}</SectionHeading>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((s) => (
            <div key={s.group.en} className="card p-6">
              <h3 className="mb-4 font-mono text-sm text-accent">{s.group[lang]}</h3>
              <div className="flex flex-wrap gap-2" dir="ltr">
                {s.items.map((item) => (
                  <span key={item} className="rounded-md border border-border bg-surface-2 px-2.5 py-1 text-sm">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── CV: education, certificates, languages ── */}
      <section id="cv" className="scroll-mt-24 py-20">
        <SectionHeading index="05">{t.sections.cv}</SectionHeading>
        <div className="grid gap-5 lg:grid-cols-3">
          <div className="card p-6">
            <h3 className="mb-4 font-mono text-sm text-accent">{t.cv.education}</h3>
            <p className="font-semibold">{education.degree[lang]}</p>
            <p className="text-muted">{education.school[lang]}</p>
            <p className="mt-3 font-mono text-xs text-muted">{education.period[lang]}</p>
            <p className="mt-4 text-sm">
              {t.cv.gpa} <span className="font-mono text-lg font-bold text-accent" dir="ltr">{education.gpa}</span>
            </p>
          </div>
          <div className="card p-6">
            <h3 className="mb-4 font-mono text-sm text-accent">{t.cv.certificates}</h3>
            <ul className="space-y-3 text-sm text-muted">
              {certificates.map((c) => (
                <li key={c.en} className="flex gap-3"><span className="text-accent">▹</span><span>{c[lang]}</span></li>
              ))}
            </ul>
          </div>
          <div className="card flex flex-col p-6">
            <h3 className="mb-4 font-mono text-sm text-accent">{t.cv.languages}</h3>
            <ul className="space-y-2 text-muted">
              {spokenLanguages.map((l) => <li key={l.en}>{l[lang]}</li>)}
            </ul>
            <a
              href={profile.cvPdf}
              download
              className="mt-auto inline-flex items-center justify-center gap-2 rounded-lg bg-accent px-5 py-3 pt-3 font-semibold text-bg transition hover:brightness-110 max-lg:mt-6"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M12 3v12m0 0-5-5m5 5 5-5M4 21h16" /></svg>
              {t.cv.download}
            </a>
          </div>
        </div>
      </section>

      {/* ── Contact ── */}
      <section id="contact" className="scroll-mt-24 py-24 text-center">
        <p className="mb-3 font-mono text-accent">06. {t.sections.contact}</p>
        <h2 className="mb-6 text-4xl font-bold sm:text-5xl">
          {lang === "en" ? "Let's build something." : "لنبنِ شيئًا معًا."}
        </h2>
        <p className="mx-auto mb-10 max-w-xl text-lg text-muted">{t.contact.text}</p>
        <a
          href={`mailto:${profile.email}`}
          className="glow-box inline-block rounded-lg border border-accent px-8 py-4 font-mono text-accent transition hover:bg-accent/10"
        >
          {t.contact.email}
        </a>
      </section>
    </div>
  );
}
