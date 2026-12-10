"use client";

/** Swaps the site's accent color between green and pink and remembers the choice. */
export default function AccentToggle({ label }: { label: string }) {
  const toggle = () => {
    const root = document.documentElement;
    const next = root.dataset.accent === "pink" ? "green" : "pink";
    root.dataset.accent = next;
    try {
      localStorage.setItem("accent", next);
    } catch {}
  };

  return (
    <button
      onClick={toggle}
      aria-label={label}
      title={label}
      className="group flex h-9 w-9 items-center justify-center rounded-md border border-border transition-colors hover:border-accent"
    >
      <span className="relative block h-4 w-4 overflow-hidden rounded-full ring-1 ring-border">
        <span className="absolute inset-y-0 start-0 w-1/2 bg-[#3dff9a]" />
        <span className="absolute inset-y-0 end-0 w-1/2 bg-[#ff5fb4]" />
      </span>
    </button>
  );
}
