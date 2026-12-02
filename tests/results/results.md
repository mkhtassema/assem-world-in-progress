# Test results

Run: 2026-12-02 17:52  |  Target: http://127.0.0.1:4190  |  Browser engine: Chromium (Playwright)  |  **20/21 passed** (1 not run, see notes)

| ID | Test | Covers | Result | Notes |
|---|---|---|---|---|
| T-01 | Every page opens by direct URL with a unique, meaningful title (3 languages) | AC-09 | PASS | 27 page loads, each opened by direct URL |
| T-02 | Unknown address shows a friendly 404 page with a way home | AC-10 | PASS |  |
| T-03 | Language switching on every main page keeps the page, sets <html lang>, is remembered | AC-03, AC-04 | PASS | language buttons on 8 pages; <html lang> en/ru/kk; choice kept after reload |
| T-04 | Home page shows a short introduction and a clear language selector | AC-01, AC-02 | PASS | intro and EN/RU/KZ selector visible without scrolling, also on the entrance screen |
| T-05 | About page shows KBTU, major, years, completed and current subjects | AC-05 | PASS | education, 21 completed and 6 current subjects present in all languages |
| T-06 | Interests: every topic opens and shows its text | AC-06 | PASS | 4 topics open and show text in 3 languages |
| T-07 | Projects: detail page, technologies, safe https repository link, Back works | AC-07 | PASS | card -> detail -> repository link (https) -> browser Back |
| T-08 | Contact: professional links are safe, privacy statement shown, no private data | AC-08 | PASS | LinkedIn/GitHub open in a new tab with noopener noreferrer; privacy statement shown; no phone or e-mail |
| T-09 | Keyboard-only use: skip link, reachable navigation, visible focus, Escape closes menu | AC-11 | PASS | skip link first, all six rooms reachable, focus visible, menu works from the keyboard |
| T-10 | Accessibility: axe-core finds no violations (colour contrast, names, landmarks, language) | AC-12 | PASS | axe-core 4.x, 60 page states (2 themes x 3 languages x pages), 0 violations required |
| T-11 | Graceful failure: without WebGL (or after context loss) every room is still reachable | AC-13 | PASS | WebGL off -> map of rooms; WebGL context lost at run time -> map of rooms |
| T-12 | Comfort: reduced-motion preference respected; theme choice persists | AC-14, AC-15 | PASS | reduced-motion removes animations; theme toggle is remembered after reload |
| T-13 | Responsive layout from 320 to 1920 px without horizontal scrolling; menu usable | AC-16 | PASS | 320, 375, 414, 768, 1024, 1920 px x 3 languages x 8 pages: no sideways scrolling; menu opens |
| T-14 | Visitor privacy: no third-party requests, no cookies, only three preference keys stored | NFR-04 | PASS | 143 requests, all to the site itself; no cookies; storage keys: assem.lang, assem.theme, assem.entered |
| T-15 | Security: strict Content-Security-Policy and headers; site works without violations | NFR-05 | PASS | whole site incl. 3D scene runs with script-src self; no inline/eval scripts; headers from public/.htaccess |
| T-16 | No private identifiers, grades, phone/e-mail or placeholder text anywhere in content | NFR-04 | PASS | source content + 27 rendered pages scanned for phone, e-mail, ID numbers, grades, placeholders |
| T-17 | Input validation: no forms (nothing to submit); hostile URL parameters are harmless | NFR-05 | PASS | no form fields exist; hostile ?lang= and ?field= values are ignored and never executed |
| T-18 | Three-language completeness: same structure everywhere, nothing left untranslated | AC-03, NFR-07 | PASS | same lists/headings/links on every page in EN, RU, KZ; no untranslated sentences on About |
| T-19 | Maintainability and performance: type-check clean, 0 known vulnerabilities, initial download within budget | NFR-06, NFR-07 | PASS | initial download 113 kB gzip in 2 files (budget 150 kB); the 3D scene loads afterwards; lazy 3D chunk: ['World-DJ57EFM0.js'] |
| T-20 | Browser compatibility: Firefox/WebKit engines (when installed) | NFR-08 | SKIP | NOT RUN: Firefox/WebKit are not installed in this environment (see docs/05_TEST_PLAN.md, manual test M-02) |
| T-21 | Journey timeline filter shows the right entries | FR-07 | PASS | filters All / Study / Internship / Project show 3, 1, 1, 1 entries in 3 languages |
