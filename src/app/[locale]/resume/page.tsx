import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { isLocale, locales } from "@/i18n/config";
import { getResume, pdfLanguages, person, resumePdfPath } from "@/data/resume";
import styles from "./resume.module.css";

interface Props {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const { labels, summary } = getResume(locale);
  const url = (language: string) => `${person.site}/${language}/resume`;
  return {
    title: labels.page,
    description: summary,
    alternates: {
      canonical: url(locale),
      languages: { en: url("en"), de: url("de"), fa: url("fa"), "x-default": url("fa") },
    },
  };
}

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className={styles.section}>
      <h2>{title}</h2>
      {children}
    </section>
  );
}

function Bullets({ items }: { items: readonly string[] }) {
  return <ul className={styles.bullets}>{items.map((item) => <li key={item}>{item}</li>)}</ul>;
}

export default async function ResumePage({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const resume = getResume(locale);
  const { labels } = resume;
  const preferred = locale === "de" ? "de" : "en";
  const downloads = preferred === "de" ? [...pdfLanguages].reverse() : pdfLanguages;

  return (
    <article className={styles.resume} aria-labelledby="resume-name">
      <Link href={`/${locale}`} className={styles.back}>{labels.back}</Link>
      <header className={styles.header}>
        <div>
          <h1 id="resume-name">{resume.name}</h1>
          <p className={styles.title} lang={locale === "fa" ? "fa" : "en"}>{resume.title}</p>
          <p className={styles.muted}>{resume.location}</p>
          <ul className={styles.contacts}>
            {resume.contacts.map(({ label, href }) => (
              <li key={href}><a href={href}><bdi className={href === person.site ? undefined : styles.contactText} dir={href === person.site ? undefined : "ltr"}>{label}</bdi></a></li>
            ))}
          </ul>
        </div>
        <div className={styles.downloads}>
          {downloads.map((language) => (
            <a key={language} href={resumePdfPath(language)} hrefLang={language} download>
              {language === "en" ? labels.enPdf : labels.dePdf}
            </a>
          ))}
        </div>
      </header>

      <Section title={labels.summary}><p>{resume.summary}</p></Section>

      <Section title={labels.experience}>
        <ol className={styles.entries}>
          {resume.experience.map((entry) => (
            <li key={entry.company}>
              <h3>{entry.role}</h3>
              <p className={styles.muted}>{[entry.company, entry.organization, entry.period].filter(Boolean).join(" · ")}</p>
              <Bullets items={entry.bullets} />
              <a className={styles.projectLink} href={entry.website.href}><bdi>{entry.website.label}</bdi></a>
            </li>
          ))}
        </ol>
      </Section>

      <Section title={labels.projects}>
        <ul className={styles.entries}>
          {resume.projects.map((project) => (
            <li key={project.slug}>
              <h3><bdi lang="en">{project.name}</bdi> — {project.title}</h3>
              <p className={styles.muted}>{project.status}</p>
              <Bullets items={project.bullets} />
              <p className={styles.stack} lang="en" dir="ltr">{project.stack.join(" · ")}</p>
              {project.href && <a className={styles.projectLink} href={project.href}>{labels.website} <bdi>{project.name}</bdi></a>}
            </li>
          ))}
        </ul>
      </Section>

      <Section title={labels.skills}>
        <dl className={styles.skills}>
          {resume.skills.map(({ label, items }) => (
            <div key={label}><dt>{label}</dt><dd lang="en" dir="ltr">{items.join(", ")}</dd></div>
          ))}
        </dl>
      </Section>

      <Section title={labels.education}><p>{resume.education}</p></Section>
      <Section title={labels.languages}><Bullets items={resume.languageLevels} /></Section>
    </article>
  );
}
