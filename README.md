# Katovia Games

**Simple Games. Beautiful Experiences.** A static, bilingual browser-game platform built with Vite and native browser game runtimes.

## Source of truth

`src/catalog/library.json` is the single authoring catalog for every PLAY, daily and challenge game. Cards, localized routes, category pages, search fields, sorting, random play, recommendations, metadata and sitemap entries derive from it. Adding a game does not require a layout or navigation change.

The main renderer is `scripts/render-site.mjs`; `scripts/routes.mjs` defines generated page families. `site/` contains generated source HTML. `dist/` is the exact publication tree.

## Develop and verify

Node.js 22.12+ is required. Browser tests use installed Chrome; `PLAYWRIGHT_CHANNEL=msedge` selects installed Edge.

```sh
npm ci
npm run dev
npm run build
npm run check
npm run test:browser
npm run test:dev
```

`npm run preview` serves the production artifact at localhost:4173. `npm run qa` builds and runs all checks. Builds do not deploy.

## Add a game

1. Add one entry to `src/catalog/library.json`, using an existing entry as a schema example. Give it a unique ID, stable EN/TR routes, categories, device support, release date, bilingual names, SEO title/description/target phrases, CTA and instructions. `featuredRank` controls the curated order; optional `popularRank` is reserved for observed demand.
2. Supply the runtime. A `standalone` entry points to a folder containing `en.html`, `tr.html` and `assets/` with the existing game script and stylesheet. Each HTML template must contain the playable `#game` or `#stage` element. The renderer extracts that stage and applies the shared shell. A `hosted` entry points to a versioned build under `game-builds/`, whose files must be added to the integrity manifest. The runtime is embedded without changing its storage or mechanics.
3. Supply original cover artwork at `src/covers/<id>.svg`. Use no third-party images, fonts or traced copyrighted art. Render the cover variants with `npm run covers:render` (optional authoring tools: installed Chrome, Python and Pillow). Commit `<id>-320.webp`, `<id>-640.webp` and the 1200×675 sharing PNG. Existing covers and their provenance are documented in `docs/cover-provenance.json`.
4. Run build and checks. The game automatically appears in its categories, library search, recent-game sorting, language pages, random-game pool and sitemap. No card-template or page-layout edit is needed.

`activity`, `daily` and `duel` entries adapt the existing native runtimes. Their mechanics, namespaces and share formats remain unchanged.

## Localization and SEO

English lives at the existing root URLs. Turkish pages have `/tr/` equivalents with reciprocal hreflang and self canonicals. Saved language choice remains supported. In-progress native daily games, activities and Language Forge can switch language without resetting their state.

All existing active publication URLs remain available, including `/today/` anchors, `/challenge/`, `/d/` share links, game builds and Language Forge. Indexable descriptions and instructions are static HTML. Personal `/d/` pages stay noindex and are excluded from the sitemap. Keywords are editorial/search data, never a `meta keywords` tag. Structured data contains no invented ratings.

`docs/revision-baseline.json` protects previous canonical identities and original runtime hashes. Search Console was reviewed before the revision. Detailed account metrics remain in ignored local QA files; the organic landing-page titles for Koi Pond, Pixel Piano and Particle Universe are protected by tests. Previously retired tools and content remain retired.

## Performance and covers

The catalog grid uses 2/3/4/5/6 columns across phone, portrait tablet, landscape tablet, desktop and wide-desktop breakpoints. Images have explicit 16:9 dimensions, responsive WebP variants and lazy loading outside the initial showcase. Main-game bundles are lazy-loaded; standalone scripts load only on their game pages.

`node scripts/measure-web-vitals.mjs` measures cold-context laboratory LCP, CLS and Event Timing. It reports the exact network/CPU simulation. These results are not field INP; field Core Web Vitals requires sufficient real-user data. Size budgets apply to initial homepage assets, with all game bundles reported separately.

## Publish

After all checks pass and reviewed source is committed:

```sh
python scripts/publish-pages.py prepare
python scripts/publish-pages.py publish
python scripts/publish-pages.py status
python scripts/publish-pages.py verify
```

The helper uses existing Git credentials only in memory. It checks the current Pages branch/domain/HTTPS configuration, prepares an exact artifact tree and a forward rollback commit, refuses concurrent production changes, and verifies served bytes plus retired URLs. It preserves the existing hosting infrastructure. A deployment failure can be reverted with `python scripts/publish-pages.py rollback` while that release is still current.

Intro work is explicitly outside this revision. Existing in-game intros remain part of the unchanged game builds.
