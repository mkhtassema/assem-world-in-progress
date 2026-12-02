# 05. Test plan, results and security review

## 1. Strategy
- **Automated:** `tests/run_all.py`, 21 tests (T-01..T-21) with Playwright and Chromium; axe-core for accessibility. They run against the real production build, served with the same security headers as `.htaccess`, so a CSP mistake is caught before deployment. They can be pointed at the deployed site: `python3 tests/run_all.py https://...`.
- **Manual:** checklists below, performed by the owner and by a second person.
- **Static review:** `npm audit`, `tsc`, a code review with a checklist (section 4).

## 2. Automated tests

| ID | What it checks | Covers |
|---|---|---|
| T-01 | 9 routes x 3 languages open by direct URL; unique, meaningful titles | AC-09 |
| T-02 | Unknown URL shows 404 page with link home (3 languages) | AC-10 |
| T-03 | Language switch on 8 pages: same page, `<html lang>`, remembered after reload | AC-03, AC-04 |
| T-04 | Home intro and EN/RU/KZ buttons visible without scrolling; entrance has them too | AC-01, AC-02 |
| T-05 | About: KBTU, major, 2028, 27 subject items in all languages | AC-05 |
| T-06 | Beyond: 4 topics open and show text | AC-06 |
| T-07 | Projects: card, detail, https repository link, Back | AC-07 |
| T-08 | Connect: safe links, privacy statement, no phone/e-mail | AC-08 |
| T-09 | Keyboard: skip link, all rooms reachable, focus visible, Escape closes menu | AC-11 |
| T-10 | axe-core on 9 pages + entrance + 404, 2 themes, 3 languages: 0 violations | AC-12 |
| T-11 | No WebGL / context lost -> map of rooms | AC-13 |
| T-12 | Reduced motion removes animation; theme persists | AC-14, AC-15 |
| T-13 | 6 viewport sizes (320-1920) x 3 languages x 8 pages: no sideways scroll; menu opens | AC-16 |
| T-14 | No third-party requests, no cookies, only `assem.*` storage keys | NFR-04 |
| T-15 | Site (with WebGL) runs under the real CSP without violations; headers present | NFR-05 |
| T-16 | Scan source and 27 rendered pages for phone, e-mail, 12-digit IDs, grades, placeholders | NFR-04 |
| T-17 | No form controls; hostile `?lang=` / `?field=` values harmless | NFR-05 |
| T-18 | Same structure in all languages; no untranslated sentences | AC-03, NFR-07 |
| T-19 | Type-check, `npm audit`, initial download budget | NFR-06, NFR-02 |
| T-20 | Firefox / WebKit smoke test (runs only when those engines are installed) | NFR-08 |
| T-21 | Journey filter shows 3 / 1 / 1 / 1 entries in 3 languages | FR-07 |

### Latest result (local production build)
See `tests/results/results.md`. At the time of writing: **20 passed, 1 not run (T-20: Firefox/WebKit are not installed in the build environment)**. The owner should run T-20 on a machine with those engines (`playwright install firefox webkit`) and manually on Safari.

### Defects found by the tests (examples)
| When | Found by | Defect | Fix |
|---|---|---|---|
| Iteration 4 | T-15 | The strict CSP blocked small fonts that Vite embeds as `data:` URLs, so Cyrillic text could have fallen back to a default font on the hosting | `font-src 'self' data:` in `public/.htaccess` |
| Iteration 4 | T-16 | A code comment in `site.ts` contained a sample e-mail address that looked like real data | Comment reworded |
| Iteration 4 | code review | `ExternalLink` accepted `http://` links although the rule says https only | Regex tightened to `https://` |
| Earlier | axe | Logo accessible name did not contain its visible text | Removed `aria-label`, used visible text with a screen-reader-only part |
| Earlier | content checks | `?lang=ru` link reverted to English after reload | `?lang=` removed from the address after the first switch |

## 3. Manual tests

