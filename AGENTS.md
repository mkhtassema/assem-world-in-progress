# AGENTS.md: instructions for AI coding assistants

This file tells an AI assistant (Claude Code, Copilot, Cursor, ...) how to work in this repository. Humans: see `README.md`.

## What this project is
ASSEM, a personal website of a university student, built as a quiet 3D "museum". React 19 + TypeScript + Vite + three.js (via @react-three/fiber). Three languages: English (en), Russian (ru), Kazakh (kz, HTML `lang="kk"`). Static site, no backend, no forms, no cookies.

## Commands
    npm install
    npm run dev          # development server
    npm run typecheck    # tsc, must be clean
    npm run build        # tsc + production build to dist/
    npm test             # build first; runs tests/run_all.py (Playwright, needs `pip install playwright && playwright install chromium`)

## Rules you must follow
1. **Never invent personal facts.** Names, dates, grades, achievements, employers, links, e-mail, phone, address, school: add only what the owner has written in the conversation or in `docs/`. If a fact is missing, leave the block empty (empty strings and lists hide a block) and say so.
2. **Never publish** grades, phone numbers, home address, identity numbers, documents, or a photo. Contact is LinkedIn and GitHub only.
3. **Three languages always.** Every visible string lives in `src/content/{en,ru,kz}/index.ts` and is typed by `src/content/types.ts`. Add a field to the type first; the build then fails until all three languages have it. Do not hard-code text in components.
4. **No third-party requests.** No CDN, analytics, web fonts from a server, or tracking. The Content-Security-Policy in `public/.htaccess` allows only `'self'`; if you add a resource, check the test T-15.
5. **Accessibility is a requirement,** not polish: keyboard access, visible focus, `prefers-reduced-motion`, text alternatives, contrast. `tests/run_all.py` runs axe-core; it must report 0 violations.
6. **External links** must be `https://` and use the `ExternalLink` component (`target=_blank`, `rel=noopener noreferrer`).
7. **Graceful failure.** The 3D scene is optional: without WebGL the site must remain fully usable (`FallbackMap`). Do not make content depend on WebGL.
8. Keep storage to three keys (`assem.lang`, `assem.theme`, `assem.entered`) through `src/utils/storage.ts`, which never throws.

## Layout
    src/config/site.ts     owner settings (links) and list of rooms
    src/content/           typed text, per language; shared.ts holds ids, dates, links
    src/i18n/              language context (sets <html lang>, persists choice)
    src/pages/             one file per room; src/components/ shared UI
    src/experience/        3D scene (lazy loaded); layout.ts has exhibit positions
    tests/run_all.py       21 automated tests with IDs (T-01 ... T-21) mapped in docs/03_TRACEABILITY.md
    docs/                  requirements, design, ethics, test plan, AI use, traceability

## Working style
- Small, reviewable changes; one topic per commit; messages in the imperative ("Add privacy statement").
- After each change: `npm run typecheck && npm run build && python3 tests/run_all.py`. Do not claim a result you did not run.
- Review AI-written text and code before keeping it. Record accepted / corrected / rejected suggestions in `docs/06_AI_USE.md`.
- Do not commit secrets, `.env*`, `node_modules`, `dist`. Do not add dependencies without a reason written in the commit message and an entry in `THIRD_PARTY_LICENSES.md`.
- Do not rewrite git history that was already pushed.
