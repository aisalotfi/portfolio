import { getResume, person, resumeCopy } from "@/data/resume";
import type { Dictionary } from "../types";

export const en: Dictionary = {
  meta: {
    title: `${resumeCopy.en.name} | ${resumeCopy.en.title}`,
    description: resumeCopy.en.summary,
    keywords:
      "full-stack developer, web developer, mobile developer, React developer, Next.js developer, NestJS, React Native, TypeScript, PostgreSQL, Supabase, Aisa Lotfi",
  },

  nav: {
    work: "Work",
    experience: "Experience",
    skills: "Skills",
    about: "About",
    contact: "Contact",
    name: resumeCopy.en.name,
    toggleMenu: "Toggle menu",
    resume: "Resume",
  },

  common: {
    skipToContent: "Skip to content",
    liveSite: "Live Site",
    github: "GitHub",
    caseStudy: "Case Study",
    featured: "Featured",
  },

  hero: {
    badge: "Open to work",
    name: resumeCopy.en.name,
    role: resumeCopy.en.title,
    tagline: "I build full-stack applications for scheduling, commerce and private galleries, from the interface and API to the database and deployment.",
    ctaWork: "View My Work",
    ctaContact: "Contact Me",
    socialsLabel: "Find me on",
    facts: [
      { value: "Web + Mobile", label: "Product platforms" },
      { value: "1 Year", label: "Industry internship" },
      { value: "Hamedan, IR", label: "UTC+3:30 · Remote-friendly" },
    ],
  },

  projects: {
    sectionLabel: "All Projects",
    headline1: "Featured",
    headline2: "projects.",
    description:
      "My complete project collection—from full-stack products and mobile apps to focused interface experiences.",
    outcomesLabel: "Outcomes",
  },

  experience: {
    sectionLabel: "Professional Experience",
    headline1: "Where I've",
    headline2: "worked.",
    description:
      "Hands-on experience building real software in a professional environment.",
    items: getResume("en").experience.map((entry) => ({ ...entry, description: entry.bullets.join(" ") })),
  },

  skills: {
    sectionLabel: "Technical Skills",
    headline1: "Tools I use",
    headline2: "to build.",
    description:
      "An overview of the technologies and practices I work with across web, backend, and mobile development.",
    coreLabel: "Core stack",

  },

  about: {
    sectionLabel: "About Me",
    headline: "Interface to database, one codebase at a time.",
    subheadline: resumeCopy.en.title,
    bio: [
      "I'm Aisa Lotfi, a full-stack web and mobile developer. I take products from the interface through application logic to the backend, the database, and deployment — and I care about how each of those layers works together.",
      "My focus is on usability, performance, and clean architecture: code that is maintainable, interfaces that feel fast, and products that solve a real problem rather than demoing features.",
      "Alongside a year of professional internship experience, I study Computer Engineering and keep shipping — freelance client work, personal products, and continuous refactoring of my own tools.",
    ],
    quote: "~ Simple, honest engineering.",
    disciplines: {
      title: "How I can help",
      items: [
        "Web Applications",
        "Mobile Apps",
        "REST APIs & Backends",
        "Databases",
        "UI Implementation",
        "Deployment",
      ],
    },
    principles: {
      title: "Working principles",
      items: [
        "Clarity first — readable code and honest estimates.",
        "Performance is a feature, not an afterthought.",
        "Understand the problem before writing any code.",
      ],
    },
  },

  contact: {
    headline1: "Let's build",
    headline2: "something great.",
    badge: "Open to work",
    description:
      "For full-time roles, freelance projects, or collaborations — reach out via email or the form below. I usually reply within 24 hours.",
    formTitle: "Send a message",
    fields: {
      name: "Your Name",
      email: "Your Email",
      message: "Your Message",
    },
    placeholders: {
      name: "What's your name?",
      email: "Email address",
      message: "Tell me about your project or role...",
    },
    submit: "Send Message",
    sending: "Sending...",
    sent: "Message sent successfully!",
    error: "Something went wrong. Please try again.",
    info: {
      connect: "Connect",
      studio: "Info",
      location: "Location",
      timezone: "Time zone",
      response: "Response time",
      languages: "Languages",
    },
    details: {
      location: resumeCopy.en.location,
      timezone: "UTC+3:30 (IRST)",
      response: "Within 24h",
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
    resumeCta: "View Resume",
    closingLine: "A single message can start something great.",
  },

  caseStudy: {
    backToProjects: "Back to projects",
    overviewLabel: "Overview",
    problemLabel: "Problem",
    solutionLabel: "Solution",
    responsibilitiesLabel: "My Role",
    techStackLabel: "Technologies",
    challengesLabel: "Challenges",
    outcomeLabel: "Result",
    lessonsLabel: "Lessons Learned",
  },

  notFound: {
    title: "Page not found",
    description: "The page you're looking for doesn't exist or has been moved.",
    cta: "Back to home",
  },

  footer: {
    crafted: "Designed & built by Aisa Lotfi",
    allRights: "All rights reserved",
    navigate: "Navigate",
    elsewhere: "Elsewhere",
  },
};