**M-01 Owner test (about 15 min), on the deployed site, in a normal and in a private window.**
1. Open the address. Is the entrance clear? Choose RU, then enter the world.
2. Switch EN/RU/KZ on Home, About, Projects, Connect. Does every word change? Is anything cut or overlapping?
3. Toggle theme; reload; is it kept?
4. Read every page aloud in Russian and Kazakh: is every sentence correct and true about you?

**M-02 Another person (required by the brief).** Ask a friend or classmate who has not seen the site. Give them only the address and these tasks, do not help; note where they hesitate.
Tasks: (1) find which university the author studies at; (2) switch to Kazakh; (3) find the project and open its repository; (4) find how to contact the author; (5) open the site on their phone.
Record in the table below. Do **not** record their full name if they do not want it; a first name or "classmate A" is enough.

| Date | Tester (first name / "classmate A") | Device and browser | Task 1 | Task 2 | Task 3 | Task 4 | Task 5 | Problems and quotes | Change made |
|---|---|---|---|---|---|---|---|---|---|
| | | | | | | | | | |

**M-03 Content check.** For every fact in the content inventory (`02_...`), confirm it is true and that you agree to publish it.

**M-04 Assistive technology.** Use only the keyboard for 5 minutes. If possible, try VoiceOver (Mac/iOS) or TalkBack (Android) or NVDA (Windows) on Home and About.

**M-05 Public-site security check (after deployment).** Open the address with `https://`; check the padlock; `http://` should redirect to `https://` (enable "Force HTTPS" in InfinityFree if it does not); open browser developer tools > Network and confirm every request goes to your own domain; open `https://securityheaders.com` for your address (optional).

**M-06 Backup check.** Source zip stored in two places (computer and e-mail or cloud); repository pushed; `dist/` can be rebuilt with `npm ci && npm run build`.

## 4. Security review

| Area | Check | Result |
|---|---|---|
| HTTPS | Site served only via HTTPS; HTTP redirects. HSTS is not set by free hosting. | **To verify after deployment** (M-05). InfinityFree gives a free SSL certificate; enable it for the domain. |
| Input validation | The site has no forms and accepts no user input, except URL parameters `?lang=` and `?field=`, which are compared against a fixed list (T-17). | Pass |
| Output encoding / XSS | No `dangerouslySetInnerHTML`, `innerHTML`, `eval`; React escapes text; CSP forbids inline and external scripts (`grep` review, T-15) | Pass |
| Secrets | No keys, tokens, passwords or `.env` in the repository (grep for `key|secret|password|token`); `.gitignore` excludes `.env*` | Pass |
| Third parties | No analytics, CDN, fonts server; two outbound links only on click | Pass (T-14) |
| Links | `target=_blank` always with `rel="noopener noreferrer"`; https only | Pass (T-07, T-08, review) |
| Dependencies | `npm audit`: 0 vulnerabilities; lock file committed | Pass (T-19). Re-run before release. |
| Failure handling | WebGL missing or lost; storage blocked; unknown URL; JavaScript off (`<noscript>`) | Pass (T-02, T-11); storage guarded in `storage.ts` |
| Clickjacking / MIME | `X-Frame-Options: DENY`, `frame-ancestors 'none'`, `nosniff` | Pass locally; verify on host |
| Directory listing | `Options -Indexes` | Set in `.htaccess` |
| Source backup | Git repository + zip + `dist/` rebuildable | Owner to confirm (M-06) |
| FilmSpace repository | Linked repository may contain `db.sqlite3`, `SECRET_KEY`, `DEBUG=True` | **Checked on 2 Dec 2026, not changed (owner's decision, team members agree):** public repository `WebDeb-Project` contains `SECRET_KEY` in code, `DEBUG = True`, `ALLOWED_HOSTS = ['*']`, test databases with 3 users (1 with e-mail) and a committed `venv`. It is a student project that is not deployed anywhere. Recorded as a known limitation. |

## 5. Teacher checkpoints (to be filled in by the owner)
The brief has five checkpoints with the teacher. Write, for each: date, what you showed, what the teacher said, what you changed.

| # | Date | Topic | Teacher feedback | Change made |
|---|---|---|---|---|
| 1 | | | | |
| 2 | | | | |
| 3 | | | | |
| 4 | | | | |
| 5 | | | | |
