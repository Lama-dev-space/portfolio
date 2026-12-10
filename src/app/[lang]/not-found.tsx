import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-xl flex-col items-center px-5 py-32 text-center font-mono">
      <p className="glow mb-4 text-6xl font-bold text-accent">404</p>
      <p className="mb-8 text-muted">
        <span className="text-accent">❯</span> cd page: no such file or directory
      </p>
      <Link href="/" className="rounded-lg border border-accent px-5 py-2.5 text-accent hover:bg-accent/10">
        cd ~
      </Link>
    </div>
  );
}
