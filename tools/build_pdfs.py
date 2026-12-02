#!/usr/bin/env python3
"""Builds the two PDFs for the TSIS #01 submission from the Markdown files in docs/.

    python3 tools/build_pdfs.py          ->  submission/01_Report.pdf and submission/03_AI_Evidence.pdf

Needs: pip install markdown playwright && playwright install chromium
"""
import html, os, re, sys, datetime
import markdown
from playwright.sync_api import sync_playwright

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
D = lambda *p: os.path.join(ROOT, 'docs', *p)
STUDENT = os.environ.get('STUDENT', 'Assem (Surname Name)')
OUT = os.path.join(ROOT, 'submission')
os.makedirs(OUT, exist_ok=True)
sys.path.insert(0, D('ai_evidence'))

CSS = """
@page { size: A4; margin: 18mm 16mm 18mm 16mm; }
body { font-family: 'DejaVu Sans', 'Noto Sans', sans-serif; font-size: 9.6pt; line-height: 1.45; color: #1b1b1b; }
h1 { font-size: 20pt; margin: 0 0 6mm; border-bottom: 2px solid #1b1b1b; padding-bottom: 2mm; page-break-before: always; }
h1.first { page-break-before: avoid; }
h2 { font-size: 13.5pt; margin: 7mm 0 2mm; } h3 { font-size: 11pt; margin: 5mm 0 1.5mm; }
table { border-collapse: collapse; width: 100%; margin: 2mm 0 4mm; font-size: 8.2pt; page-break-inside: auto; }
tr { page-break-inside: avoid; } th, td { border: 1px solid #888; padding: 1.2mm 1.8mm; vertical-align: top; text-align: left; }
th { background: #ececec; }
code { font-family: 'DejaVu Sans Mono', monospace; font-size: 8.2pt; background: #f2f2f2; padding: 0 1mm; }
pre { font-family: 'DejaVu Sans Mono', monospace; font-size: 7.6pt; background: #f4f4f4; border: 1px solid #ccc; padding: 2.5mm; white-space: pre-wrap; word-break: break-word; }
pre code { background: none; padding: 0; }
img { max-width: 100%; max-height: 120mm; display: block; margin: 2mm auto; border: 1px solid #ccc; }
.cover { text-align: left; padding-top: 40mm; } .cover h1 { border: 0; font-size: 28pt; page-break-before: avoid; }
.todo { background: #fff3cd; border: 1px solid #d4a500; padding: 2mm 3mm; margin: 3mm 0; }
.box { border: 1px solid #555; padding: 3mm; margin: 3mm 0 5mm; background: #fafafa; }
.box h4 { margin: 0 0 2mm; font-size: 10pt; } .box pre { background: #fff; }
.meta { color: #555; font-size: 8.5pt; }
blockquote { margin: 2mm 0; padding-left: 3mm; border-left: 3px solid #bbb; color: #333; }
"""


def md(text, base=None):
    h = markdown.markdown(text, extensions=['tables', 'fenced_code', 'sane_lists'])
    if base:  # make relative image paths absolute
        h = re.sub(r'src="(?!https?:|file:|/)([^"]+)"', lambda m: f'src="file://{os.path.join(base, m.group(1))}"', h)
    return h


def read(*p):
    with open(D(*p), encoding='utf-8') as f:
        return f.read()


def demote(text):
    """Turn '# 01. Title' into '# 01. Title' (kept, becomes the chapter heading) and leave the rest."""
    return text


def todo(msg):
    return f'<div class="todo"><b>TO FILL IN BY ASSEM:</b> {html.escape(msg)}</div>'


def results_table():
    p = os.path.join(ROOT, 'tests', 'results', 'results.md')
    return open(p, encoding='utf-8').read() if os.path.exists(p) else '_Run `python3 tests/run_all.py` first._'


