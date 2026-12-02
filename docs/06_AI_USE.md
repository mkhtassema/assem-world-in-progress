# 06. How AI was used

## 1. Tools
- **Claude** (Anthropic), in the Claude app / claude.ai with an agent environment that can write files, run commands, build and test in a browser. The model name is shown in the chat only for the last session (Claude Sonnet 5.5); the model of the first sessions is not visible in the chat, so it is not stated here.
- No other AI tool (Copilot, ChatGPT, Cursor) was used for the site. The owner should add any she used herself.
- The full conversation is the primary evidence. `03_AI_Evidence.pdf` contains eight exchanges copied word for word (index in section 6).

## 2. Division of work

| Done by Assem | Done by the AI assistant (under her direction) |
|---|---|
| Chose the idea (digital museum, "A world in progress") and wrote the master prompt | Wrote the React / TypeScript / three.js code, styles and the three language files |
| Supplied every personal fact (study, subjects, internship duties, FilmSpace, interests, plans, links) and decided what not to publish (school, achievements, surname, photo) | Drafted wording from her facts, drafted Russian and Kazakh text, proposed alternatives (usually 2-4 options with a recommendation) |
| Reviewed every build on screen and sent screenshots with corrections ("not like how it moves", "remove the repeat", "do not like this phrase") | Applied the changes, ran tests, republished the preview |
| Decides what is true, what is published, what goes to the teacher | Wrote tests, documents, diagrams and this evidence from the repository and chat |

**Not yet done by the owner (must be before submission):** read the code and documents enough to explain them; review the Russian and, above all, the Kazakh text; run the manual test with another person; record teacher checkpoints.

## 3. Context engineering (how the AI was kept on track)
1. **A long structured master prompt** (`ai_evidence/00_initial_prompt.txt`): role, concept, visual rules to avoid, languages, accessibility, file structure and "do not invent biography".
2. **Hard content rules** repeated in `README.md` and `AGENTS.md`: no invented facts, never publish private data, three languages always.
3. **Types as guardrails:** `Content` in `types.ts` makes the build fail when a translation or field is missing, so the AI cannot silently forget a language.
4. **Tests as feedback:** the AI ran a browser test suite after each change, and reported failures instead of assuming success. Tests were extended after bugs slipped through (EX-8).
5. **Small, single-purpose requests and options with a recommendation:** the owner decided; the AI did not change wording on its own when asked only to "suggest".
6. **Facts only from the owner:** where a fact was missing (internship dates, achievements, school) the AI was told to leave the block empty. Empty fields are hidden by the code.
7. **Context for long work:** when the conversation became too long it was summarised; decisions, rules and file locations were carried in the summary and in `AGENTS.md` / README, not only in memory.
8. **Assignment documents as input:** photographs of slides and the official PDF were read, requirements extracted, and mapped to files (EX-2, EX-3).

## 4. Agent review
An "agent review" means asking an AI agent to review the work against a checklist and then deciding what to do with its findings.

| Review | Prompt (summary) | Findings | Decision |
|---|---|---|---|
| R-A Compliance review (EX-3) | "Does what we built meet the assignment?" | 14-row gap table: placeholders, no docs, no git, no tests table, no AI evidence, not deployed | Accepted: became the plan for iteration 4 |
| R-B Content and defect review (EX-5) | Find more small defects and weak texts | 9 defects, 7 text improvements | Part accepted, part rejected (see section 5) |
| R-C Behaviour re-test (EX-8) | Re-test every button | 3 real bugs, all fixed | Accepted |
| R-D Code review before release (iteration 4) | Search the source for XSS sinks (`innerHTML`, `eval`), `target=_blank` without `rel`, `http://` links, secrets, direct storage use, `console` / TODO | One defect: `ExternalLink` also accepted `http://` links; everything else clean | Corrected (regex now `https:` only) |

Limitation: all reviews were done by the same AI that wrote the code, so they are not independent. **Recommended before submission:** open a *new* chat in Claude or another AI, give it the repository and `01_REQUIREMENTS.md`, ask "find faults", and note what it says; ask a classmate to review as well. Add the result here.

## 5. Accepted, corrected and rejected suggestions

| # | Type | Suggestion by the AI | What happened | Evidence |
|---|---|---|---|---|
| S-1 | **Accepted** | Keep each fact in one place (About / Exploration / Beyond), following the teacher's example sites | Applied in all three languages | EX-4 |
| S-2 | **Accepted** | Fix three behavioural bugs (scroll to top, Back from entrance, `?lang=` reverting) | Fixed and re-tested | EX-8 |
| S-3 | **Accepted** | Room captions in first person ("Who I am, what I study and where I am heading") | Applied for About, Exploration, Journey | EX-6 |
| S-4 | **Accepted** | Strict Content-Security-Policy and `.htaccess` | Applied; the test T-15 then found that fonts need `data:` (see S-6) | docs/04, T-15 |
| S-5 | **Accepted** | Replace the motto that repeated the values; reword the Contacts closing line | Applied | EX-5 |
| S-6 | **Corrected** | CSP `font-src 'self'` | **Wrong:** Vite embeds small font files as `data:` URLs, so the policy would have blocked them on the real host. Test T-15 caught it; changed to `font-src 'self' data:` | Section "Defects found" in docs/05 |
| S-7 | **Corrected** | `ExternalLink` accepts `http` or `https` | Corrected to https only, as the requirement says | Code review R-D |
| S-8 | **Corrected** | The AI's first reading of the deadline | The AI first named a wrong date; after re-reading the official PDF the correct date (6 December 2026, 23:59:59) was used | This session |
| S-9 | **Rejected** | Rewrite the home introduction starting with "Я Асем, студентка КБТУ…" | The owner did not like "Я Асем"; the phrase stays without it | EX-5 |
| S-10 | **Rejected** | A decorative "jab" animation of the ring in Exploration | The owner did not like how it moved ("let it just rotate a little like the others"); replaced by a shared small rotation | chat (owner feedback) |
| S-11 | **Rejected** | Shorten or fold the list of completed subjects | Not applied: the brief asks for completed subjects, so the full list stays | EX-5 |
| S-12 | **Rejected** | Contact form / public e-mail | Rejected for privacy (no personal data is collected) | docs/02 section 4 |

## 6. Index of exchanges in 03_AI_Evidence.pdf

| ID | Topic |
|---|---|
| EX-1 | Initial master prompt and the assistant's final message |
| EX-2 | Reading the assignment slides |
| EX-3 | Compliance review (agent review) |
| EX-4 | Removing repeated information using the teacher's examples |
| EX-5 | Review of small defects and weak texts |
| EX-6 | Wording of room captions |
| EX-7 | Rewording the education card; internship duties from the owner |
| EX-8 | Re-testing every button (three bugs found) |

## 7. Honest limits
- Long tool outputs and scripts are summarised in brackets in the PDF; they exist in the chat history.
- Emoji status icons in EX-3 are written as words in the PDF because the PDF font has no emoji.
- The AI-drafted Russian and Kazakh texts are not a verified translation. Treat them as drafts until a fluent person has reviewed them.
- Some earlier steps (about 60 chat turns, e.g. the ring animation and logo changes) are not reproduced; they are in the chat.
- Git history starts at the date of the assignment work (December 2026). The earlier work is not back-dated.
