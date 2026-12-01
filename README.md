# alvarodecastro.dev

Academic website of Alvaro de Castro, live at <https://alvarodecastro.dev>. A static [Astro](https://astro.build) 4 site with TypeScript, Tailwind CSS 3 and MDX, deployed to GitHub Pages.

Conventions for AI coding agents (and a useful checklist for humans) are in [CLAUDE.md](./CLAUDE.md).

## Development

Requires Node.js 20 and npm.

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # astro check && astro build; must pass before committing
npm run preview   # serve dist/
npm run format    # Prettier with prettier-plugin-astro
```

## Structure

```
src/
├── assets/images/   # images processed by astro:assets
├── components/      # academic/, layout/, seo/, ui/, updates/
├── content/         # Markdown/MDX collections (schemas in config.ts)
│   ├── posts/
│   ├── projects/
│   └── publications/
├── data/            # profile, social links, CV entries, updates, navigation
├── layouts/         # BaseLayout, PageLayout, MarkdownLayout, ProjectLayout
├── pages/           # one file per route, plus rss.xml.ts
├── styles/global.css
└── utils/
public/              # files that need a fixed URL (favicon, slides, robots.txt)
scripts/sync-orcid.mjs
```

`config.ts` also defines `talks` and `teaching` collections, but they have no folders or entries yet.

## Content

| What | Where |
|---|---|
| Name, bios, email, portrait | `src/data/profile.ts` |
| Social links | `src/data/social.ts` |
| CV page (education, experience, fellowships, awards, service, languages) | `src/data/experience.ts` |
| News and updates | `src/data/updates.ts` |
| Navigation | `src/data/navigation.ts` |
| Publications | `src/content/publications/YYYY-short-title.md` |
| Projects (body is rendered on the project page) | `src/content/projects/*.md` |
| Blog posts (`draft: true` hides a post) | `src/content/posts/*.md(x)` |

Frontmatter fields and allowed values are defined by the Zod schemas in [`src/content/config.ts`](./src/content/config.ts), and `astro check` reports any mismatch. In a publication's `authors`, the owner's name must match `profile.name` exactly to be shown in bold.

### Updates

`src/data/updates.ts` feeds the home page, `/updates/` and the calendar. Entries are sorted newest first, so add them in any order:

```ts
{
  slug: 'example-seminar-talk', // permanent anchor (/updates/#slug); never change it once published
  date: '2027-03',              // YYYY, YYYY-MM or YYYY-MM-DD: only the precision you can verify
  category: 'Talk',
  title: 'Presented research at Example Seminar',
  description: 'A concise, factual description.',
  location: 'Padova, Italy',    // optional
  links: [{ label: 'Event page', href: 'https://example.org/event' }], // optional
},
```

Only entries with a full date appear on the calendar. The categories are `Research`, `Publication`, `Award`, `Fellowship`, `Talk`, `Conference`, `Event` and `Academic Service`. Their labels and light/dark colours are set in `updateCategoryMeta` in the same file.

### Images

Content images go in `src/assets/images/`. Import them and render them with `astro:assets` (`<Picture>` or `getImage`), which resizes them and serves AVIF/WebP at build time. The portrait, for example, is imported in `src/data/profile.ts` as `profile.photo.image`. Use `public/` only for files that must keep a fixed URL, such as the favicon, slides or a CV PDF.

## Styling

- **Fonts:** Manrope (sans, body) and Newsreader (serif, headings), loaded from Google Fonts in `src/layouts/BaseLayout.astro` and mapped in `tailwind.config.mjs`.
- **Colours:** use the semantic Tailwind tokens defined in `tailwind.config.mjs`, never hex (`text-[#…]`) or palette (`text-gray-600`) classes. Text: `ink`, `body-1`…`5`, `muted`…`muted-5`, `accent`, `signal`. Backgrounds: `paper`, `surface`, `chip`, `inverse`. Borders: `line`, `line-2`, `line-3`. Publication-type and badge tones: `tone-*`. `terracotta` (`#DF5B38`) and `navy` (`#1E3A8A`) are static brand colours that look the same in both themes.
- **Dark mode:** a `dark` class on `<html>`, set by `ThemeToggle.astro` and an inline script in `BaseLayout`, and stored in `localStorage.theme`. Every token is backed by a CSS variable in `src/styles/global.css` (`--rgb-*`, `--veil-*` or `--tone-*`), with its light value in `:root` and its dark value in `html.dark`, so no per-class dark overrides are needed. To add a colour, add a light/dark variable pair there and a token in `tailwind.config.mjs`.
- **Motion:** add `data-reveal` to an element for a scroll reveal. The animation is handled by `src/components/ui/Motion.astro` and is disabled under `prefers-reduced-motion`.

## Deployment

[`.github/workflows/deploy.yml`](./.github/workflows/deploy.yml) runs on every push to `main` (or manually). It runs `npm ci` and `npm run build`, then publishes `dist/` to GitHub Pages. The custom domain is set in `CNAME`, and the site URL in `astro.config.mjs`. Do your work on a feature branch and merge through a pull request, because merging to `main` updates the live site.

## ORCID sync

[`.github/workflows/sync-orcid.yml`](./.github/workflows/sync-orcid.yml) runs every Monday at 08:00 UTC and can also be run manually, with an optional dry run. It calls [`scripts/sync-orcid.mjs`](./scripts/sync-orcid.mjs), which reads the public ORCID record and creates one Markdown file in `src/content/publications/` for each work not already present (matched by DOI or file slug). The workflow then opens a pull request from an `orcid-sync/YYYYMMDD` branch. The script never edits or deletes existing files.

- **Secrets:** `ORCID_ID` and `OWNER_NAME` (your name exactly as it appears in ORCID author lists). Actions also needs read and write workflow permissions.
- **Before merging:** ORCID data is often incomplete. Check the authors, fill in or fix the venue, add tags and links (PDF, BibTeX), and remove the generated TODO comments.
- **Local run:**

  ```bash
  ORCID_ID=0000-0000-0000-0000 OWNER_NAME="Your Name" DRY_RUN=true node scripts/sync-orcid.mjs
  ```

## Licence

MIT. See [LICENSE](./LICENSE).
