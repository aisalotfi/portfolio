import { getResume, person, resumeCopy } from "@/data/resume";
import type { Dictionary } from "../types";

const de: Dictionary = {
  meta: {
    title: `${resumeCopy.de.name} | ${resumeCopy.de.title}`,
    description: resumeCopy.de.summary,
    keywords:
      "Full-Stack-Entwickler, Webentwickler, Mobile Developer, React Entwickler, Next.js Entwickler, NestJS, React Native, TypeScript, PostgreSQL, Supabase, Aisa Lotfi",
  },

  nav: {
    work: "Arbeiten",
    experience: "Erfahrung",
    skills: "Skills",
    about: "Über mich",
    contact: "Kontakt",
    name: resumeCopy.de.name,
    toggleMenu: "Menü umschalten",
    resume: "Lebenslauf",
  },

  common: {
    skipToContent: "Zum Inhalt springen",
    liveSite: "Live ansehen",
    github: "GitHub",
    caseStudy: "Case Study",
    featured: "Ausgewählt",
  },

  hero: {
    badge: "Verfügbar",
    name: resumeCopy.de.name,
    role: resumeCopy.de.title,
    tagline: "Ich entwickle Full-Stack-Anwendungen für Terminbuchung, Onlinehandel und private Galerien – von der Oberfläche und API bis zur Datenbank und Bereitstellung.",
    ctaWork: "Projekte ansehen",
    ctaContact: "Kontakt aufnehmen",
    socialsLabel: "Zu finden auf",
    facts: [
      { value: "Web + Mobile", label: "Produktplattformen" },
      { value: "1 Jahr", label: "Praktikum in der Industrie" },
      { value: "Hamedan, IR", label: "UTC+3:30 · Remote" },
    ],
  },

  projects: {
    sectionLabel: "Alle Projekte",
    headline1: "Ausgewählte",
    headline2: "Projekte.",
    description:
      "Meine vollständige Projektsammlung – von Full-Stack-Produkten und mobilen Apps bis zu fokussierten UI-Erlebnissen.",
    outcomesLabel: "Ergebnisse",
  },

  experience: {
    sectionLabel: "Berufserfahrung",
    headline1: "Mein",
    headline2: "Werdegang.",
    description:
      "Praxiserfahrung in der Entwicklung echter Software in einem professionellen Umfeld.",
    items: getResume("de").experience.map((entry) => ({ ...entry, description: entry.bullets.join(" ") })),
  },

  skills: {
    sectionLabel: "Technische Skills",
    headline1: "Womit ich",
    headline2: "baue.",
    description:
      "Ein Überblick über die Technologien und Praktiken, mit denen ich in der Web-, Backend- und Mobile-Entwicklung arbeite.",
    coreLabel: "Kern-Stack",

  },

  about: {
    sectionLabel: "Über mich",
    headline: "Vom Interface bis zur Datenbank – Schicht für Schicht.",
    subheadline: resumeCopy.de.title,
    bio: [
      "Ich bin Aisa Lotfi, Full-Stack-Web- und Mobile-Entwickler. Ich begleite Produkte vom Interface über die Anwendungslogik bis zum Backend, zur Datenbank und zum Deployment – und es ist mir wichtig, wie diese Schichten zusammenspielen.",
      "Mein Fokus liegt auf Benutzerfreundlichkeit, Performance und sauberer Architektur: wartbarer Code, Oberflächen, die sich schnell anfühlen, und Produkte, die ein echtes Problem lösen statt nur Funktionen zu zeigen.",
      "Neben einem Jahr Berufspraktikum studiere ich Computer Engineering und entwickle kontinuierlich weiter – Kundenprojekte, eigene Produkte und den ständigen Ausbau meiner Werkzeuge.",
    ],
    quote: "~ Einfache, ehrliche Ingenieursarbeit.",
    disciplines: {
      title: "Wobei ich helfen kann",
      items: [
        "Webanwendungen",
        "Mobile Apps",
        "REST-APIs & Backends",
        "Datenbanken",
        "UI-Umsetzung",
        "Deployment",
      ],
    },
    principles: {
      title: "Arbeitsprinzipien",
      items: [
        "Klarheit zuerst – lesbarer Code und ehrliche Einschätzungen.",
        "Performance ist ein Feature, kein Nachgedanke.",
        "Das Problem verstehen, bevor Code geschrieben wird.",
      ],
    },
  },

  contact: {
    headline1: "Bauen wir etwas",
    headline2: "Großes.",
    badge: "Verfügbar",
    description:
      "Für Festanstellungen, Freelance-Projekte oder Kollaborationen – melden Sie sich per E-Mail oder über das untenstehende Formular. Ich antworte in der Regel innerhalb von 24 Stunden.",
    formTitle: "Nachricht senden",
    fields: {
      name: "Ihr Name",
      email: "Ihre E-Mail",
      message: "Ihre Nachricht",
    },
    placeholders: {
      name: "Wie heißen Sie?",
      email: "E-Mail-Adresse",
      message: "Erzählen Sie mir von Ihrem Projekt oder Ihrer Rolle...",
    },
    submit: "Nachricht senden",
    sending: "Wird gesendet...",
    sent: "Nachricht erfolgreich gesendet!",
    error: "Etwas ist schiefgelaufen. Bitte versuchen Sie es erneut.",
    info: {
      connect: "Kontakt",
      studio: "Info",
      location: "Standort",
      timezone: "Zeitzone",
      response: "Antwortzeit",
      languages: "Sprachen",
    },
    details: {
      location: resumeCopy.de.location,
      timezone: "UTC+3:30 (IRST)",
      response: "Innerhalb von 24 Std.",
      languages: "EN · FA · DE",
    },
    social: {
      github: "GitHub",
      linkedin: "LinkedIn",
      email: person.email,
      phone: person.phone,
      telegram: "Telegram",
      whatsapp: "WhatsApp",
    },
    resumeCta: "Lebenslauf ansehen",
    closingLine: "Eine einzelne Nachricht kann den Anfang von etwas Großem sein.",
  },

  caseStudy: {
    backToProjects: "Zurück zu den Projekten",
    overviewLabel: "Überblick",
    problemLabel: "Problem",
    solutionLabel: "Lösung",
    responsibilitiesLabel: "Meine Rolle",
    techStackLabel: "Technologien",
    challengesLabel: "Herausforderungen",
    outcomeLabel: "Ergebnis",
    lessonsLabel: "Erkenntnisse",
  },

  notFound: {
    title: "Seite nicht gefunden",
    description:
      "Die gesuchte Seite existiert nicht oder wurde verschoben.",
    cta: "Zurück zur Startseite",
  },

  footer: {
    crafted: "Design & Entwicklung von Aisa Lotfi",
    allRights: "Alle Rechte vorbehalten",
    navigate: "Navigation",
    elsewhere: "Anderswo",
  },
};

export default de;
