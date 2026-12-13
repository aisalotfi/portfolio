import type { Locale } from "../i18n/config";

export const person = {
  site: "https://aisalotfi.ir",
  email: "aisalotfi2706@gmail.com",
  phone: "+98 905 060 4955",
  phoneHref: "tel:+989050604955",
  github: "https://github.com/aisalotfi",
  linkedin: "https://linkedin.com/in/aisalotfi",
};

export const resumeLinks = {
  nobatino: "https://nobatinoo.ir",
  nova: "https://nova.aisalotfi.ir",
  kartora: "https://kartora.ir",
  rivana: "https://rivana.aisalotfi.ir",
  sadafStone: "https://sadafstonee.ir/fa",
};

export const pdfLanguages = ["en", "de"] as const;
export type PdfLanguage = (typeof pdfLanguages)[number];
export function resumePdfPath(locale: PdfLanguage) {
  return `/resume/aisa-lotfi-resume-${locale}.pdf`;
}

type Localized<T> = Record<Locale, T>;
type ProjectCopy = { title: string; status: string; bullets: readonly string[] };
type Project = {
  slug: string;
  name: string;
  stack: readonly string[];
  href?: string;
  texts: Localized<ProjectCopy>;
};

export const resumeProjects: readonly Project[] = [
  {
    slug: "frame",
    name: "Frame",
    stack: ["Next.js", "NestJS", "PostgreSQL", "Prisma", "Redis", "BullMQ", "Sharp", "MinIO", "Docker Compose"],
    texts: {
      en: { title: "Multi-tenant photo selection platform", status: "Public pilot deployed October 2026", bullets: [
        "Built private galleries and client photo selection with studio-scoped access, role checks and Argon2id password hashing.",
        "Separated the API and image worker. Used BullMQ and Redis for deduplication, retries and recovery, and MinIO for signed transfers and watermarked previews.",
      ] },
      de: { title: "Mandantenfähige Plattform für Bildauswahl", status: "Pilotversion im Oktober 2026 öffentlich bereitgestellt", bullets: [
        "Private Galerien und Bildauswahl mit mandantenbezogenen Zugriffen, Rollenprüfungen und Passwort-Hashing mit Argon2id entwickelt.",
        "API und Bildverarbeitung getrennt. BullMQ und Redis für Deduplizierung, Wiederholungen und Wiederherstellung eingesetzt, MinIO für signierte Dateiübertragungen und Vorschaubilder mit Wasserzeichen.",
      ] },
      fa: { title: "سامانهٔ چندمستأجری انتخاب عکس", status: "استقرار آزمایشی عمومی در اکتبر ۲۰۲۶", bullets: [
        "گالری‌های خصوصی و فرایند انتخاب عکس را با جداسازی داده‌های آتلیه‌ها، کنترل دسترسی مبتنی بر نقش و هش‌کردن گذرواژه‌ها با Argon2id پیاده‌سازی کردم.",
        "پردازش تصویر را از API جدا کردم و با BullMQ و Redis از ثبت کارهای تکراری جلوگیری کردم و امکان اجرای مجدد و بازیابی کارهای متوقف‌شده را فراهم کردم. برای انتقال فایل از پیوندهای امضاشدهٔ MinIO استفاده کردم و پیش‌نمایش‌های دارای واترمارک ارائه دادم.",
      ] },
    },
  },
  {
    slug: "nobatino",
    name: "Nobatino",
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "Zod", "WebAuthn"],
    href: resumeLinks.nobatino,
    texts: {
      en: { title: "Appointment scheduling and salon management", status: "Deployed web application", bullets: [
        "Built booking, staff scheduling and administration workflows for customers, salons and platform administrators.",
        "Protected bookings from concurrent slot claims with PostgreSQL transactions and a unique slot constraint. Added salon passkeys and automated tests for competing bookings.",
      ] },
      de: { title: "Terminbuchung und Salonverwaltung", status: "Bereitgestellte Webanwendung", bullets: [
        "Abläufe für Terminbuchung, Personaleinsatzplanung und Verwaltung für Kundschaft, Salons und Plattformadministration entwickelt.",
        "Gleichzeitige Zugriffe auf dasselbe Zeitfenster mit PostgreSQL-Transaktionen und einer Eindeutigkeitsbedingung abgesichert. Passkeys für Salons und automatisierte Tests für konkurrierende Buchungen ergänzt.",
      ] },
      fa: { title: "سامانهٔ رزرو نوبت و مدیریت سالن", status: "برنامهٔ وب مستقرشده", bullets: [
        "فرایندهای رزرو نوبت، تنظیم برنامهٔ کاری کارکنان و مدیریت سامانه را برای مشتریان، سالن‌ها و مدیران مرکزی توسعه دادم.",
        "برای جلوگیری از رزرو هم‌زمان یک بازهٔ زمانی، از تراکنش‌ها و قید یکتایی PostgreSQL استفاده کردم. ورود با Passkey را برای سالن‌ها پیاده‌سازی کردم و برای درخواست‌های رزرو هم‌زمان آزمون خودکار نوشتم.",
      ] },
    },
  },
  {
    slug: "nova",
    name: "NOVA",
    stack: ["Next.js", "NestJS", "PostgreSQL", "Prisma", "TanStack Query"],
    href: resumeLinks.nova,
    texts: {
      en: { title: "Personal productivity workspace", status: "Deployed web application", bullets: [
        "Built a NestJS REST API and Next.js frontend with separate deployment boundaries, validated inputs and account-scoped queries.",
        "Implemented JWT authentication, HttpOnly cookies and rotating, revocable refresh sessions.",
      ] },
      de: { title: "Anwendung zur persönlichen Arbeitsorganisation", status: "Bereitgestellte Webanwendung", bullets: [
        "Eine NestJS-REST-API und ein Next.js-Frontend für getrennte Deployments entwickelt. Eingaben serverseitig validiert und Datenbankabfragen auf das jeweilige Konto beschränkt.",
        "JWT-Authentifizierung, HttpOnly-Cookies und rotierende, widerrufbare Refresh-Sitzungen umgesetzt.",
      ] },
      fa: { title: "سامانهٔ مدیریت کارها و بهره‌وری شخصی", status: "برنامهٔ وب مستقرشده", bullets: [
        "رابط کاربری Next.js و REST API مبتنی بر NestJS را با امکان استقرار مستقل توسعه دادم. ورودی‌ها را اعتبارسنجی کردم و دسترسی به داده‌ها را در سطح پرس‌وجو به حساب هر کاربر محدود کردم.",
        "احراز هویت با JWT و کوکی‌های HttpOnly را پیاده‌سازی کردم و امکان چرخش و ابطال نشست‌های تمدید را فراهم کردم.",
      ] },
    },
  },
  {
    slug: "kartora",
    name: "Kartora",
    stack: ["Next.js", "PostgreSQL", "Prisma", "JWT", "Torob V3"],
    href: resumeLinks.kartora,
    texts: {
      en: { title: "E-commerce and catalog integration", status: "Public storefront", bullets: [
        "Implemented a Torob V3 product feed with JWT signature verification for external catalog synchronization.",
        "Handled payment callbacks, verified payments against expected amounts and updated payment and order state transactionally.",
      ] },
      de: { title: "Onlineshop mit Kataloganbindung", status: "Öffentlich zugänglicher Onlineshop", bullets: [
        "Einen Torob-V3-Produktfeed mit JWT-Signaturprüfung für die externe Katalogsynchronisierung implementiert.",
        "Zahlungsrückmeldungen verarbeitet, Beträge serverseitig abgeglichen und Zahlungs- sowie Bestellstatus in Datenbanktransaktionen aktualisiert.",
      ] },
      fa: { title: "فروشگاه اینترنتی با یکپارچه‌سازی کاتالوگ", status: "فروشگاه عمومی", bullets: [
        "برای همگام‌سازی کاتالوگ فروشگاه با ترب، فید محصولات نسخهٔ V3 را با اعتبارسنجی امضای JWT پیاده‌سازی کردم.",
        "پاسخ‌های درگاه را پردازش و مبلغ پرداختی را در سرور با مبلغ مورد انتظار تطبیق دادم. وضعیت پرداخت و سفارش را در یک تراکنش پایگاه داده به‌روز کردم.",
      ] },
    },
  },
  {
    slug: "rivana",
    name: "Rivana",
    stack: ["Next.js", "PostgreSQL", "Drizzle ORM", "Zustand"],
    href: resumeLinks.rivana,
    texts: {
      en: { title: "Transactional e-commerce application", status: "Portfolio demo", bullets: [
        "Modeled SKU-level inventory and recalculated prices and discounts from database records at checkout.",
        "Used conditional stock updates within the order transaction to protect inventory during concurrent checkout.",
      ] },
      de: { title: "E-Commerce-Anwendung mit transaktionssicherem Checkout", status: "Portfolio-Demo", bullets: [
        "Lagerbestände auf Artikelebene modelliert und Preise sowie Rabatte beim Checkout aus Datenbankeinträgen neu berechnet.",
        "Bestände innerhalb der Bestelltransaktion nur bei ausreichender Menge reduziert, um Überverkäufe bei gleichzeitigen Bestellungen zu verhindern.",
      ] },
      fa: { title: "فروشگاه اینترنتی با ثبت تراکنشی سفارش", status: "نسخهٔ نمایشی", bullets: [
        "موجودی را در سطح هر تنوع محصول مدل‌سازی کردم و مبلغ سفارش و تخفیف‌ها را هنگام خرید بر اساس داده‌های پایگاه داده محاسبه کردم.",
        "کاهش موجودی را در تراکنش ثبت سفارش به کافی بودن موجودی مشروط کردم تا سفارش‌های هم‌زمان به فروش بیش از موجودی منجر نشوند.",
      ] },
    },
  },
  {
    slug: "riora",
    name: "Riora",
    stack: ["React Native", "Expo", "SQLite", "Zustand", "Supabase", "Jest"],
    texts: {
      en: { title: "Offline-first Android planner", status: "Signed Android release candidate", bullets: [
        "Implemented offline persistence, versioned SQLite migrations, and backup and recovery flows.",
        "Prepared signed APK and AAB builds. The release QA report records 420 passing automated tests and a physical-device smoke test.",
      ] },
      de: { title: "Offlinefähige Planungs-App für Android", status: "Signierter Android-Release-Candidate", bullets: [
        "Offline-Speicherung, versionierte SQLite-Migrationen sowie Sicherung und Wiederherstellung umgesetzt.",
        "Signierte APK- und AAB-Builds erstellt. Der QA-Bericht dokumentiert 420 bestandene automatisierte Tests und einen Funktionstest auf einem physischen Gerät.",
      ] },
      fa: { title: "برنامه‌ریز اندروید با امکان کار آفلاین", status: "نسخهٔ نامزد انتشار امضاشده برای اندروید", bullets: [
        "ذخیره‌سازی آفلاین، مهاجرت‌های نسخه‌بندی‌شدهٔ SQLite و فرایند پشتیبان‌گیری و بازیابی را پیاده‌سازی کردم.",
        "بسته‌های امضاشدهٔ APK و AAB را آماده کردم. گزارش تضمین کیفیت، موفقیت ۴۲۰ آزمون خودکار و انجام یک آزمون اولیه روی دستگاه واقعی را ثبت کرده است.",
      ] },
    },
  },
  {
    slug: "super-action",
    name: "Super Action",
    stack: ["Next.js", "React", "TypeScript"],
    texts: {
      en: { title: "Bilingual industrial product catalog", status: "Interactive frontend prototype", bullets: [
        "Built Persian and English catalog routes with category filtering, multi-keyword search and Persian character normalization.",
        "Carried product and category context into prefilled quotation forms.",
      ] },
      de: { title: "Zweisprachiger Katalog für Industrieprodukte", status: "Interaktiver Frontend-Prototyp", bullets: [
        "Persische und englische Katalogseiten mit Kategoriefiltern, Mehrwortsuche und Normalisierung persischer Zeichen entwickelt.",
        "Produkt- und Kategoriedaten zur Vorbelegung des Anfrageformulars übernommen.",
      ] },
      fa: { title: "کاتالوگ دوزبانهٔ محصولات صنعتی", status: "نمونهٔ اولیهٔ تعاملی رابط کاربری", bullets: [
        "کاتالوگ فارسی و انگلیسی را با فیلتر دسته‌بندی، جست‌وجوی چندواژه‌ای و یکسان‌سازی نویسه‌های فارسی توسعه دادم.",
        "اطلاعات محصول و دسته‌بندی را برای تکمیل خودکار فیلدهای مرتبط به فرم استعلام قیمت منتقل کردم.",
      ] },
    },
  },
];

