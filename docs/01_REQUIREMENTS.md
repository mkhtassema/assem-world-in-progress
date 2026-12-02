# 01. Requirements

Project: **ASSEM, a personal website** (TSIS #01, Software Engineering, KBTU). Owner and only stakeholder representing the visitor: Assem.
Audience: teachers and classmates (primary), future employers and recruiters, friends and family.
Priority scale: **M** = must, **S** = should, **C** = could (MoSCoW).

## 1. Functional requirements

| ID | Requirement | Prio |
|---|---|---|
| FR-01 | The home page shows a short introduction of the owner and a language selector (English, Russian, Kazakh) without scrolling. | M |
| FR-02 | The site offers three complete languages. Navigation, buttons, headings, accessible names, page titles and descriptions are translated, not only the body text. | M |
| FR-03 | Switching language keeps the visitor on the same page, sets the HTML `lang` attribute and is remembered for the next visit. | M |
| FR-04 | An "About" page shows the owner, values, university (KBTU), major (Information Systems), study years, completed and current subjects, and plans. | M |
| FR-05 | An "Exploration" page lists areas of interest and learning; a "Beyond" page lists life outside work (languages, sport, books, free time). | M |
| FR-06 | A "Projects" page lists projects; each project opens a detail page with description, role, technologies and a link to its public repository. | M |
| FR-07 | A "Journey" page shows study, internship and project milestones as a timeline that can be filtered by type. | S |
| FR-08 | A "Connect" page offers professional contact (LinkedIn, GitHub) and a short privacy statement. | M |
| FR-09 | Every page has a unique, meaningful title; every page can be opened directly by URL; unknown URLs show a helpful 404 page. | M |
| FR-10 | The 3D "museum" is an optional layer: every room must also be reachable from a plain list/map if 3D is unavailable. | M |
| FR-11 | The visitor can choose light or dark theme; the choice is remembered. | C |
| FR-12 | A menu gives access to every page from every page, with keyboard operation. | M |

## 2. Non-functional requirements

| ID | Category | Requirement (measurable) |
|---|---|---|
| NFR-01 | Accessibility | Meets WCAG 2.2 AA in practice: keyboard operation, visible focus, skip link, text contrast, names for controls, reduced-motion support. axe-core reports 0 violations on every page, theme and language. |
| NFR-02 | Performance | Initial download (HTML, CSS, JS needed for first screen) <= 150 kB gzip. The 3D code loads afterwards and only when the browser can use it. |
| NFR-03 | Responsiveness | No horizontal scrolling and a usable menu from 320 px to 1920 px wide. |
| NFR-04 | Privacy | No personal data is collected. No cookies, analytics or third-party requests. Only three preference keys are stored in the browser. No phone number, address, grades, identity numbers, documents or photograph are published. |
| NFR-05 | Security | Served over HTTPS. A Content-Security-Policy limits scripts to the site itself; security headers are set; no secrets in the repository; external links use `rel="noopener noreferrer"`; hostile URL parameters are harmless. |
| NFR-06 | Maintainability | Content is typed: adding a text field without translating it fails the build. Type-check is clean; 0 known vulnerabilities in dependencies. |
| NFR-07 | Localisation | Russian and Kazakh use Cyrillic fonts that really contain the letters; text is UTF-8; Kazakh uses `lang="kk"`; no sentence is left untranslated. |
| NFR-08 | Compatibility | Works in current Chromium-based browsers, Firefox and Safari; degrades without WebGL. |
| NFR-09 | Recoverability | The complete source is in a Git repository and in a downloadable archive; the site is static and can be re-deployed from `dist/` in minutes. |

## 3. User stories (with Given / When / Then)

| ID | Story | Acceptance criteria |
|---|---|---|
| US-01 | As a **teacher**, I want to see who the author is on the first screen, so that I can quickly understand the site. | **AC-01** Given I open the home page, when it loads, then a short introduction is visible without scrolling. |
| US-02 | As a **visitor who reads Russian or Kazakh**, I want to choose my language at once, so that I can read comfortably. | **AC-02** Given I open the home page or the entrance screen, then EN, RU and KZ buttons are visible. **AC-03** Given I choose a language, then navigation, buttons, headings and page content are all in that language. **AC-04** Given I switch language on any page, then I stay on that page, `<html lang>` changes to en/ru/kk, and the choice is kept after reload. |
| US-03 | As a **teacher or recruiter**, I want to read about the author's education, so that I know the study path. | **AC-05** Given I open About, then I see KBTU, the major, the years (2024-2028), 21 completed and 6 current subjects. |
| US-04 | As a **friend**, I want to read about the author's interests, so that I get to know them. | **AC-06** Given I open Beyond, when I open each of the four topics, then each shows its text. |
| US-05 | As a **recruiter**, I want to open a project and its code, so that I can judge the work. | **AC-07** Given I open Projects, when I open a project, then I see its technologies and an `https` repository link; browser Back returns to the list. |
| US-06 | As a **recruiter**, I want a professional way to contact the author that does not expose private data. | **AC-08** Given I open Connect, then LinkedIn and GitHub open in a new tab with `noopener noreferrer`, a privacy statement is shown, and no phone number or e-mail appears. |
| US-07 | As **any visitor**, I want every page to have a clear title and a working address, so that I can bookmark and share it. | **AC-09** Given any page, when opened by its URL, then it loads with a unique title. **AC-10** Given an unknown URL, then a friendly 404 page offers a link home. |
| US-08 | As a **keyboard or screen-reader user**, I want to use the whole site without a mouse. | **AC-11** Given I press Tab, then the skip link comes first, every room is reachable, focus is visible and Escape closes the menu. **AC-12** axe-core finds no violations. |
| US-09 | As a **visitor with an old device or WebGL disabled**, I want to still reach every room. | **AC-13** Given WebGL is off or lost, then a map lists every room and opens it. |
| US-10 | As a **visitor who is sensitive to motion or prefers a theme**, I want the site to respect that. | **AC-14** Given reduced motion is requested, then animations and transitions are removed. **AC-15** Given I toggle the theme, then it changes and is kept after reload. |
| US-11 | As a **phone user**, I want the site to fit my screen. | **AC-16** Given any width from 320 to 1920 px, then there is no sideways scrolling and the menu works. |

## 4. Product backlog

| ID | Item | Covers | Prio | Iteration | Status |
|---|---|---|---|---|---|
| B-01 | Project scaffold (React, TypeScript, Vite), routing, tokens | NFR-06 | M | 1 | Done |
| B-02 | Typed content model and three language files | FR-02, NFR-07 | M | 1 | Done |
| B-03 | 3D museum scene with camera rig and fallback map | FR-10 | M | 1 | Done |
| B-04 | Home, entrance, menu, language and theme controls | FR-01, FR-03, FR-11, FR-12 | M | 1 | Done |
| B-05 | About, Exploration, Projects, Journey, Beyond, Connect pages | FR-04..FR-08 | M | 1 | Done |
| B-06 | Replace sample texts with the owner's real facts (studies, internship, FilmSpace, plans) | FR-04..FR-07 | M | 2 | Done |
| B-07 | Translate and polish Russian and Kazakh; Cyrillic font fallback | FR-02, NFR-07 | M | 2 | Done (owner review pending) |
| B-08 | Visual and wording refinements from owner's review (header, logo, home text, ring motion, "Beyond" texts) | FR-01, FR-05 | S | 3 | Done |
| B-09 | Accessibility pass (axe, keyboard, focus, reduced motion) | NFR-01, FR-12 | M | 3 | Done |
| B-10 | Privacy statement, per-language page description, strict CSP, `.htaccess` | FR-08, NFR-04, NFR-05 | M | 4 | Done |
| B-11 | Automated test suite with IDs and traceability | all | M | 4 | Done |
| B-12 | Documentation, AI-use evidence, report | all | M | 4 | Done |
| B-13 | Deploy to InfinityFree, public test, release tag | NFR-05, NFR-09 | M | 4 | **Owner action** |
| B-14 | Manual test with another person; teacher checkpoint feedback | NFR-01 | M | 4 | **Owner action** |
| B-15 | Previous high school block | FR-04 | S | - | **Omitted by owner's choice** |
| B-16 | Achievements / extracurricular block | FR-05 | C | - | Not available: none to list |
| B-17 | Photograph of the owner | - | C | - | Rejected (privacy, owner's choice) |
| B-18 | Contact form | - | C | - | Rejected (would collect personal data; needs a server) |
| B-19 | More projects and a dated internship entry | FR-06, FR-07 | C | later | Waiting for owner's facts |

## 5. Iterations

The work was done as short iterations: each ended with a build the owner could open and review, and the owner's feedback created the next iteration's items.

| Iteration | Goal | Delivered | Review result |
|---|---|---|---|
| 1 | A working skeleton in three languages | B-01..B-05 | Structure accepted; texts were still samples |
| 2 | Real content | B-06, B-07 | Owner supplied study, internship, project and plan facts; asked for several rewrites; removed a fake project card |
| 3 | Polish and quality | B-08, B-09 | Many small changes from the owner's screenshots (logo, hero text, "Beyond" repeats, Kazakh wording); accessibility fixes |
| 4 | Assignment compliance and evidence | B-10..B-12 (B-13, B-14 need the owner) | Brief re-read in full; gaps found and closed (see the change list below) |

### Checkpoint changes (changes made after review)
Teacher checkpoint feedback is recorded in `docs/05_TEST_PLAN.md`, section "Teacher checkpoints" (to be filled in by the owner on the day). Changes already made after the owner's own reviews are listed in `CHANGELOG.md` and the iteration table above. Iteration 4 changes came from checking the website against the assignment brief:
1. Privacy statement added (the brief requires it). 2. Page title and description now follow the chosen language. 3. Inline script removed so that a strict CSP can be used. 4. Fonts allowed under CSP (found by test T-15, see `06_AI_USE.md`). 5. Leftover hosting files for other platforms removed; `.htaccess` for InfinityFree added.
