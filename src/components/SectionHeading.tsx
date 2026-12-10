/** A heading like "01. about ───────" */
export default function SectionHeading({ index, children }: { index: string; children: React.ReactNode }) {
  return (
    <h2 className="mb-10 flex items-center gap-4 text-2xl font-bold sm:text-3xl">
      <span className="font-mono text-base text-accent">{index}.</span>
      <span>{children}</span>
      <span aria-hidden className="h-px flex-1 bg-linear-to-r from-border to-transparent rtl:bg-linear-to-l" />
    </h2>
  );
}
