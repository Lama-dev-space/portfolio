import type { T } from "@/i18n/config";

/**
 * ─── HOW TO ADD A PROJECT ───────────────────────────────────────────
 * 1. Copy one of the objects in the `projects` list below.
 * 2. Give it a new, unique `slug` (used in the URL: /en/projects/<slug>).
 * 3. Pick a `category` from the `categories` list (or add a new category).
 * 4. Fill in the English (en) and Arabic (ar) text.
 * 5. Projects appear in the order they are listed here.
 * That's it — the cards, filters and project page are generated for you.
 * ────────────────────────────────────────────────────────────────────
 */

export const categories = [
  { id: "ml", label: { en: "Machine Learning", ar: "تعلّم الآلة" } },
  { id: "data", label: { en: "Data Analysis", ar: "تحليل البيانات" } },
  { id: "web", label: { en: "Web Development", ar: "تطوير الويب" } },
] as const satisfies { id: string; label: T }[];

export type CategoryId = (typeof categories)[number]["id"];

export type Project = {
  slug: string;
  category: CategoryId;
  year: string;
  featured?: boolean;
  title: T;
  summary: T;
  role: T;
  team?: T;
  overview: T[];
  contributions: T[];
  stack: string[];
  links?: { label: string; url: string }[];
};

export const projects: Project[] = [
  {
    slug: "muain",
    category: "web",
    year: "2024",
    featured: true,
    title: { en: "MUAIN — Workflow Automation Platform", ar: "مُعين — منصة أتمتة سير العمل" },
    summary: {
      en: "A Zapier-style SaaS platform with Arabic support that lets users connect services and automate repetitive tasks.",
      ar: "منصة SaaS شبيهة بـ Zapier تدعم اللغة العربية، تتيح للمستخدمين ربط الخدمات وأتمتة المهام المتكررة.",
    },
    role: { en: "Full-stack developer · Graduation project", ar: "مطوّرة متكاملة · مشروع التخرج" },
    team: { en: "Team of 5", ar: "فريق من 5" },
    overview: [
      {
        en: "MUAIN is our graduation project: a workflow automation platform in the spirit of Zapier, built with Arabic-speaking users in mind. Users connect the services they already use and define workflows that run repetitive tasks for them.",
        ar: "مُعين هو مشروع تخرجنا: منصة لأتمتة سير العمل على غرار Zapier، صُممت مع مراعاة المستخدمين الناطقين بالعربية. يربط المستخدمون الخدمات التي يستخدمونها ويحددون سير عمل ينفّذ المهام المتكررة نيابة عنهم.",
      },
    ],
    contributions: [
      { en: "Contributed to both the frontend (Next.js/React) and the backend (Node.js, PostgreSQL).", ar: "شاركت في تطوير الواجهة الأمامية (Next.js/React) والخلفية (Node.js وPostgreSQL)." },
      { en: "Worked on user authentication with Clerk.", ar: "عملت على مصادقة المستخدمين باستخدام Clerk." },
      { en: "Built third-party API integrations that power user-defined workflows.", ar: "بنيت تكاملات مع واجهات برمجية خارجية تُشغّل سير العمل الذي يحدده المستخدم." },
    ],
    stack: ["Next.js", "React", "Node.js", "PostgreSQL", "Clerk"],
  },
  {
    slug: "anomalous-sound-detection",
    category: "ml",
    year: "2025",
    featured: true,
    title: { en: "Anomalous Sound Detection", ar: "اكتشاف الأصوات الشاذة" },
    summary: {
      en: "Training MobileNetV2 and autoencoder models in PyTorch to detect abnormal machine sounds, as part of university research.",
      ar: "تدريب نماذج MobileNetV2 والمشفّرات التلقائية باستخدام PyTorch لاكتشاف أصوات الآلات غير الطبيعية، ضمن بحث جامعي.",
    },
    role: { en: "Research Assistant · AIST Research Center", ar: "مساعدة باحث · مركز أبحاث AIST" },
    overview: [
      {
        en: "Anomalous sound detection asks a model to notice when a machine sounds 'wrong' — often after learning only from normal sounds. This research explores deep-learning approaches to the problem using the public DCASE dataset and data recorded by our team.",
        ar: "يهدف اكتشاف الأصوات الشاذة إلى أن يلاحظ النموذج متى يصدر عن الآلة صوت غير طبيعي — غالبًا بعد التعلم من الأصوات الطبيعية فقط. يستكشف هذا البحث أساليب التعلم العميق لهذه المشكلة باستخدام مجموعة بيانات DCASE العامة وبيانات سجّلها فريقنا.",
      },
    ],
    contributions: [
      { en: "Trained and fine-tuned MobileNetV2 and autoencoder models in PyTorch.", ar: "درّبت وضبطت نماذج MobileNetV2 والمشفّرات التلقائية باستخدام PyTorch." },
      { en: "Helped collect and organize the team's in-house audio dataset.", ar: "ساهمت في جمع وتنظيم مجموعة البيانات الصوتية الخاصة بالفريق." },
      { en: "Co-authored a systematic literature review on anomalous sound detection (submitted for publication).", ar: "شاركت في تأليف مراجعة منهجية للأدبيات حول اكتشاف الأصوات الشاذة (مقدّمة للنشر)." },
    ],
    stack: ["Python", "PyTorch", "MobileNetV2", "Autoencoders", "DCASE"],
  },
  {
    slug: "school-safety-detection",
    category: "ml",
    year: "2025",
    featured: true,
    title: { en: "AI School Safety System", ar: "نظام الأمان المدرسي بالذكاء الاصطناعي" },
    summary: {
      en: "Object detection models that spot hazardous behavior in school surveillance video and images.",
      ar: "نماذج لاكتشاف الأجسام ترصد السلوكيات الخطرة في مقاطع وصور المراقبة المدرسية.",
    },
    role: { en: "ML trainee · Deanship of IT", ar: "متدربة تعلّم آلة · عمادة تقنية المعلومات" },
    team: { en: "Team project", ar: "مشروع جماعي" },
    overview: [
      {
        en: "A team project at the University of Tabuk's Deanship of IT to build an AI-based safety system for schools, detecting hazardous behavior in surveillance footage.",
        ar: "مشروع جماعي في عمادة تقنية المعلومات بجامعة تبوك لبناء نظام أمان مدرسي قائم على الذكاء الاصطناعي يرصد السلوكيات الخطرة في مقاطع المراقبة.",
      },
    ],
    contributions: [
      { en: "Trained object detection models in Python and PyTorch.", ar: "درّبت نماذج اكتشاف الأجسام باستخدام Python وPyTorch." },
      { en: "Prepared and cleaned training data with Pandas.", ar: "جهّزت بيانات التدريب ونظّفتها باستخدام Pandas." },
    ],
    stack: ["Python", "PyTorch", "Object Detection", "Pandas"],
  },
  {
    slug: "audio-recording-app",
    category: "web",
    year: "2025",
    title: { en: "Audio Recording Session App", ar: "تطبيق جلسات التسجيل الصوتي" },
    summary: {
      en: "A Python web app that replaced my research team's terminal-based workflow for recording audio sessions.",
      ar: "تطبيق ويب بلغة Python حلّ محل سير العمل عبر سطر الأوامر لدى فريقي البحثي في تسجيل الجلسات الصوتية.",
    },
    role: { en: "Developer · AIST Research Center", ar: "مطوّرة · مركز أبحاث AIST" },
    overview: [
      {
        en: "Recording sessions for our audio dataset used to run from the terminal, which was slow and error-prone. I built a simple web interface so anyone on the team could run a session without touching the command line.",
        ar: "كانت جلسات التسجيل لمجموعة بياناتنا الصوتية تُدار من سطر الأوامر، مما جعلها بطيئة وعرضة للأخطاء. بنيت واجهة ويب بسيطة تمكّن أي عضو في الفريق من إدارة الجلسة دون استخدام سطر الأوامر.",
      },
    ],
    contributions: [
      { en: "Designed and built the web application in Python.", ar: "صممت وبنيت تطبيق الويب بلغة Python." },
      { en: "Replaced a manual terminal workflow with a guided interface for the team.", ar: "استبدلت سير العمل اليدوي عبر سطر الأوامر بواجهة موجّهة للفريق." },
    ],
    stack: ["Python", "Web app", "Audio"],
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
