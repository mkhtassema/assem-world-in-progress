# 03. Traceability

Requirement -> user story / acceptance criterion -> automated test -> latest result.
Latest results: `tests/results/results.md` (local build) and `tests/results/results_remote.md` (deployed site, after the owner deploys and runs `python3 tests/run_all.py https://...`).

| Requirement | Story / AC | Automated test | Manual test (docs/05) | Result (local build) |
|---|---|---|---|---|
| FR-01 intro + language selector on home | US-01 AC-01, US-02 AC-02 | T-04 | M-01 | PASS |
| FR-02 three complete languages | US-02 AC-03 | T-03, T-05, T-18 | M-01, M-03 | PASS |
| FR-03 switch keeps page, `lang`, remembered | US-02 AC-04 | T-03 | M-01 | PASS |
| FR-04 About: study, subjects, plans | US-03 AC-05 | T-05 | M-03 | PASS |
| FR-05 interests and life outside work | US-04 AC-06 | T-06 | M-03 | PASS |
| FR-06 projects and detail | US-05 AC-07 | T-07 | M-03 | PASS |
| FR-07 journey filter | - | T-21 | M-03 | PASS |
| FR-08 contact + privacy statement | US-06 AC-08 | T-08, T-16 | M-03 | PASS |
| FR-09 titles, direct URLs, 404 | US-07 AC-09, AC-10 | T-01, T-02 | M-02 | PASS |
| FR-10 3D optional with fallback | US-09 AC-13 | T-11 | M-04 | PASS |
| FR-11 theme | US-10 AC-15 | T-12 | M-01 | PASS |
| FR-12 menu everywhere, keyboard | US-08 AC-11 | T-09, T-13 | M-04 | PASS |
| NFR-01 accessibility | US-08 AC-12 | T-09, T-10 | M-04 (screen reader) | PASS (automated); screen reader **not yet done** |
| NFR-02 performance budget | - | T-19 | M-02 | PASS |
| NFR-03 responsive 320-1920 | US-11 AC-16 | T-13 | M-02 (real phone) | PASS (emulated); real phone **not yet done** |
| NFR-04 privacy | AC-08 | T-08, T-14, T-16 | M-05 | PASS |
| NFR-05 security | - | T-15, T-17 (+ review in 05) | M-05 | PASS locally; **HTTPS and headers must be re-tested on the deployed site** |
| NFR-06 maintainability | - | T-19 (type-check, audit) | - | PASS |
| NFR-07 localisation | AC-03 | T-18 | M-03 | PASS (owner review of RU/KZ wording pending) |
| NFR-08 compatibility | - | T-20 | M-02 | **NOT RUN** (no Firefox/WebKit here) |
| NFR-09 recoverability | - | - | M-06 (backup check) | Manual |

Every test ID exists in `tests/run_all.py` (`record('T-xx', ...)`). Reverse view: each test lists the requirements it covers in its `covers` field and in `tests/results/results.md`.
