import { getResume, person, resumeCopy } from "@/data/resume";
import type { Dictionary } from "../types";

const fa: Dictionary = {
  meta: {
    title: `${resumeCopy.fa.name} | ${resumeCopy.fa.title}`,
    description: resumeCopy.fa.summary,
    keywords:
      "توسعه‌دهنده فول‌استک, برنامه‌نویس وب, توسعه‌دهنده موبایل, React, Next.js, NestJS, React Native, TypeScript, PostgreSQL, آیسا لطفی",
  },

  nav: {
    work: "نمونه‌کارها",
    experience: "تجربه کاری",
    skills: "مهارت‌ها",
    about: "درباره من",
    contact: "تماس",
    name: resumeCopy.fa.name,
    toggleMenu: "باز و بسته کردن منو",
    resume: "رزومه",
  },

  common: {
    skipToContent: "پرش به محتوا",
    liveSite: "مشاهده سایت",
    github: "گیت‌هاب",
    caseStudy: "مطالعه موردی",
    featured: "ویژه",
  },

  hero: {
    badge: "آماده همکاری",
    name: resumeCopy.fa.name,
    role: resumeCopy.fa.title,
    tagline: "سامانه‌های رزرو نوبت، فروشگاه و گالری خصوصی را از رابط کاربری و API تا پایگاه داده و استقرار توسعه می‌دهم.",
    ctaWork: "مشاهده نمونه‌کارها",
    ctaContact: "تماس با من",
    socialsLabel: "من را در بیابید",
    facts: [
      { value: "وب + موبایل", label: "پلتفرم‌های محصول" },
      { value: "۱ سال", label: "کارآموزی حرفه‌ای" },
      { value: "همدان، ایران", label: "UTC+3:30 · دورکاری" },
    ],
  },

  projects: {
    sectionLabel: "همه پروژه‌ها",
    headline1: "پروژه‌های",
    headline2: "شاخص.",
    description:
      "مجموعه پروژه‌های من؛ از محصولات فول‌استک و اپلیکیشن موبایل تا تجربه‌های رابط کاربری.",
    outcomesLabel: "دستاوردها",
  },

  experience: {
    sectionLabel: "تجربه حرفه‌ای",
    headline1: "مسیر",
    headline2: "حرفه‌ای من.",
    description:
      "تجربه عملی ساخت نرم‌افزار واقعی در محیط حرفه‌ای.",
    items: getResume("fa").experience.map((entry) => ({ ...entry, description: entry.bullets.join(" ") })),
  },

  skills: {
    sectionLabel: "مهارت‌های فنی",
    headline1: "ابزار هایی که با آنها",
    headline2: "کار میکنم",
    description:
      "مروری بر تکنولوژی‌ها و اصولی که در توسعه وب، بک‌اند و موبایل با آن‌ها کار می‌کنم.",
    coreLabel: "استک اصلی",

  },

  about: {
    sectionLabel: "درباره من",
    headline: "از رابط کاربری تا پایگاه داده، لایه به لایه.",
    subheadline: resumeCopy.fa.title,
    bio: [
      "من آیسا لطفی هستم، توسعه‌دهنده فول‌استک وب و موبایل. محصول‌ها را از رابط کاربری تا منطق برنامه، بک‌اند، پایگاه داده و استقرار پیش می‌برم و برایم مهم است که این لایه‌ها چطور با هم کار می‌کنند.",
      "تمرکز من بر کاربردپذیری، کارایی و معماری تمیز است: کدی که نگهداری‌اش ساده باشد، رابطی که سریع حس شود و محصولی که یک مسئله واقعی را حل کند نه اینکه فقط امکانات را نمایش دهد.",
      "در کنار یک سال تجربه کارآموزی حرفه‌ای، مهندسی کامپیوتر می‌خوانم و مدام می‌سازم؛ پروژه‌های کارفرمایی، محصول‌های شخصی و بهبود مستمر ابزارهای خودم.",
    ],
    quote: "~ مهندسی ساده و صادقانه.",
    disciplines: {
      title: "زمینه‌های همکاری",
      items: [
        "اپلیکیشن‌های وب",
        "اپلیکیشن‌های موبایل",
        "REST API و بک‌اند",
        "پایگاه داده",
        "پیاده‌سازی رابط کاربری",
        "استقرار و دیپلوی",
      ],
    },
    principles: {
      title: "اصل‌های کاری",
      items: [
        "شفافیت اول — کد خوانا و تخمین صادقانه.",
        "کارایی یک قابلیت است، نه یک فکر آخرِ کار.",
        "قبل از نوشتن کد، مسئله را بفهم.",
      ],
    },
  },

  contact: {
    headline1: "بیایید چیز بزرگی",
    headline2: "بسازیم.",
    badge: "آماده همکاری",
    description:
      "برای همکاری تمام‌وقت، پروژه‌های فریلنس یا هر همکاری دیگر — از طریق ایمیل یا فرم زیر در ارتباط باشید. معمولاً کمتر از ۲۴ ساعت پاسخ می‌دهم.",
    formTitle: "ارسال پیام",
    fields: {
      name: "نام شما",
      email: "ایمیل شما",
      message: "پیام شما",
    },
    placeholders: {
      name: "اسم شما چیست؟",
      email: "نشانی ایمیل",
      message: "درباره پروژه یا موقعیت شغلی بنویسید...",
    },
    submit: "ارسال پیام",
    sending: "در حال ارسال...",
    sent: "پیام با موفقیت ارسال شد!",
    error: "خطایی رخ داد. دوباره تلاش کنید.",
    info: {
      connect: "ارتباط",
      studio: "اطلاعات",
      location: "موقعیت",
      timezone: "منطقه زمانی",
      response: "زمان پاسخ",
      languages: "زبان‌ها",
    },
    details: {
      location: resumeCopy.fa.location,
      timezone: "UTC+3:30 (IRST)",
      response: "کمتر از ۲۴ ساعت",
      languages: "FA · EN · DE",
    },
    social: {
      github: "گیت‌هاب",
      linkedin: "لینکدین",
      email: person.email,
      phone: person.phone,
      telegram: "تلگرام",
      whatsapp: "واتساپ",
    },
    resumeCta: "مشاهده رزومه",
    closingLine: "یک پیام کافی است تا چیزی بزرگ شروع شود.",
  },

  caseStudy: {
    backToProjects: "بازگشت به نمونه‌کارها",
    overviewLabel: "نگاه کلی",
    problemLabel: "مسئله",
    solutionLabel: "راه‌حل",
    responsibilitiesLabel: "نقش من",
    techStackLabel: "تکنولوژی‌ها",
    challengesLabel: "چالش‌ها",
    outcomeLabel: "نتیجه",
    lessonsLabel: "درس‌های آموخته",
  },

  notFound: {
    title: "صفحه پیدا نشد",
    description: "صفحه‌ای که دنبالش هستید وجود ندارد یا جابه‌جا شده است.",
    cta: "بازگشت به خانه",
  },

  footer: {
    crafted: "طراحی و توسعه توسط آیسا لطفی",
    allRights: "همه حقوق محفوظ است",
    navigate: "دسترسی سریع",
    elsewhere: "شبکه‌ها",
  },
};

export default fa;
