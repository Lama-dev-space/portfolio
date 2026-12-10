"use client";

import { useEffect, useState } from "react";

type Line = { cmd: string; out: string };

/** A small terminal window that types out commands one by one. */
export default function Terminal({ lines }: { lines: Line[] }) {
  const [step, setStep] = useState(0); // index of the line being typed
  const [chars, setChars] = useState(0); // characters typed in that line

  useEffect(() => {
    if (step >= lines.length) return;
    // Visitors who prefer less motion see the text appear instantly
    const instant = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const cmd = lines[step].cmd;
    const id = setTimeout(
      () => {
        if (chars < cmd.length) setChars((c) => c + 1);
        else {
          setStep((s) => s + 1);
          setChars(0);
        }
      },
      instant ? 0 : chars < cmd.length ? 55 + Math.random() * 60 : 450,
    );
    return () => clearTimeout(id);
  }, [step, chars, lines]);

  return (
    <div dir="ltr" className="card glow-box overflow-hidden text-start font-mono text-sm">
      <div className="flex items-center gap-2 border-b border-border bg-surface-2 px-4 py-2.5">
        <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
        <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
        <span className="h-3 w-3 rounded-full bg-[#28c840]" />
        <span className="ms-3 text-xs text-muted">~/lama — zsh</span>
      </div>
      <div className="min-h-[200px] space-y-3 p-5">
        {lines.map((line, i) => {
          if (i > step) return null;
          const typing = i === step;
          return (
            <div key={i}>
              <p>
                <span className="text-accent">❯</span>{" "}
                <span className={typing ? "cursor" : ""}>
                  {typing ? line.cmd.slice(0, chars) : line.cmd}
                </span>
              </p>
              {!typing && <p className="mt-1 text-muted">{line.out}</p>}
            </div>
          );
        })}
        {step >= lines.length && (
          <p>
            <span className="text-accent">❯</span> <span className="cursor" />
          </p>
        )}
      </div>
    </div>
  );
}
