import type { Metadata } from "next";
import Script from "next/script";
import { notFound } from "next/navigation";
import { IBM_Plex_Sans_Arabic, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import "../globals.css";
import { dir, isLocale, locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionary";
import { profile } from "@/content/profile";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

const display = Space_Grotesk({ subsets: ["latin"], variable: "--font-display" });
const code = JetBrains_Mono({ subsets: ["latin"], variable: "--font-code" });
const arabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-arabic",
});

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const name = profile.name[lang];
  return {
    title: { default: `${name} — ${profile.title[lang]}`, template: `%s · ${name}` },
    description: profile.tagline[lang],
    alternates: { languages: { en: "/en", ar: "/ar" } },
  };
}

/** Applies the saved theme and accent before the page paints, so it never flickers. */
const themeScript = `try{var d=document.documentElement,a=localStorage.getItem("accent"),t=localStorage.getItem("theme");if(a)d.dataset.accent=a;if(t)d.dataset.theme=t}catch(e){}`;

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = getDictionary(lang);

  return (
    <html
      lang={lang}
      dir={dir(lang)}
      suppressHydrationWarning
      className={`${display.variable} ${code.variable} ${arabic.variable} antialiased`}
    >
      <body className="relative min-h-screen flex flex-col">
        <div aria-hidden className="bg-grid pointer-events-none fixed inset-x-0 top-0 h-[80vh] -z-10" />
        <Nav lang={lang} t={t} />
        <main className="flex-1">{children}</main>
        <Footer lang={lang} t={t} />
        <Script id="theme" strategy="beforeInteractive">{themeScript}</Script>
      </body>
    </html>
  );
}
