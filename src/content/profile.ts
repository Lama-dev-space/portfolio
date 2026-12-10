import type { T } from "@/i18n/config";

/**
 * Who you are. Edit this file to change your name, title, bio and links.
 * Every text has an English (en) and Arabic (ar) version.
 */
export const profile = {
  name: { en: "Lama Alamri", ar: "لمى العمري" } satisfies T,
  fullName: { en: "Lama Sultan Alamri", ar: "لمى سلطان العمري" } satisfies T,
  title: { en: "Software Developer", ar: "مطوّرة برمجيات" } satisfies T,
  tagline: {
    en: "I build web apps and machine-learning tools — from training models in PyTorch to shipping full-stack products in Next.js.",
    ar: "أبني تطبيقات الويب وأدوات تعلّم الآلة — من تدريب النماذج باستخدام PyTorch إلى إطلاق منتجات متكاملة بـ Next.js.",
  } satisfies T,
  location: { en: "Tabuk, Saudi Arabia", ar: "تبوك، المملكة العربية السعودية" } satisfies T,
  about: [
    {
      en: "I'm a Computer Science graduate from the University of Tabuk and a Research Assistant at the AIST Research Center, where I work on machine learning for audio anomaly detection.",
      ar: "تخرجت في علوم الحاسب من جامعة تبوك، وأعمل مساعدة باحث في مركز أبحاث AIST حيث أعمل على تعلّم الآلة لاكتشاف الأصوات الشاذة.",
    },
    {
      en: "My work moves between two worlds: training and fine-tuning models in PyTorch, and building the software around them — web apps, internal tools and full-stack products. I enjoy turning messy workflows into tools people actually like using.",
      ar: "يتنقل عملي بين عالمين: تدريب النماذج وضبطها باستخدام PyTorch، وبناء البرمجيات المحيطة بها — تطبيقات الويب والأدوات الداخلية والمنتجات المتكاملة. أستمتع بتحويل سير العمل المعقد إلى أدوات يحب الناس استخدامها.",
    },
  ] satisfies T[],
  /** The terminal lines shown on the home page. */
  terminal: [
    { cmd: "whoami", out: { en: "lama — software developer", ar: "lama — software developer" } },
    { cmd: "cat focus.txt", out: { en: "web · machine learning · data", ar: "web · machine learning · data" } },
    { cmd: "git log --oneline -1", out: { en: "a1b2c3d  start building my portfolio", ar: "a1b2c3d  start building my portfolio" } },
  ] as { cmd: string; out: T }[],
  email: "lamasultan1100@gmail.com",
  links: {
    linkedin: "https://www.linkedin.com/in/lama-alamri-b96057293",
    // Fill this in once your GitHub profile is ready, e.g. "https://github.com/your-username"
    github: "",
  },
  cvPdf: "/cv/Lama_Alamri_CV.pdf",
};