export const pdfProjectSlugs: readonly string[] = ["frame", "nobatino", "nova", "kartora", "rivana", "riora"];

interface Experience {
  role: string;
  company: string;
  period: string;
  organization?: string;
  bullets: readonly string[];
}

interface ResumeCopy {
  name: string;
  title: string;
  location: string;
  summary: string;
  labels: Record<"page" | "summary" | "experience" | "projects" | "skills" | "education" | "languages" | "back" | "portfolio" | "enPdf" | "dePdf" | "website", string>;
  freelance: Experience;
  internship: Experience;
  education: string;
  languageLevels: readonly [string, string, string];
  skillLabels: readonly [string, string, string, string, string, string, string, string];
}

export const resumeCopy: Localized<ResumeCopy> = {
  "en": {
    "name": "Aisa Lotfi",
    "title": "Full-Stack Software Developer",
    "location": "Hamedan, Iran",
    "summary": "Computer Engineering student and full-stack software developer with practical experience building web applications, multi-tenant platforms and mobile software. I work with TypeScript, React, Next.js, NestJS and PostgreSQL on products such as appointment scheduling systems, private photo galleries and online stores. My work includes designing relational data models and APIs, implementing authentication and authorization, protecting concurrent updates with transactions, and building background job queues. I also write automated tests and configure containerized deployments.",
    "labels": {
      "page": "Resume",
      "summary": "Professional Summary",
      "experience": "Professional Experience",
      "projects": "Selected Projects",
      "skills": "Technical Skills",
      "education": "Education",
      "languages": "Languages",
      "back": "Back to portfolio",
      "portfolio": "Portfolio",
      "enPdf": "Download English PDF",
      "dePdf": "Download German PDF",
      "website": "Project website"
    },
    "freelance": {
      "role": "Freelance Web Developer",
      "company": "Independent",
      "period": "2025–Present",
      "bullets": [
        "Delivered Sadaf Stone’s four-language product catalog and quotation workflows, with PostgreSQL-backed product data, localized metadata and RTL/LTR support.",
        "Wrote Playwright regression tests for navigation, responsive layouts, API behavior and accessibility checks."
      ]
    },
    "internship": {
      "role": "Full-Stack Developer Intern",
      "company": "Shabakeh Avin Radin",
      "period": "One year",
      "organization": "Hamedan Science and Technology Park",
      "bullets": [
        "Contributed to web application development across the interface, application logic and data layers."
      ]
    },
    "education": "B.Sc. Computer Engineering — in progress",
    "languageLevels": [
      "Persian — native",
      "English — B2",
      "German — A2"
    ],
    "skillLabels": [
      "Languages",
      "Frontend",
      "Backend & APIs",
      "Databases & data access",
      "Infrastructure & hosting",
      "Authentication & access control",
      "State management & mobile",
      "Testing & version control"
    ]
  },
  "de": {
    "name": "Aisa Lotfi",
    "title": "Full-Stack Software Developer",
    "location": "Hamedan, Iran",
    "summary": "Ich studiere Computer Engineering und entwickle Webanwendungen, mandantenfähige Plattformen und mobile Apps. Mit TypeScript, React, Next.js, NestJS und PostgreSQL habe ich unter anderem Buchungssysteme, private Fotogalerien und Onlineshops umgesetzt. Dabei entwerfe ich relationale Datenmodelle und Schnittstellen, implementiere Authentifizierung und Zugriffskontrollen und sichere konkurrierende Datenbankzugriffe durch Transaktionen ab. Außerdem entwickle ich asynchrone Hintergrundverarbeitung, schreibe automatisierte Tests und richte containerbasierte Deployments ein.",
    "labels": {
      "page": "Lebenslauf",
      "summary": "Berufliches Profil",
      "experience": "Berufserfahrung",
      "projects": "Ausgewählte Projekte",
      "skills": "Technische Kenntnisse",
      "education": "Studium",
      "languages": "Sprachkenntnisse",
      "back": "Zurück zum Portfolio",
      "portfolio": "Portfolio",
      "enPdf": "Englischen Lebenslauf als PDF herunterladen",
      "dePdf": "Deutschen Lebenslauf als PDF herunterladen",
      "website": "Projektwebsite"
    },
    "freelance": {
      "role": "Freiberufliche Webentwicklung",
      "company": "Selbstständig",
      "period": "2025–heute",
      "bullets": [
        "Für Sadaf Stone einen viersprachigen Produktkatalog mit Anfragefunktionen, PostgreSQL-Produktdaten, lokalisierten Metadaten und RTL-/LTR-Unterstützung umgesetzt.",
        "Playwright-Regressionstests für Navigation, responsive Layouts, API-Verhalten und Barrierefreiheitsprüfungen erstellt."
      ]
    },
    "internship": {
      "role": "Praktikum in der Full-Stack-Entwicklung",
      "company": "Shabakeh Avin Radin",
      "period": "Ein Jahr",
      "organization": "Wissenschafts- und Technologiepark Hamedan",
      "bullets": [
        "An Benutzeroberflächen, Anwendungslogik und Datenschicht von Webanwendungen mitgearbeitet."
      ]
    },
    "education": "Bachelorstudium Computer Engineering — laufend",
    "languageLevels": [
      "Persisch — Muttersprache",
      "Englisch — B2",
      "Deutsch — A2"
    ],
    "skillLabels": [
      "Programmiersprachen",
      "Frontend",
      "Backend und APIs",
      "Datenbanken und Datenzugriff",
      "Infrastruktur und Hosting",
      "Authentifizierung und Zugriffskontrolle",
      "Zustandsverwaltung und Mobile",
      "Tests und Versionsverwaltung"
    ]
  },
  "fa": {
    "name": "آیسا لطفی",
    "title": "توسعه‌دهندهٔ فول‌استک نرم‌افزار",
    "location": "همدان، ایران",
    "summary": "دانشجوی مهندسی کامپیوتر و توسعه‌دهندهٔ فول‌استک نرم‌افزار با تجربهٔ عملی در توسعه و استقرار برنامه‌های تحت وب هستم. با TypeScript، React، Next.js، NestJS و PostgreSQL سامانه‌های رزرو نوبت، گالری‌های خصوصی و فروشگاه‌های اینترنتی توسعه داده‌ام. از جمله مسئولیت‌های فنی من طراحی مدل‌های دادهٔ رابطه‌ای و رابط‌های برنامه‌نویسی، پیاده‌سازی احراز هویت و کنترل دسترسی، مدیریت عملیات هم‌زمان با تراکنش‌ها و توسعهٔ صف‌های پردازش پس‌زمینه بوده است. در این پروژه‌ها برای بررسی رفتار سامانه‌ها آزمون‌های خودکار نوشته‌ام و استقرار سرویس‌ها را با کانتینر پیکربندی کرده‌ام.",
    "labels": {
      "page": "رزومه",
      "summary": "خلاصهٔ حرفه‌ای",
      "experience": "سابقهٔ حرفه‌ای",
      "projects": "پروژه‌های منتخب",
      "skills": "مهارت‌های فنی",
      "education": "تحصیلات",
      "languages": "زبان‌ها",
      "back": "بازگشت به پورتفولیو",
      "portfolio": "پورتفولیو",
      "enPdf": "دانلود PDF انگلیسی",
      "dePdf": "دانلود PDF آلمانی",
      "website": "وب‌سایت پروژه"
    },
    "freelance": {
      "role": "توسعه‌دهندهٔ وب",
      "company": "فعالیت مستقل",
      "period": "از ۲۰۲۵ تاکنون",
      "bullets": [
        "برای سنگ صدف، کاتالوگ چهارزبانه و فرایند استعلام قیمت را توسعه دادم. داده‌های محصولات در PostgreSQL مدیریت می‌شوند و فراداده و جهت نوشتار صفحات با زبان انتخابی هماهنگ‌اند.",
        "با Playwright آزمون‌های رگرسیون برای ناوبری، چیدمان واکنش‌گرا، رفتار API و بررسی دسترس‌پذیری پیاده‌سازی کردم."
      ]
    },
    "internship": {
      "role": "کارآموز توسعهٔ فول‌استک",
      "company": "شبکه آوین رادین",
      "period": "یک سال",
      "organization": "پارک علم و فناوری همدان",
      "bullets": [
        "در توسعهٔ رابط کاربری، منطق کاربردی و لایهٔ دادهٔ برنامه‌های وب مشارکت کردم."
      ]
    },
    "education": "کارشناسی مهندسی کامپیوتر — در حال تحصیل",
    "languageLevels": [
      "فارسی — زبان مادری",
      "انگلیسی — B2",
      "آلمانی — A2"
    ],
    "skillLabels": [
      "زبان‌های برنامه‌نویسی",
      "فرانت‌اند",
      "بک‌اند و API",
      "پایگاه داده و دسترسی به داده",
      "زیرساخت و میزبانی",
      "احراز هویت و کنترل دسترسی",
      "مدیریت وضعیت و توسعهٔ موبایل",
      "تست و کنترل نسخه"
    ]
  }
};

