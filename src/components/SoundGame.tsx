"use client";

import Link from "next/link";
import { useState } from "react";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionary";

/** Bar heights in %: they trace a mountain ridge. */
const RIDGE = [
  18, 24, 31, 29, 38, 47, 58, 54, 66, 78, 88, 82, 71, 63, 55, 48, 52, 44, 37, 42,
  50, 61, 69, 80, 92, 100, 93, 84, 77, 66, 59, 63, 54, 46, 39, 34, 41, 33, 26, 20,
];
const FIRST_ODD = 29;

type State = "playing" | "missed" | "found";

/**
 * A small playable version of Lama's research: every bar moves in one rhythm
 * except one. Find the anomaly.
 */
export default function SoundGame({ lang, t }: { lang: Locale; t: Dictionary }) {
  const [odd, setOdd] = useState(FIRST_ODD);
  const [state, setState] = useState<State>("playing");

  const guess = (e: React.MouseEvent<HTMLDivElement>) => {
    if (state === "found") return;
    const box = e.currentTarget.getBoundingClientRect();
    const i = Math.floor(((e.clientX - box.left) / box.width) * RIDGE.length);
    // Bars are narrow, so a neighbouring bar counts too
    setState(Math.abs(i - odd) <= 1 ? "found" : "missed");
  };

  const again = () => {
    // Skip the edges, and never repeat the same bar
    let next = odd;
    while (next === odd) next = 3 + Math.floor(Math.random() * (RIDGE.length - 6));
    setOdd(next);
    setState("playing");
  };

  const button = "font-semibold text-accent underline underline-offset-4 hover:text-fg";

  return (
    <section aria-label={t.game.label}>
      <div
        dir="ltr"
        onClick={guess}
        className={`flex h-48 items-end sm:h-60 gap-[3px] border-b border-accent/40 ${state === "found" ? "" : "cursor-pointer"}`}
      >
        {RIDGE.map((height, i) => (
          <span
            key={i}
            className={`sound-bar ${i === odd ? "odd" : ""} ${i === odd && state === "found" ? "found" : ""}`}
            style={{ height: `${height}%`, animationDelay: `${-i * 0.12}s` }}
          />
        ))}
      </div>
      <div className="mt-4 flex min-h-24 flex-wrap content-start items-baseline gap-x-5 font-mono text-sm leading-relaxed gap-y-2">
        <p aria-live="polite" className="w-full">{t.game[state]}</p>
        {state === "found" ? (
          <>
            <Link href={`/${lang}/projects/anomalous-sound-detection`} className={button}>{t.game.research}</Link>
            <button onClick={again} className={button}>{t.game.again}</button>
          </>
        ) : (
          <button onClick={() => setState("found")} className={button}>{t.game.reveal}</button>
        )}
      </div>
    </section>
  );
}
