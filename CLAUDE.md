# CLAUDE.md

Academic portfolio of Alvaro de Castro (MSCA Doctoral Fellow, PhD student, SPRITZ group, University of Padua).
Live at https://alvarodecastro.dev. Static Astro site deployed to GitHub Pages.

## Commands

- `npm run dev`: dev server at http://localhost:4321
- `npm run build`: `astro check && astro build`. This must pass before any commit.
- `npm run preview`: serve the built `dist/`
- `npm run format`: Prettier (with prettier-plugin-astro)

## Stack

Astro 4 (static output, View Transitions), strict TypeScript (`@/*` maps to `src/*`), Tailwind 3 with `@tailwindcss/typography`, MDX, `@astrojs/sitemap`, `@astrojs/rss`. Fonts are Manrope (sans) and Newsreader (serif), loaded from Google Fonts in `src/layouts/BaseLayout.astro`.

## Where things live

| Content | File |
|---|---|
| Name, title, bios, email, photo, CV path | `src/data/profile.ts` |
| Social links | `src/data/social.ts` |
| Education, experience, fellowships, awards, service, languages (CV page) | `src/data/experience.ts` |
| News and updates (home page, `/updates/`, calendar) | `src/data/updates.ts` |
| Main nav and the "More" menu | `src/data/navigation.ts` |
| Research areas for `/research` (currently all commented out) | `src/data/research.ts` |
| Home research-focus items (hard-coded) | `src/pages/index.astro` (`focusAreas`) |
| Publications, projects, blog posts | `src/content/{publications,projects,posts}/` |
| Collection schemas (Zod) | `src/content/config.ts` |
| SEO defaults and JSON-LD | `src/utils/seo.ts`, `src/components/seo/SEO.astro` |
| Global styles, theme variables, dark-mode overrides | `src/styles/global.css` |

The `talks` and `teaching` collections are defined in the schema but have no folders or entries yet.

## Conventions

- **Facts:** never invent academic facts (dates, venues, co-authors, awards, DOIs). If something isn't in the repo or given by the user, ask.
- **Author name:** in publication `authors`, the owner's name must exactly match `profile.name` ("Alvaro de Castro") for it to render in bold.
- **Update dates:** use only the precision you can verify (`YYYY`, `YYYY-MM` or `YYYY-MM-DD`). Only full dates appear on the calendar. Never change an update's `slug` once published, because slugs are permanent anchors.
- **Publication files:** name them `YYYY-short-title.md`. Files from the ORCID sync need review: fix the venue, add tags, and remove the TODO comments.
- **Dark mode:** a class `dark` on `<html>`, set by `ThemeToggle.astro` and an inline script in `BaseLayout`, persisted in `localStorage.theme`. Components mostly use hard-coded hex Tailwind classes such as `text-[#172033]`. `global.css` remaps each one under `html.dark [class~="..."]`. **If you add a new hex colour class, add its dark override too**, or use an existing remapped class or a CSS variable (`--color-*`).
- **Reveal animations:** add `data-reveal` (optionally with `style="--reveal-delay: 80ms"`) for scroll reveals, handled by `src/components/ui/Motion.astro`. Respect `prefers-reduced-motion`.
- **Accessibility:** keep semantic headings, `aria-labelledby` on sections, and visible focus states. External links get `target="_blank" rel="noopener noreferrer"`. Meaning must never depend on colour alone.
- **Images:** content images live in `src/assets/images/` and are rendered with `astro:assets` (`<Picture>`/`getImage`) so they are resized and served as AVIF/WebP. Only put files in `public/` that must keep a fixed URL (favicon, slides, CV PDF). The portrait is imported in `src/data/profile.ts` as `profile.photo.image`.
- **Writing:** concise, factual, academic British/European English. Avoid hype.

## Workflow

- Work on a feature branch. Pushing or merging to `main` deploys to production through `.github/workflows/deploy.yml`.
- `.github/workflows/sync-orcid.yml` runs every Monday and opens pull requests on `orcid-sync/*` branches with new publications.
- Never commit `.agents/`, `.artifacts/`, `skills-lock.json`, `dist/` or `.astro/`. All are gitignored.
- After any UI change, run `npm run build` and check the affected pages in both light and dark themes, at desktop and mobile widths.
- Agent skills in `.agents/skills/` (astro, accessibility, seo, core-web-vitals, frontend-design, and others) can be consulted for guidance.

## Known issues backlog (as of 2026-11-30)

1. `profile.cv` points to `/cv.pdf`, which is missing from `public/`, so the CV download button is broken.
2. `/research`, `/talks` and `/teaching` are built and in the sitemap but empty.
3. Data inconsistencies:
   - The MSCA/PhD start is "Oct 2026" in `experience.ts` but `2026-11-01` in `updates.ts`.
   - The SaT-CPS paper has venue "Crossref" and still has its ORCID TODOs.
   - The thesis has `year: 2025` but was defended in Mar 2026.
   - The ANPR publication has the typo "comprenhensive".
   - The Vilnius education description duplicates the UCAM one.
4. No default `ogImage` is set, so social shares have no preview image.
5. `README.md` is outdated: it says Inter/Charter fonts and lists talks/teaching folders that don't exist.
6. Candidate refactors: move dark mode to CSS-variable-based Tailwind tokens, and upgrade to Astro 5.
