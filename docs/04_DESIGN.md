# 04. Design

## 1. Sitemap
Source: `diagrams/sitemap.mmd` (Mermaid), image `diagrams/sitemap.png`.

![sitemap](diagrams/sitemap.png)

The first visit starts on `/entry` (entrance with language buttons); later visits in the same tab go straight to `/`.

## 2. Wireframes (low fidelity)

**Desktop (1366 px)**
```
+----------------------------------------------------------------------------------+
| [A]SSEM                                   EN RU KZ  (o)theme   [Menu]            |
|                                                                                  |
|                      ( 3D museum fills the background )                          |
|                                                                                  |
|  ASSEM                                                                           |
|  A World in Progress                                                             |
|  "A space where ideas, experiences, ..."          [Explore the world] [Walk]     |
+----------------------------------------------------------------------------------+
| Room page (About ...)                                                            |
|  Title (serif, large)                                                            |
|  lead sentence                                      +------------------------+   |
|  ---- section ----                                  | small 3D / drawing     |   |
|  text column (max 40em)                             +------------------------+   |
|  lists: subjects, timeline, topics                                               |
|  [ Next room ]                                                                   |
+----------------------------------------------------------------------------------+
```

**Mobile (320-414 px)**
```
+----------------------+      +----------------------+
| [A]SSEM  EN RU KZ [=]|      | Title                |
|                      |      | lead                 |
|  (3D background)     |      | -- section --        |
| ASSEM                |      | text (full width)    |
| A World in Progress  |      | list items stacked   |
| intro text           |      | [ Next room ]        |
| [Explore the world]  |      +----------------------+
| [Take the guided walk]|
+----------------------+
```
The menu opens as a full-screen dialog with the six rooms, language buttons and theme switch.

## 3. Diagrams
- **Sequence diagram, language switching:** `diagrams/sequence-language-switch.mmd` / `.png`
- **Component diagram, architecture:** `diagrams/component-architecture.mmd` / `.png`
- **Class diagram, content model:** `diagrams/class-content-model.mmd` / `.png`

![sequence](diagrams/sequence-language-switch.png)
![components](diagrams/component-architecture.png)
![classes](diagrams/class-content-model.png)

Mermaid was chosen over PlantUML because it renders directly in GitHub Markdown and needs only Node (`npx @mermaid-js/mermaid-cli`). Regenerate: `mmdc -i file.mmd -o file.png`.

## 4. Architecture
- **Static single-page application.** React renders every page in the browser; the host only serves files. There is no server code, database or API, so there is nothing to attack on the server and almost nothing to maintain.
- **Routing:** `react-router-dom` with real paths (`/about`). Apache `.htaccess` sends unknown paths to `index.html`; a hash router build is the fallback for hosts that cannot rewrite.
- **3D layer:** three.js through @react-three/fiber, loaded lazily after the first screen. One persistent canvas sits behind all pages; the camera flies between rooms. When WebGL is missing or lost, `FallbackMap` lists the rooms.
- **Styling:** CSS Modules and design tokens (`src/styles/tokens.css`) for colours, type and spacing; light and dark themes.
- **Fonts:** bundled with `@fontsource` (no request to a font server). Instrument Serif has no Cyrillic, so the heading font stack falls back to Cormorant Garamond for Russian and Kazakh.

## 5. Language switching
- Dictionaries: `src/content/{en,ru,kz}/index.ts`, all typed by `Content` in `types.ts`; a missing key is a build error.
- `LanguageContext` picks the start language in this order: `?lang=` in the address, saved `assem.lang`, `en`.
- On a switch it removes `?lang=` from the address, fades briefly, updates state, sets `<html lang>` (`en`, `ru`, `kk`) and saves the choice. See the sequence diagram.
- `App.tsx` sets `document.title` and the `<meta name="description">` from the active dictionary, so browser tabs, bookmarks and search previews follow the language.
- Static `index.html` carries English defaults and a three-language `<noscript>` message (UTF-8 declared in the first bytes).

## 6. Storage
Only three keys, wrapped by `utils/storage.ts` that never throws (private mode, blocked storage): `assem.lang`, `assem.theme` (localStorage), `assem.entered` (sessionStorage). No cookies. No server storage. See `02_CONTENT_AND_PRIVACY.md` section 6.

## 7. Design decisions and trade-offs

| ID | Decision | Alternatives | Why chosen | Trade-off accepted |
|---|---|---|---|---|
| D-01 | **Static SPA, no backend** | PHP/WordPress on InfinityFree; Next.js server | Free hosting is static-friendly; no data collected; very small attack surface; fast | No contact form, no server-side search; first load runs JavaScript (mitigated by `<noscript>` message and small initial bundle) |
| D-02 | **Typed per-language content files** instead of a JSON i18n library (i18next) | i18next + JSON; CMS | No extra dependency (less to license and to secure); TypeScript fails the build when a translation is missing | Editing text means editing code files (explained in README) |
| D-03 | **3D museum as optional layer** over fully usable HTML pages | 3D-only site; plain pages only | Gives the site a memorable character while keeping accessibility, SEO-like readability and low-end devices working | More code (fallback map, context-loss handling, tests) |
| D-04 | **Contact via LinkedIn and GitHub only** (no form, no e-mail) | Contact form; public e-mail | No personal data collected, no spam handling, no server | Visitors need an account to message on LinkedIn |
| D-05 | **Strict CSP with `script-src 'self'`** | No CSP; CSP with `unsafe-inline` | Stops injected scripts; inline theme script moved to `theme.js` | `style-src 'unsafe-inline'` is still needed for React inline styles; a bad CSP can blank the site, so the `.htaccess` says which line to comment out first |
| D-06 | **Bundled fonts**, not Google Fonts | Google Fonts CDN | No third-party request, GDPR-friendly, works offline | Larger repository; fonts without Cyrillic need a fallback |
| D-07 | **Path routes + `.htaccess`** with hash-router fallback | Hash routes only | Clean addresses (`/about`) and per-page titles | Needs Apache rewrite support (InfinityFree has it) |
| D-08 | **Kazakh `lang="kk"`** not `kz` | `kz` | `kk` is the ISO 639-1 code; `kz` is the country code and screen readers would not pick the voice | UI code uses `kz`, HTML uses `kk` (mapped in one table) |

## 8. Licences
Code: MIT (`LICENSE`). Dependencies: MIT, Apache-2.0, OFL-1.1 (fonts), MPL-2.0 (axe-core, dev only): `THIRD_PARTY_LICENSES.md`. No images or 3D models from outside. Personal texts: (c) Assem.
