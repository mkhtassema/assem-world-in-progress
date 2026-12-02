# ASSEM: A World in Progress

A personal website built as a floating museum that is still under construction.
Solid stone is what exists. Drafted outlines are what is still to come.

## Run it
Requires Node 20.19+ or 22.12+.

    npm install
    npm run dev        # local development
    npm run build      # type check + production build in dist/
    npm run preview    # serve the production build

## Make it yours

| What | Where |
| --- | --- |
| Email, LinkedIn, GitHub, other links | `src/config/site.ts` |
| Text in English / Russian / Kazakh | `src/content/en`, `ru`, `kz` (`index.ts`) |
| Project links, technologies, covers | `src/content/shared.ts` |
| Timeline dates, order, links | `src/content/shared.ts` |
| Colours and fonts | `src/styles/tokens.css` and `src/experience/palette.ts` (3D) |
| Positions of the 3D exhibits | `src/experience/layout.ts` |

**Content rules:** add only facts the owner has confirmed, in all three languages. Never publish grades,
phone numbers, home address, identity numbers or documents. An empty contact, link, date or optional text
block is hidden. External links must start with `https://`.

**Add a project:** add its id to `ProjectId` and an entry to `projects` in `shared.ts`, then add its
text under `projects.items` in each language. `npm run build` fails if a language is missing it.

**Add a timeline entry:** the same steps with `JourneyId`, `journey` and `journey.items`.

**Add education:** add objects to `about.education` in each language.

**Cover image:** put it in `public/images/` and set `cover: 'images/my-cover.jpg'` (about 1600 px wide, WebP or JPEG).

## Please check before publishing
- The Russian and Kazakh text was written by an AI. Have it reviewed, especially the Kazakh.
- The owner has not yet confirmed the wording of the introduction, value descriptions, exhibit stories,
  course name translations and project descriptions.
- The Biometric Vision internship tasks come from the owner's own list; its dates have not been provided.
- By the owner's choice the previous school is omitted. The owner has no achievements or certificates to list.
- Set a social sharing image and the final address in `index.html` once there is a domain.
- The brief asks for the previous high school and achievements; both are omitted by the owner's choice (see `docs/02_CONTENT_AND_PRIVACY.md`).

## Routes
`/` `/entry` `/explore` `/about` `/exploration` `/projects` `/projects/:id` `/journey` `/beyond` `/connect`
`?lang=ru` or `?lang=kz` opens a language directly. `?webgl=off` previews the non-3D fallback.

## Hosting
- **InfinityFree / any Apache host:** run `npm run build`, upload the *contents* of `dist/` (including the hidden file `.htaccess`) to `htdocs/`. `.htaccess` makes direct URLs work and sets the security headers. Step by step: `docs/07_DEPLOYMENT.md`.
- **GitHub Pages:** a `404.html` copy is generated. For a project site, build with `VITE_BASE=/repo-name/`. Deep links load, but GitHub returns them with HTTP status 404.
- **Hosts without rewrite rules:** build with `VITE_ROUTER=hash VITE_BASE=./`.

## Tests
    npm run build
    pip install playwright && playwright install chromium
    python3 tests/run_all.py                              # against the local build
    python3 tests/run_all.py https://YOUR-SITE.example    # against the deployed site

Results are written to `tests/results/`. Test IDs are linked to requirements in `docs/03_TRACEABILITY.md`.

## Documentation (`docs/`)
| File | Content |
|---|---|
| `01_REQUIREMENTS.md` | functional and non-functional requirements, user stories, acceptance criteria, backlog, iterations |
| `02_CONTENT_AND_PRIVACY.md` | content inventory, personal-data classification, risk assessment, contact method |
| `03_TRACEABILITY.md` | requirement -> story -> test -> result |
| `04_DESIGN.md` | sitemap, wireframes, diagrams, architecture, language switching, storage, decisions, licences |
| `05_TEST_PLAN.md` | automated and manual tests, security review |
| `06_AI_USE.md` | how AI was used, context engineering, agent review, accepted / corrected / rejected suggestions |
| `07_DEPLOYMENT.md` | deployment steps and release checklist |
| `diagrams/` | PlantUML source and rendered images |

## Licence
MIT for the code (`LICENSE`); third-party packages in `THIRD_PARTY_LICENSES.md`.

## Structure
    src/config      owner settings and the list of rooms
    src/content     all text and data, one folder per language
    src/i18n        language switching
    src/experience  the 3D world: sculptures, camera, controls
    src/components  navigation, entrance, shared pieces
    src/pages       one file per room
    src/styles      design tokens and global styles

## Design and technical notes
- One persistent canvas: changing page moves the camera instead of reloading the scene.
- All geometry is generated in code, so there are no model or texture downloads.
- The 3D engine loads separately. Pages stay usable if it fails, and a static map replaces it.
- Rendering pauses when the tab is hidden, the menu is open, or content covers the scene.
- Phones get a lower pixel ratio, no shadow maps and fewer fragments.
- With `prefers-reduced-motion`, floating and camera flights stop and frames are drawn on demand.
- Hidden surprise: type `assem`, or tap the central monument five times.

**Fonts.** Instrument Serif and Space Mono have no Cyrillic, and the Manrope package used here lacks
several Kazakh letters. Cyrillic headlines use Cormorant Garamond, Cyrillic labels use IBM Plex Mono,
and Kazakh body text uses Onest. All fonts are bundled with the site.

**Libraries.** GSAP, Framer Motion and Drei were left out: CSS transitions and a small camera rig
cover what this design needs.
