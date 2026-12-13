import { copyFileSync, existsSync, mkdirSync, mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { getResume, pdfLanguages, pdfProjectSlugs, resumePdfPath } from "../src/data/resume.ts";

const browser = process.env.CHROMIUM_PATH ?? [
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "/usr/bin/chromium",
  "/usr/bin/google-chrome",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
].find(existsSync);
if (!browser) throw new Error("Set CHROMIUM_PATH to a Chromium, Chrome or Edge executable.");

const root = fileURLToPath(new URL("../", import.meta.url));
const temporary = mkdtempSync(join(tmpdir(), "portfolio-resume-"));
const escapes = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
const escape = (value) => String(value).replace(/[&<>"']/g, (character) => escapes[character]);
const link = (href, value) => `<a href="${escape(href)}">${escape(value)}</a>`;
const bullets = (items) => `<ul>${items.map((item) => `<li>${escape(item)}</li>`).join("")}</ul>`;
const heading = (value) => `<h2>${escape(value)}</h2>`;

function renderResume(locale) {
  const resume = getResume(locale);
  const { labels } = resume;
  const projects = resume.projects.filter(({ slug }) => pdfProjectSlugs.includes(slug));
  const projectEntries = (items) => items.map((project) => `
    <section>
      <h3>${project.href ? link(project.href, project.name) : escape(project.name)} — ${escape(project.title)}</h3>
      <p class="meta">${escape(project.status)} · ${escape(project.stack.join(", "))}</p>
      ${bullets(project.bullets)}
    </section>`).join("");
  return `<!doctype html>
<html lang="${locale}">
<head>
<meta charset="utf-8">
<title>${escape(resume.name)} · ${escape(labels.page)}</title>
<style>
  @page { size: A4; margin: 15mm 17mm; }
  body { margin: 0; color: #141414; font: 10.5pt/1.36 Arial, sans-serif; }
  h1, h2, h3, p, ul { margin: 0; }
  h1 { font-size: 24pt; line-height: 1.15; }
  h2 { font-size: 13pt; margin-top: 11pt; margin-bottom: 4pt; border-bottom: .5pt solid #767676; break-after: avoid; }
  h3 { font-size: 10.75pt; }
  header p { margin-top: 4pt; }
  section { break-inside: avoid; margin-top: 6pt; }
  ul { padding-inline-start: 13pt; margin-top: 2pt; }
  .meta { color: #333; }
  p.skill { margin-bottom: 2pt; }
  a { color: #174564; text-decoration: underline; }
  .second-page { break-before: page; }
</style>
</head>
<body>
<header>
<h1>${escape(resume.name)}</h1>
<p><strong lang="en">${escape(resume.title)}</strong> · ${escape(resume.location)}</p>
<p>${resume.contacts.slice(3).map(({ href, text }) => link(href, text)).join(" · ")}</p>
<p>${resume.contacts.slice(0, 3).map(({ href, text }) => link(href, text)).join(" · ")}</p>
</header>
${heading(labels.summary)}
<p>${escape(resume.summary)}</p>
${heading(labels.experience)}
${resume.experience.map((entry) => `<section>
<h3>${escape(entry.role)}</h3>
<p class="meta">${escape([entry.company, entry.organization, entry.period].filter(Boolean).join(" · "))} · ${link(entry.website.href, entry.website.label)}</p>
${bullets(entry.bullets)}
</section>`).join("")}
${heading(labels.projects)}
${projectEntries(projects.slice(0, 3))}
<div class="second-page">
${heading(labels.projects)}
${projectEntries(projects.slice(3))}
${heading(labels.skills)}
${resume.skills.map(({ label, items }) => `<p class="skill"><strong>${escape(label)}</strong> — ${escape(items.join(", "))}</p>`).join("")}
${heading(labels.education)}
<p>${escape(resume.education)}</p>
${heading(labels.languages)}
${bullets(resume.languageLevels)}
</div>
</body>
</html>`;
}

let chromiumBrowser;
try {
  const playwright = process.env.PLAYWRIGHT_MODULE
    ? pathToFileURL(resolve(process.env.PLAYWRIGHT_MODULE)).href
    : "playwright";
  const { chromium } = await import(playwright);
  chromiumBrowser = await chromium.launch({ executablePath: browser });
  const page = await chromiumBrowser.newPage();
  for (const locale of pdfLanguages) {
    await page.setContent(renderResume(locale), { waitUntil: "load" });
    await page.pdf({
      path: join(temporary, `resume-${locale}.pdf`),
      preferCSSPageSize: true,
      tagged: true,
    });
  }
  for (const locale of pdfLanguages) {
    const destination = resolve(root, "public", `.${resumePdfPath(locale)}`);
    mkdirSync(dirname(destination), { recursive: true });
    copyFileSync(join(temporary, `resume-${locale}.pdf`), destination);
    console.log(`Generated ${resumePdfPath(locale)}`);
  }
} finally {
  await chromiumBrowser?.close();
  rmSync(temporary, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
}