def build_report():
    today = datetime.date.today().isoformat()
    parts = []
    parts.append(f"""<div class="cover"><h1 class="first">TSIS #01 Report</h1>
<p style="font-size:15pt"><b>ASSEM: A World in Progress</b><br>A personal website in English, Russian and Kazakh</p>
<p>Course: Software Engineering, KBTU<br>Student: {html.escape(STUDENT)}<br>Report date: {today}<br>Submission deadline: 6 December 2026, 23:59:59</p>
{todo('set your surname and name in STUDENT at the top of tools/build_pdfs.py (or run STUDENT="Surname Name" python3 tools/build_pdfs.py) and rebuild.') if 'Surname Name' in STUDENT else ''}
<p class="meta">Contents: 1 Project summary. 2 Requirements and backlog. 3 Content, personal data and ethics. 4 Design and diagrams. 5 Implementation and repository. 6 Traceability and test evidence. 7 Security review. 8 AI use and review. 9 Launch evidence. 10 Reflection. Appendices.</p>
<p class="meta">Source documents of this report are in the repository under <code>docs/</code>, tests under <code>tests/</code>.</p></div>""")

    parts.append("<h1>1. Project summary</h1>" + md("""
**What it is.** A personal website of a KBTU Information Systems student. It looks like a quiet 3D "museum"; each room is a normal, readable web page: About, Exploration, Projects, Journey, Beyond, Connect. A plain map of the rooms is used when 3D is not available.

**Audience.** Teachers and classmates (primary), recruiters and employers, friends and family.

**User goals.** Understand quickly who the author is; read in English, Russian or Kazakh; see studies and a project with its code; find a professional way to get in touch.

**Scope (in).** Home with language selector; About (KBTU, major, years, 21 completed and 6 current subjects, values, plans); Exploration (interests); Projects (FilmSpace); Journey (study, internship, project); Beyond (languages, sport, books, free time); Connect (LinkedIn, GitHub, privacy statement); light and dark theme; 404 page.

**Out of scope.** Login, accounts, contact form, comments, analytics, blog, a database, any server code, photographs of the author.

**Constraints.** Free hosting (InfinityFree, static files); three languages; works on computer and phone; no private data; individual work; every claim true; deadline 6 December 2026.

**Risks (top).** Private data published by mistake; invented facts; weak machine-written Kazakh; accessibility; heavy 3D on weak devices; AI-written work not understood by the owner. Full list with controls: section 3.

**Technology.** React 19, TypeScript, Vite, three.js (via @react-three/fiber), CSS Modules; typed content files per language; Playwright and axe-core for tests; Apache `.htaccess` for the host.

**Result.** 21 automated tests (20 pass; 1 needs browsers that are not installed in the build environment), 0 accessibility violations in axe-core for 2 themes x 3 languages x all pages, 0 known vulnerabilities in dependencies, initial download within the 150 kB budget.

**Honest status.** The site is feature-complete for the assignment. Deployment, the manual test with another person, the teacher checkpoints and the final owner review of the Russian and Kazakh text are the owner's tasks and are marked as such.
"""))
    # requirements, content, design: chapters from docs
    parts.append(md(read('01_REQUIREMENTS.md').replace('# 01. Requirements', '# 2. Requirements and backlog', 1)))
    parts.append(md(read('02_CONTENT_AND_PRIVACY.md').replace('# 02. Content, personal data and privacy', '# 3. Content, personal data and ethics', 1)))
    parts.append(md(read('04_DESIGN.md').replace('# 04. Design', '# 4. Design and diagrams', 1), base=D()))

    parts.append("<h1>5. Implementation and repository</h1>" + md("""
**Repository layout** (see `README.md`, `AGENTS.md`):

```
src/config/site.ts     owner settings (links) and list of rooms
src/content/           typed text per language (en, ru, kz) + shared.ts
src/i18n/              language context (sets <html lang>, remembers choice)
src/pages/             one file per room        src/components/  shared UI
src/experience/        3D scene (lazy loaded)
public/.htaccess       rewrite rules, CSP and headers for Apache
tests/run_all.py       21 automated tests          docs/   documentation
```

**Key implementation points.**
- Content is data: one `Content` type, three files. A missing translation fails the build.
- `LanguageContext` sets `<html lang>` (`en`, `ru`, `kk`), keeps the page when switching, saves the choice; `App.tsx` sets the title and meta description in the active language.
- The 3D scene loads lazily and is optional; `FallbackMap` is used without WebGL or after context loss.
- `ExternalLink` shows only `https://` addresses and always adds `rel="noopener noreferrer"`.
- `storage.ts` wraps browser storage so blocked storage never crashes the site.
- No third-party requests: fonts are bundled; CSP allows only the site itself.

**Git history.** The Git repository was created in December 2026 during the assignment work. Earlier work (first prototype and content iterations) was done in the chat and is not back-dated into commits. The first commit message says so. Run `git log --stat` to see the history.

**Cleanup done.** Removed hosting files for other platforms (`vercel.json`, `public/_redirects`); fixed `package.json` metadata (name, licence, author, description, `private: true`); removed an inline script (CSP); removed a sample e-mail address from a comment; `.gitignore` excludes `node_modules`, `dist`, `.env*`.

**Licences.** `LICENSE` (MIT for code), `THIRD_PARTY_LICENSES.md`.
"""))

    parts.append("<h1>6. Traceability and test evidence</h1>" + md(read('03_TRACEABILITY.md').split('\n', 1)[1].replace('# ', '## ')))
    parts.append("<h2>Latest automated test run (local production build)</h2>" + md(results_table().replace('# Test results', '')))
    ev = os.path.join(ROOT, 'tests', 'results', 'evidence')
    figs = [('T-04-home.png', 'Home page, desktop (T-04)'), ('T-13-menu-320.png', 'Menu at 320 px width (T-13)'), ('T-08-connect.png', 'Connect page with privacy statement (T-08)'), ('T-02-404.png', '404 page (T-02)')]
    parts.append('<h2>Test evidence screenshots</h2>' + ''.join(f'<p class="meta">{c}</p><img src="file://{os.path.join(ev, f)}">' for f, c in figs if os.path.exists(os.path.join(ev, f))))
    parts.append(md(read('05_TEST_PLAN.md').replace('# 05. Test plan, results and security review', '## 6.1 Test plan, manual tests and security review', 1).replace('\n## ', '\n### ')))
    parts.append("<h2>6.2 Manual test with another person</h2>" + todo('after the test, copy the table from docs/05_TEST_PLAN.md (M-02) with real results here. The brief requires at least one manual test with another person.'))

    parts.append("<h1>7. Security review (summary)</h1>" + md("""
See the full table in section 6.1. In short: no forms or user input (only fixed URL parameters), no `innerHTML`/`eval`, strict Content-Security-Policy (`script-src 'self'`), security headers, https-only outside links with `noopener noreferrer`, no secrets in the repository, no third-party requests, 0 known vulnerabilities, graceful failure without WebGL and with blocked storage, source backup by Git and zip. **Open items:** verify HTTPS and headers on the real host. The linked FilmSpace repository was checked: it has learning-level settings and a test database; the owner decided to keep it public (see limitations).
"""))
    parts.append("<h1>8. AI use and review</h1>" + md(read('06_AI_USE.md').split('\n', 1)[1].replace('\n## ', '\n## 8.')) + "<p>The complete exchanges are in <b>03_AI_Evidence.pdf</b>.</p>")
    parts.append("<h1>9. Launch evidence</h1>" + md("""
| Item | Value |
|---|---|
| Public URL (HTTPS) | **to fill in after deployment** |
| Release tag | `v1.0.0` (create after pushing; see `docs/07_DEPLOYMENT.md`) |
| Final commit id | **to fill in** (`git rev-parse --short v1.0.0`) |
| Deployment date and time | **to fill in** |
| Public URL test run | `tests/results/results_remote.md` after running `python3 tests/run_all.py https://YOUR-DOMAIN` |
| Screenshots | **to add**: desktop, phone, Kazakh page, padlock |

**Known limitations (as of the report date).**
1. Not yet tested on a real phone, Safari, Firefox or with a screen reader (automated tests use Chromium and emulation).
2. Russian and Kazakh text is AI-drafted and awaits review by the owner / a native speaker.
3. The previous high school and achievements are not shown (owner's decision); the brief lists them, so this is a known deviation.
4. Completed subjects are listed by name without descriptions.
5. Internship has no dates (not provided).
6. Free hosting may ignore some `.htaccess` headers; if so, the site still works but security headers must be re-checked.
7. The linked FilmSpace team repository is public and contains learning-level settings (DEBUG on, secret key in code, test database, committed venv); it is not deployed anywhere. Accepted by the owner and the team.
8. The 3D scene can be heavy on very old devices; a plain map is offered when it fails.
""") + todo('after deployment, replace the table values and attach screenshots.'))
    parts.append("<h1>10. Reflection</h1>" + todo('this text is a DRAFT built from the real events. Edit it into your own words (400-600 words) before submitting.') + md(read('08_REFLECTION.md')))
    parts.append("<h1>Appendix A. Deployment guide</h1>" + md(read('07_DEPLOYMENT.md').split('\n', 1)[1].replace('\n## ', '\n### ')))
    return '\n'.join(parts)


