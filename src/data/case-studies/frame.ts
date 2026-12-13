import type { CaseStudy } from "./sadaf-stone";
import { resumeProjects } from "@/data/resume";

export const frameCaseStudy: CaseStudy = {
  slug: "frame",
  accent: "amethyst",
  technologies: [...(resumeProjects.find(({ slug }) => slug === "frame")?.stack ?? [])],
  texts: {
    fa: {
      title: "Frame",
      subtitle: "مدیریت گالری خصوصی و انتخاب عکس برای آتلیه‌ها",
      overview:
        "Frame به آتلیه‌های عکاسی امکان می‌دهد گالری خصوصی بسازند، پیش‌نمایش تصاویر را با مشتری به اشتراک بگذارند و انتخاب‌ها و بازخورد او را در همان پروژه دریافت کنند. هر آتلیه مشتریان، پروژه‌ها و گالری‌های خودش را مدیریت می‌کند.",
      problem:
        "مشتری باید بتواند مجموعه‌ای از عکس‌ها را مرور کند و انتخاب نهایی‌اش را اعلام کند. هم‌زمان، فایل‌های اصلی باید خصوصی بمانند، دسترسی‌ها در محدودهٔ هر آتلیه اعمال شوند و تبدیل تصاویر بزرگ مسیر درخواست‌های وب را کند نکند.",
      solution:
        "رابط Next.js، API مبتنی بر NestJS و پردازشگر تصویر را به‌صورت سرویس‌های مجزا پیاده‌سازی کردم. PostgreSQL و Prisma داده‌های آتلیه، پروژه و گالری را نگه می‌دارند. فایل‌ها در MinIO ذخیره می‌شوند، API برای انتقال آن‌ها پیوندهای امضاشدهٔ زمان‌دار صادر می‌کند و پردازشگر پس‌زمینه با Sharp پیش‌نمایش‌های دارای واترمارک می‌سازد.",
      responsibilities: [
        "توسعهٔ پنل آتلیه و گالری مشتری برای مرور تصاویر، ثبت انتخاب‌ها و ارسال بازخورد",
        "پیاده‌سازی بررسی نقش و عضویت در آتلیه در API و هش گذرواژه‌ها با Argon2id",
        "ساخت صف Redis و BullMQ برای پردازش تصویر و پیکربندی سرویس‌های وب، API و پردازشگر با Docker Compose",
        "پوشش جداسازی دادهٔ آتلیه‌ها، صف Redis، بازیابی پردازش و اتصال به فضای ذخیره‌سازی در آزمون‌های یکپارچه",
      ],
      challenges: [
        {
          title: "جداسازی داده‌های آتلیه‌ها",
          text: "API عضویت کاربر در آتلیه و نقش او را سمت سرور بررسی می‌کند. آزمون‌های یکپارچه بررسی می‌کنند که شناسهٔ آتلیهٔ دیگر به‌تنهایی دسترسی ایجاد نکند و تعلیق آتلیه دسترسی نشست‌های موجود را قطع کند.",
        },
        {
          title: "بازیابی پردازش تصویر",
          text: "صف از شناسهٔ ثابت برای هر تصویر و فاصلهٔ افزایشی بین تلاش‌های مجدد استفاده می‌کند. پردازشگر پیش از شروع، وضعیت تصویر را به‌صورت شرطی در پایگاه داده به‌روز می‌کند تا دو پردازشگر هم‌زمان یک کار را به عهده نگیرند. کارهای رهاشده نیز قابل بازیابی‌اند.",
        },
      ],
      outcome:
        "استقرار آزمایشی عمومی در اکتبر ۲۰۲۶ مستند شده است. گزارش همان انتشار، موفقیت ۳۹ بررسی از ۳۹ بررسی اولیه از طریق دامنهٔ عمومی را ثبت کرده و تأیید روی دستگاه‌های فیزیکی را باز گذاشته است.",
      lessons: [
        "جداسازی دادهٔ آتلیه‌ها باید در API اجرا و با آزمون بین آتلیه‌ها بررسی شود.",
        "جلوگیری از ثبت کار تکراری در صف و گرفتن کار به‌صورت اتمی در پایگاه داده، دو مرحلهٔ متفاوت پردازش را پوشش می‌دهند.",
      ],
    },
    en: {
      title: "Frame",
      subtitle: "Private Galleries and Photo Selection for Studios",
      overview:
        "Frame gives photography studios a private way to share previews and collect photo selections and feedback. Each studio manages its own clients, projects and galleries.",
      problem:
        "Clients need to review a shoot and submit their choices while originals stay private. The application must enforce access at studio level and keep large image conversions off the web request path.",
      solution:
        "I separated the Next.js frontend, NestJS API and image worker into distinct services. PostgreSQL and Prisma store studio, project and gallery records. Files are stored in MinIO, the API issues time-limited signed transfers, and Sharp generates watermarked previews in the background.",
      responsibilities: [
        "Built the studio workspace and client gallery for image review, selections and feedback",
        "Implemented server-side role and studio membership checks and Argon2id password hashing",
        "Built the Redis and BullMQ image queue and configured web, API and worker services with Docker Compose",
        "Covered tenant isolation, Redis queue behavior, processing recovery and storage in integration tests",
      ],
      challenges: [
        {
          title: "Studio data isolation",
          text: "The API checks studio membership and user roles on the server. Integration tests cover attempts to supply a different studio ID and access revocation for existing sessions when a studio is suspended.",
        },
        {
          title: "Recoverable image processing",
          text: "The queue uses a stable job ID per image and exponential retry backoff. Before starting, a worker atomically claims the image in the database to prevent two workers from processing it concurrently. Interrupted jobs can be recovered.",
        },
      ],
      outcome:
        "An October 2026 report documents a public pilot deployment and records 39 passing smoke checks out of 39 through the public domain. Physical-device acceptance remained open in that report.",
      lessons: [
        "Tenant isolation belongs in the API and needs integration tests that cross studio boundaries.",
        "Queue deduplication and atomic database claims protect different stages of background processing.",
      ],
    },
    de: {
      title: "Frame",
      subtitle: "Private Galerien und Bildauswahl für Fotostudios",
      overview:
        "Mit Frame können Fotostudios private Galerien bereitstellen und Bildauswahlen sowie Rückmeldungen von Kunden im jeweiligen Projekt erfassen. Jedes Studio verwaltet seine eigenen Kunden, Projekte und Galerien.",
      problem:
        "Kunden müssen eine Bildserie sichten und ihre Auswahl übermitteln können. Originaldateien sollen dabei privat bleiben, Zugriffe auf das berechtigte Studio beschränkt sein und die Verarbeitung großer Bilder außerhalb der Webanfragen laufen.",
      solution:
        "Ich habe das Next.js-Frontend, die NestJS-API und den Dienst zur Bildverarbeitung getrennt. PostgreSQL und Prisma verwalten Studio-, Projekt- und Galeriedaten. Die Dateien liegen in MinIO, die API stellt zeitlich begrenzte signierte Links für die Übertragung aus und Sharp erzeugt Vorschaubilder mit Wasserzeichen im Hintergrund.",
      responsibilities: [
        "Studioverwaltung und Kundengalerie zur Bildsichtung, Auswahl und Rückmeldung entwickelt",
        "Rollen und Studiomitgliedschaft serverseitig geprüft und Passwörter mit Argon2id gehasht",
        "Bildverarbeitung mit Redis und BullMQ umgesetzt und Web-, API- und Worker-Dienste mit Docker Compose konfiguriert",
        "Mandantentrennung, Redis-Warteschlange, Wiederherstellung unterbrochener Aufträge und Dateispeicher mit Integrationstests abgedeckt",
      ],
      challenges: [
        {
          title: "Trennung der Studiodaten",
          text: "Die API prüft Studiomitgliedschaft und Rolle serverseitig. Integrationstests decken Zugriffsversuche mit fremder Studio-ID und den Entzug des Zugriffs bei bestehenden Sitzungen nach einer Studiosperrung ab.",
        },
        {
          title: "Wiederaufnahme der Bildverarbeitung",
          text: "Die Warteschlange verwendet eine feste Auftrags-ID pro Bild und exponentiell steigende Wartezeiten vor erneuten Versuchen. Ein Worker übernimmt das Bild vor der Verarbeitung atomar in der Datenbank. Unterbrochene Aufträge lassen sich wieder aufnehmen.",
        },
      ],
      outcome:
        "Ein Bericht vom Oktober 2026 dokumentiert die öffentliche Pilotbereitstellung und 39 von 39 bestandene Smoke-Tests über die öffentliche Domain. Die Abnahme auf physischen Geräten war laut Bericht noch offen.",
      lessons: [
        "Die API muss die Mandantentrennung durchsetzen. Integrationstests sollten gezielt Zugriffe über Studiogrenzen hinweg prüfen.",
        "Die Vermeidung doppelter Aufträge in der Warteschlange und die atomare Übernahme in der Datenbank sichern unterschiedliche Verarbeitungsschritte ab.",
      ],
    },
  },
};
