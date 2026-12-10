import type { T } from "@/i18n/config";

/** Your CV. The /cv page and the home page are built from this file. */

export type Experience = {
  role: T;
  org: T;
  period: T;
  location: T;
  points: T[];
};

export const experience: Experience[] = [
  {
    role: { en: "Research Assistant", ar: "مساعدة باحث" },
    org: {
      en: "AIST Research Center, University of Tabuk",
      ar: "مركز أبحاث AIST، جامعة تبوك",
    },
    period: { en: "Sep 2025 – Present", ar: "سبتمبر 2025 – الآن" },
    location: { en: "Tabuk, KSA", ar: "تبوك، السعودية" },
    points: [
      {
        en: "Developed a Python web application that replaced the team's terminal-based workflow for audio recording sessions.",
        ar: "طوّرت تطبيق ويب بلغة Python حلّ محل سير العمل عبر سطر الأوامر في جلسات تسجيل الصوت للفريق.",
      },
      {
        en: "Assisted in collecting and organizing audio datasets used for model development and evaluation.",
        ar: "ساهمت في جمع وتنظيم مجموعات بيانات صوتية تُستخدم في تطوير النماذج وتقييمها.",
      },
      {
        en: "Trained and fine-tuned MobileNetV2 and autoencoder models in PyTorch for anomalous sound detection, using the public DCASE dataset and the team's in-house data.",
        ar: "درّبت وضبطت نماذج MobileNetV2 والمشفّرات التلقائية (Autoencoders) باستخدام PyTorch لاكتشاف الأصوات الشاذة، باستخدام مجموعة بيانات DCASE العامة وبيانات الفريق الداخلية.",
      },
      {
        en: "Maintained project documentation on GitLab, including the project wiki, issue tracking, and version control.",
        ar: "أدرت توثيق المشروع على GitLab، بما في ذلك الويكي وتتبع المهام وإدارة الإصدارات.",
      },
      {
        en: "Co-authored a systematic literature review on Anomalous Sound Detection (submitted for publication).",
        ar: "شاركت في تأليف مراجعة منهجية للأدبيات حول اكتشاف الأصوات الشاذة (مقدّمة للنشر).",
      },
    ],
  },
  {
    role: { en: "Collaborative Trainee", ar: "متدربة تعاونية" },
    org: {
      en: "Deanship of Information Technology, University of Tabuk",
      ar: "عمادة تقنية المعلومات، جامعة تبوك",
    },
    period: { en: "Feb 2025 – May 2025", ar: "فبراير 2025 – مايو 2025" },
    location: { en: "Tabuk, KSA", ar: "تبوك، السعودية" },
    points: [
      {
        en: "Contributed to a team project developing an AI-based school safety system that detects hazardous behavior in surveillance video and images.",
        ar: "شاركت في مشروع جماعي لتطوير نظام أمان مدرسي قائم على الذكاء الاصطناعي يكتشف السلوكيات الخطرة في مقاطع وصور المراقبة.",
      },
      {
        en: "Trained object detection models in Python and PyTorch, using Pandas for data preparation.",
        ar: "درّبت نماذج اكتشاف الأجسام باستخدام Python وPyTorch، واستخدمت Pandas لتجهيز البيانات.",
      },
    ],
  },
];

export const education = {
  degree: { en: "Bachelor of Science, Computer Science", ar: "بكالوريوس علوم الحاسب" } satisfies T,
  school: { en: "University of Tabuk", ar: "جامعة تبوك" } satisfies T,
  period: { en: "2021 – 2025", ar: "2021 – 2025" } satisfies T,
  gpa: "4.75 / 5.00",
};

export const certificates: T[] = [
  { en: "Introduction to Relational Databases (RDBMS) – IBM", ar: "مقدمة في قواعد البيانات العلائقية (RDBMS) – IBM" },
  { en: "Introduction to Android Mobile Application Development – Meta", ar: "مقدمة في تطوير تطبيقات أندرويد – Meta" },
  { en: "Intermediate Object-Oriented Programming with Java – Coursera", ar: "البرمجة كائنية التوجه بلغة Java (مستوى متوسط) – Coursera" },
  { en: "Data Analysis with Python", ar: "تحليل البيانات باستخدام Python" },
];

export const skills: { group: T; items: string[] }[] = [
  { group: { en: "Programming", ar: "البرمجة" }, items: ["Python", "JavaScript", "HTML", "CSS"] },
  { group: { en: "AI / ML", ar: "الذكاء الاصطناعي" }, items: ["PyTorch", "MobileNetV2", "Autoencoders", "Object Detection"] },
  { group: { en: "Data", ar: "البيانات" }, items: ["Pandas", "Data Collection & Cleaning", "Dataset Preparation"] },
  { group: { en: "Web Development", ar: "تطوير الويب" }, items: ["React", "Next.js", "Node.js", "PostgreSQL", "Clerk"] },
  { group: { en: "Tools", ar: "الأدوات" }, items: ["Git", "GitLab", "Jupyter Notebook", "VS Code"] },
];

export const spokenLanguages: T[] = [
  { en: "Arabic (native)", ar: "العربية (اللغة الأم)" },
  { en: "English", ar: "الإنجليزية" },
];