export const coreStack = ["TypeScript", "React", "Next.js", "NestJS", "PostgreSQL", "Prisma", "Redis", "Docker Compose"] as const;

export const resumeSkills = [
  ["TypeScript", "JavaScript", "SQL"],
  ["React", "Next.js", "HTML", "CSS", "Tailwind CSS"],
  ["Node.js", "NestJS", "Express.js", "REST APIs"],
  ["PostgreSQL", "SQLite", "MongoDB", "Prisma", "Drizzle ORM"],
  ["Docker Compose", "Redis", "BullMQ", "MinIO", "Supabase", "Cloudflare Workers"],
  ["JWT", "Argon2id", "WebAuthn", "RBAC", "PostgreSQL RLS"],
  ["TanStack Query", "Zustand", "React Native", "Expo"],
  ["Playwright", "Jest", "Vitest", "Git", "GitHub"],
] as const;

export function getResume(locale: Locale) {
  const copy = resumeCopy[locale];
  return {
    ...copy,
    experience: [
      { ...copy.freelance, website: { href: resumeLinks.sadafStone, label: "Sadaf Stone" } },
      { ...copy.internship, website: { href: "https://avinradin.com/", label: "avinradin.com" } },
    ],
    projects: resumeProjects.map(({ texts, ...project }) => ({ ...project, ...texts[locale] })),
    skills: resumeSkills.map((items, index) => ({ label: copy.skillLabels[index], items })),
    contacts: [
      { label: copy.labels.portfolio, href: person.site, text: "aisalotfi.ir" },
      { label: "GitHub", href: person.github, text: "github.com/aisalotfi" },
      { label: "LinkedIn", href: person.linkedin, text: "linkedin.com/in/aisalotfi" },
      { label: person.email, href: `mailto:${person.email}`, text: person.email },
      { label: person.phone, href: person.phoneHref, text: person.phone },
    ],
  };
}
