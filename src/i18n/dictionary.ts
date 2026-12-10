import type { Locale } from "./config";

/** Interface text (buttons, headings, labels) in both languages. */
const en = {
  nav: { about: "About", experience: "Experience", projects: "Projects", skills: "Skills", cv: "CV", contact: "Contact" },
  switchLang: "العربية",
  accent: { label: "Switch accent color", green: "green", pink: "pink" },
  theme: { label: "Switch light / dark mode" },
  hero: {
    greeting: "Hi, I'm",
    cta: "View my work",
    cv: "Download CV",
    available: "Open to entry-level roles",
  },
  sections: {
    about: "about",
    experience: "experience",
    projects: "projects",
    skills: "skills",
    cv: "education & cv",
    contact: "contact",
  },
  projects: {
    title: "Projects",
    intro:
      "Things I've built and worked on across machine learning, data and the web.",
    all: "All",
    viewAll: "All projects",
    viewProject: "Read more",
    comingSoon: "Coming soon",
    comingSoonText: "A new project in this field is on the way.",
    empty: "Nothing here yet — check back soon.",
    back: "Back to projects",
    overview: "Overview",
    contributions: "What I did",
    stack: "Tech stack",
    links: "Links",
    role: "Role",
    year: "Year",
    team: "Team",
  },
  cv: {
    title: "Curriculum Vitae",
    download: "Download PDF",
    profile: "Profile",
    experience: "Experience",
    projects: "Projects",
    education: "Education",
    certificates: "Certificates",
    skills: "Technical skills",
    languages: "Languages",
    gpa: "GPA",
  },
  contact: {
    text: "I'm looking for my next role in software, data or AI. If you have an opportunity or just want to talk tech, my inbox is open.",
    email: "Say hello",
  },
  footer: "Designed & built by",
};

const ar: typeof en = {
  nav: { about: "نبذة", experience: "الخبرات", projects: "المشاريع", skills: "المهارات", cv: "السيرة الذاتية", contact: "تواصل" },
  switchLang: "English",
  accent: { label: "تغيير لون الواجهة", green: "أخضر", pink: "وردي" },
  theme: { label: "التبديل بين الوضع الفاتح والداكن" },
  hero: {
    greeting: "مرحبًا، أنا",
    cta: "شاهد أعمالي",
    cv: "تحميل السيرة الذاتية",
    available: "متاحة لفرص العمل للمبتدئين",
  },
  sections: {
    about: "نبذة",
    experience: "الخبرات",
    projects: "المشاريع",
    skills: "المهارات",
    cv: "التعليم والسيرة الذاتية",
    contact: "تواصل",
  },
  projects: {
    title: "المشاريع",
    intro: "أعمال بنيتها وشاركت فيها في تعلّم الآلة وتحليل البيانات وتطوير الويب.",
    all: "الكل",
    viewAll: "كل المشاريع",
    viewProject: "اقرأ المزيد",
    comingSoon: "قريبًا",
    comingSoonText: "مشروع جديد في هذا المجال قيد العمل.",
    empty: "لا يوجد شيء هنا بعد — تابعني قريبًا.",
    back: "العودة إلى المشاريع",
    overview: "نظرة عامة",
    contributions: "ما قمت به",
    stack: "التقنيات المستخدمة",
    links: "روابط",
    role: "الدور",
    year: "السنة",
    team: "الفريق",
  },
  cv: {
    title: "السيرة الذاتية",
    download: "تحميل PDF",
    profile: "نبذة",
    experience: "الخبرات العملية",
    projects: "المشاريع",
    education: "التعليم",
    certificates: "الشهادات",
    skills: "المهارات التقنية",
    languages: "اللغات",
    gpa: "المعدل",
  },
  contact: {
    text: "أبحث عن فرصتي القادمة في تطوير البرمجيات أو البيانات أو الذكاء الاصطناعي. إذا كانت لديك فرصة أو أردت الحديث عن التقنية، يسعدني تواصلك.",
    email: "راسلني",
  },
  footer: "تصميم وتطوير",
};

const dictionaries = { en, ar };
export type Dictionary = typeof en;
export const getDictionary = (locale: Locale): Dictionary => dictionaries[locale];
