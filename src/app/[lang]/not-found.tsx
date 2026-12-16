import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-xl flex-col items-center gap-4 px-5 py-32 text-center">
      <h1 className="text-4xl font-semibold">This page doesn&apos;t exist</h1>
      <p className="text-xl text-muted" lang="ar" dir="rtl">هذه الصفحة غير موجودة</p>
      <Link href="/" className="mt-4 rounded-full bg-accent px-6 py-3 font-semibold text-bg">
        Home / الرئيسية
      </Link>
    </div>
  );
}
