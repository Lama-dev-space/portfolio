"use client";

/**
 * Runs a script while the browser reads the page, before anything is painted.
 * On the client the type changes to text/plain so React doesn't warn about it.
 */
export default function InlineScript({ html }: { html: string }) {
  return (
    <script
      type={typeof window === "undefined" ? "text/javascript" : "text/plain"}
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
