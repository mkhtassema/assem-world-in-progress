# 02. Content, personal data and privacy

## 1. Content inventory

"Source" says who provided the fact. Rule: nothing is published unless the owner provided it.

| # | Content | Where on the site | Languages | Source | Published? |
|---|---|---|---|---|---|
| C-01 | First name "Assem" (no surname) | Header, home, texts | all | Owner | Yes (first name only, owner's choice) |
| C-02 | Short introduction and values (Responsibility, Honesty, Creativity, Openness, Growth) | Home, About | all | Owner's answers, wording drafted by AI | Yes, owner to confirm wording |
| C-03 | University KBTU, major Information Systems, 2024-2028, third year | About, Journey | all | Owner | Yes |
| C-04 | 21 completed subjects and 6 current subjects (names only) | About | all | Owner's course list (names taken, **grades never used**) | Yes, names only |
| C-05 | Previous high school | - | - | Owner chose not to publish | **No** |
| C-06 | Internship at Biometric Vision (tasks list, no dates) | Journey | all | Owner | Yes |
| C-07 | Project FilmSpace (Angular, Django REST, SQLite; owner built the back end) | Projects, Journey | all | Owner | Yes |
| C-08 | Interests: technology, systems, creative work, languages, problem solving | Exploration | all | Owner | Yes |
| C-09 | Life outside work: languages, boxing and sport, books, free time | Beyond | all | Owner | Yes |
| C-10 | Plans | About | all | Owner | Yes |
| C-11 | LinkedIn and GitHub links | Connect | all | Owner | Yes |
| C-12 | Achievements, certificates, extracurricular | - | - | Owner has none to list | No |
| C-13 | Photograph | - | - | Owner chose none | No |
| C-14 | Generated 3D shapes and drawings | Everywhere | n/a | Created in code | Yes |

## 2. Personal-data classification

| Class | Meaning | Examples here | Rule |
|---|---|---|---|
| **Public** | Safe and wanted on the site | First name, university, major, subject names, interests, project, LinkedIn/GitHub URL | Publish |
| **Restricted** | True, but not for the public web | Surname, previous school, internship dates, exact graduation date | Publish only if owner agrees, otherwise omit (surname, school, dates are currently omitted) |
| **Private / never publish** | Could enable harm or fraud | Phone number, home address, e-mail, identity (IIN) number, passport, student ID, grades and transcripts, photographs, passwords, exact location | Never in the repository, the site, the report or the AI-evidence |

Grades appeared in transcript screenshots the owner uploaded to build the course list. They were used only to read subject names. They are not stored in the repository or in `docs/`.

## 3. Privacy and ethics risk assessment

Likelihood (L) and impact (I): 1 low, 3 high. Score = L x I.

| ID | Risk | L | I | Score | Control | Residual |
|---|---|---|---|---|---|---|
| R-01 | Private data (phone, address, IIN, grades) published by mistake | 2 | 3 | 6 | Content rules in `README.md`/`AGENTS.md`; test T-16 scans source and rendered pages; owner reviews | Low |
| R-02 | A stranger uses the site to find or contact the owner in an unwanted way | 2 | 2 | 4 | No e-mail, phone or address; contact only through LinkedIn (visitor needs an account); first name only | Low |
| R-03 | Visitor tracking (cookies, analytics, fonts from a server) | 1 | 2 | 2 | None used; fonts bundled; CSP blocks other hosts; test T-14, T-15 | Very low |
| R-04 | False statements about the owner (invented facts, AI "hallucination") | 2 | 3 | 6 | Rule "never invent facts"; each fact traced to the owner (inventory above); empty block hidden rather than filled | Low |
| R-05 | Poor Russian or Kazakh written by AI, possibly embarrassing or wrong | 3 | 2 | 6 | Flagged in README; owner review needed, ideally by a native Kazakh speaker | Medium until reviewed |
| R-06 | Public repository FilmSpace exposes secrets (database file, `SECRET_KEY`, `DEBUG=True`) | 2 | 3 | 6 | Owner to check that repository before linking it; the site only links to it | Accepted by the owner (2 Dec 2026): the repository stays public. Checked: it contains a Django `SECRET_KEY` in code, `DEBUG = True`, a committed `venv`, and a test database with 3 users (1 with an e-mail). Team members agreed. Listed as a known limitation. | Medium (accepted) |
| R-07 | Excluding people with disabilities (motion, contrast, keyboard, screen reader) | 2 | 2 | 4 | Reduced motion, contrast checks, keyboard tests, axe 0 violations, text alternative map | Low (screen reader test not yet done by a real user) |
| R-08 | Heavy 3D scene fails on old phones or WebGL off | 2 | 2 | 4 | Fallback map; context-loss handling; test T-11 | Low |
| R-09 | Link rot or hijack of outside links | 1 | 1 | 1 | Only two https links, opened with `noopener noreferrer` | Very low |
| R-10 | Copyright or licence breach (fonts, images, code) | 1 | 2 | 2 | No stock images; fonts under OFL; licences in `THIRD_PARTY_LICENSES.md` | Very low |
| R-11 | AI-generated work submitted without understanding | 2 | 3 | 6 | Owner reads the code and docs; defence cheat-sheet; AI use disclosed in `06_AI_USE.md` | Low if the owner studies it |
| R-12 | Hosting account compromised | 1 | 2 | 2 | Owner keeps passwords private, never in the repository or report; static site without admin panel | Low |

**Ethics notes.** The site is honest about being unfinished (the museum metaphor shows outlines for what is still to come). The AI assistant's role is disclosed. No person other than the owner is named or shown.

## 4. Contact method decision

Options: (a) e-mail address, (b) contact form, (c) LinkedIn and GitHub links only.
**Chosen: (c).**
- (a) publishes an address that scrapers collect and could be mistaken for the university account.
- (b) needs a server, would collect names and messages (personal data), needs spam and validation handling; InfinityFree free plan is not a good place for it.
- (c) needs no data from the visitor, uses platforms that already handle abuse reports, and is professional. Trade-off: visitors need an account to message on LinkedIn; the owner can add a dedicated e-mail later by filling one field in `src/config/site.ts` (the interface for it already exists and stays hidden while empty).

## 5. Privacy statement (as published on the Connect page)

- **EN:** This site does not collect personal data: it has no forms, analytics, advertising or cookies. Your browser stores only your choice of language and theme, and a note that you have already seen the entrance. No phone number, address, grades or documents are published here. To get in touch, use LinkedIn. The links lead to outside sites that have their own rules.
- **RU** and **KZ** versions are on the same page (`privacy` in `src/content/ru` and `src/content/kz`).

## 6. What is stored in the visitor's browser

| Key | Where | Content | Why | Cleared |
|---|---|---|---|---|
| `assem.lang` | localStorage | `en`, `ru` or `kz` | remember language | by the visitor |
| `assem.theme` | localStorage | `light` or `dark` | remember theme | by the visitor |
| `assem.entered` | sessionStorage | `1` | do not replay the entrance in one visit | when the tab closes |
