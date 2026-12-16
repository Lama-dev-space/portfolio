"use client";

/** Switches the sky between blue and pink and remembers the choice. */
export default function AccentToggle({ label }: { label: string }) {
  const toggle = () => {
    const root = document.documentElement;
    const next = root.dataset.accent === "pink" ? "blue" : "pink";
    root.classList.add("theme-fade");
    root.dataset.accent = next;
    setTimeout(() => root.classList.remove("theme-fade"), 450);
    try {
      localStorage.setItem("accent", next);
    } catch {}
  };

  return (
    <button
      onClick={toggle}
      aria-label={label}
      title={label}
      className="flex h-9 w-9 items-center justify-center rounded-md transition-transform hover:scale-110"
    >
      <span className="flex h-5 w-5 overflow-hidden rounded-full">
        <span className="w-1/2 bg-[#6fb1f5]" />
        <span className="w-1/2 bg-[#f58ab9]" />
      </span>
    </button>
  );
}
