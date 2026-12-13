# Resume PDFs

The three web versions and both PDFs read from `src/data/resume.ts`. After editing the data, regenerate PDFs before running the production build.

Run `node scripts/generate-resumes.mjs` with Node.js 22.18 or newer, Playwright resolvable as a package, and a local Chromium, Chrome or Edge installation. Set `PLAYWRIGHT_MODULE` to the absolute path of a separate Playwright installation's `index.mjs` if needed. Set `CHROMIUM_PATH` when the browser is installed in a nonstandard location.

Check that each PDF contains two A4 pages with selectable text and that its contact and project links work. The German and English downloads are served from `public/resume`.