def build_evidence():
    import exchanges
    def box(label, text, pre=True):
        t = html.escape(text)
        return f'<div class="box"><h4>{label}</h4><pre>{t}</pre></div>'
    parts = ["""<div class="cover"><h1 class="first">AI Evidence</h1>
<p style="font-size:14pt"><b>ASSEM: A World in Progress</b><br>TSIS #01, Software Engineering, KBTU</p>
<p>Tool: Claude (Anthropic) in claude.ai with an agent environment (files, shell, browser tests). Chat: "Проверка кнопок и функций".<br>
Contents: this file holds 8 meaningful exchanges, each with the exact prompt, the complete response and an evaluation. The initial prompt is also saved as <code>docs/ai_evidence/00_initial_prompt.txt</code>.</p>
<p><b>How to read it.</b> Prompts and answers are copied word for word. Where the assistant ran long scripts or tools, the call is replaced by a line in [square brackets] saying what it did; the full log is in the chat history. Emoji status icons are written as words because the PDF font has no emoji. The owner writes in Russian, so most exchanges are in Russian.</p>
<p><b>Overall evaluation, accepted / corrected / rejected suggestions and the context engineering used:</b> see section 8 of 01_Report.pdf and docs/06_AI_USE.md (copied below).</p></div>"""]
    for e in exchanges.EX:
        parts.append(f'<h1>{e["id"]}. {html.escape(e["title"])}</h1>')
        parts.append(f'<p class="meta">{html.escape(e["date_note"])} | Purpose: {html.escape(e["purpose"])}</p><p><b>Context.</b> {html.escape(e["context"])}</p>')
        if 'prompt_file' in e:
            parts.append(box('Prompt (exact, complete)', open(D('ai_evidence', e['prompt_file']), encoding='utf-8').read()))
            resp = open(D('ai_evidence', e['response_file']), encoding='utf-8').read()
            parts.append(f'<p class="meta">{html.escape(e["response_note"])}</p>' + box('Response (final message, exact)', resp))
        else:
            parts.append(box('Prompt (exact)', e['prompt']))
            parts.append(box('Response (complete)', e['response']))
            for p, r in e.get('followups', []):
                parts.append(box('Follow-up prompt (exact)', p))
                parts.append(box('Response (complete)', r))
        parts.append(f'<p><b>Evaluation (draft by the assistant, to be confirmed by the owner).</b> {html.escape(e["evaluation"])}</p>')
    parts.append('<h1>Summary of AI use</h1>' + md(read('06_AI_USE.md').split('\n', 1)[1]))
    return '\n'.join(parts)


def to_pdf(browser, body, path, title):
    doc = f'<!doctype html><html lang="en"><head><meta charset="utf-8"><title>{html.escape(title)}</title><style>{CSS}</style></head><body>{body}</body></html>'
    tmp = path + '.html'
    with open(tmp, 'w', encoding='utf-8') as f:
        f.write(doc)
    pg = browser.new_page()
    pg.goto('file://' + tmp)
    pg.pdf(path=path, format='A4', print_background=True, display_header_footer=True, margin=dict(top='18mm', bottom='18mm', left='16mm', right='16mm'),
           header_template='<div></div>', footer_template=f'<div style="font-size:7pt;width:100%;text-align:center;color:#666">{html.escape(title)} - page <span class="pageNumber"></span> / <span class="totalPages"></span></div>')
    pg.close()
    os.remove(tmp)


if __name__ == '__main__':
    with sync_playwright() as p:
        b = p.chromium.launch()
        to_pdf(b, build_report(), os.path.join(OUT, '01_Report.pdf'), 'TSIS 01 Report - ASSEM')
        to_pdf(b, build_evidence(), os.path.join(OUT, '03_AI_Evidence.pdf'), 'TSIS 01 AI Evidence - ASSEM')
        b.close()
    print('written to', OUT)
