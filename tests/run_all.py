#!/usr/bin/env python3
"""Automated test suite for ASSEM (TSIS #01, Task 6).

Run:  npm run build && python3 tests/run_all.py        (needs: pip install playwright && playwright install chromium)
Run against a deployed site:  python3 tests/run_all.py https://YOUR-SUBDOMAIN.freedev.app

Every test has an ID (T-01...) and lists the acceptance criteria (AC-xx) it covers, see docs/03_TRACEABILITY.md.
Results are written to tests/results/results.json and tests/results/results.md; screenshots go to tests/results/evidence/.
"""
import gzip, json, os, re, subprocess, sys, time, datetime
from playwright.sync_api import sync_playwright

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.join(HERE, '..')
OUT = os.path.join(HERE, 'results')
EVID = os.path.join(OUT, 'evidence')
os.makedirs(EVID, exist_ok=True)
sys.path.insert(0, HERE)

REMOTE = sys.argv[1].rstrip('/') if len(sys.argv) > 1 else None
PORT = 4190
BASE = REMOTE or f'http://127.0.0.1:{PORT}'
GL = ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist']
LANGS = {'en': 'en', 'ru': 'ru', 'kz': 'kk'}                      # ?lang value -> expected <html lang>
ROUTES = ['/', '/about', '/exploration', '/projects', '/projects/filmspace', '/journey', '/beyond', '/connect', '/explore']
MAIN = ['/about', '/exploration', '/projects', '/journey', '/beyond', '/connect']
SEEN = "sessionStorage.setItem('assem.entered','1')"              # skip the entrance animation
AXE = open(os.path.join(ROOT, 'node_modules', 'axe-core', 'axe.min.js'), encoding='utf-8').read()

results = []


def record(tid, title, acs, fn):
    t0 = time.time()
    try:
        problems, note = fn()
        status = 'FAIL' if problems else ('SKIP' if note.startswith('NOT RUN') or note.startswith('skipped') else 'PASS')
    except Exception as e:  # a crashing test is a failing test
        problems, note, status = [f'exception: {e!r}'], '', 'FAIL'
    results.append(dict(id=tid, title=title, covers=acs, status=status, problems=problems[:12], note=note, seconds=round(time.time() - t0, 1)))
    print(f'{status}  {tid}  {title}' + ('' if not problems else '\n      ' + '\n      '.join(map(str, problems[:5]))))


def page(browser, w=1366, h=850, **kw):
    ctx = browser.new_context(viewport={'width': w, 'height': h}, **kw)
    ctx.add_init_script(SEEN)
    return ctx, ctx.new_page()


def go(pg, path, lang='en', webgl=False, wait=500):
    q = f'?lang={lang}' + ('' if webgl else '&webgl=off')
    pg.goto(BASE + path + q)
    pg.wait_for_selector('h1', state='attached')
    pg.wait_for_timeout(wait)


def reveal(pg):
    pg.evaluate("document.querySelectorAll('.unveil').forEach(e=>e.classList.add('is-shown'))")


def main_text(pg):
    return pg.evaluate("document.querySelector('main')?.innerText || document.body.innerText")


def run(b):
    # ---------- T-01 navigation, titles, direct URLs ----------
    def t01():
        pr = []
        ctx, pg = page(b)
        titles = {}
        for lang in LANGS:
            for path in ROUTES:
                go(pg, path, lang)
                title = pg.title()
                titles[(lang, path)] = title
                if not pg.locator('h1').first.inner_text().strip(): pr.append(f'{lang} {path}: empty h1')
                if '·' not in title or title.startswith('·'): pr.append(f'{lang} {path}: unhelpful title {title!r}')
        for lang in LANGS:
            if len({titles[(lang, p)] for p in ROUTES}) != len(ROUTES): pr.append(f'{lang}: page titles are not unique')
        ctx.close()
        return pr, f'{len(LANGS) * len(ROUTES)} page loads, each opened by direct URL'
    record('T-01', 'Every page opens by direct URL with a unique, meaningful title (3 languages)', ['AC-09'], t01)

    # ---------- T-02 unknown URL ----------
    def t02():
        pr = []
        ctx, pg = page(b)
        for lang in LANGS:
            pg.goto(f'{BASE}/this/page/does-not-exist?lang={lang}&webgl=off'); pg.wait_for_selector('h1', state='attached'); pg.wait_for_timeout(300)
            home = pg.locator('main a[href="/"]')
            if home.count() < 1: pr.append(f'{lang}: no link back home on the 404 page')
            else:
                home.first.click(); pg.wait_for_timeout(400)
                if urlpath(pg) != '/': pr.append(f'{lang}: home link led to {pg.url}')
        pg.screenshot(path=f'{EVID}/T-02-404.png')
        ctx.close()
        return pr, ''
    record('T-02', 'Unknown address shows a friendly 404 page with a way home', ['AC-10'], t02)

    # ---------- T-03 language switching ----------
    def t03():
        pr = []
        ctx, pg = page(b)
        for path in ['/'] + MAIN + ['/projects/filmspace']:
            go(pg, path, 'en')
            seen = {}
            for code, htmllang in (('ru', 'ru'), ('kz', 'kk'), ('en', 'en')):
                pg.locator('[role=group] button[aria-pressed]', has_text=code.upper()).first.click(); pg.wait_for_timeout(450)
                seen[code] = pg.locator('h1').first.inner_text()
                if pg.evaluate('document.documentElement.lang') != htmllang: pr.append(f'{path}: <html lang> wrong after {code}')
                if urlpath(pg) != path: pr.append(f'{path}: lost the page after switching to {code} ({pg.url})')
            if len(set(seen.values())) < 3 and path not in ('/', '/projects/filmspace'): pr.append(f'{path}: heading did not change between languages {seen}')
        # persistence
        go(pg, '/about', 'en'); pg.locator('[role=group] button[aria-pressed]', has_text='KZ').first.click(); pg.wait_for_timeout(450)
        pg.goto(BASE + '/connect?webgl=off'); pg.wait_for_selector('h1', state='attached'); pg.wait_for_timeout(300)
        if pg.evaluate('document.documentElement.lang') != 'kk': pr.append('chosen language was not remembered on another page')
        pg.reload(); pg.wait_for_selector('h1', state='attached'); pg.wait_for_timeout(300)
        if pg.evaluate('document.documentElement.lang') != 'kk': pr.append('chosen language was not remembered after reload')
        ctx.close()
        return pr, 'language buttons on 8 pages; <html lang> en/ru/kk; choice kept after reload'
    record('T-03', 'Language switching on every main page keeps the page, sets <html lang>, is remembered', ['AC-03', 'AC-04'], t03)

    # ---------- T-04 home ----------
    def t04():
        pr = []
        ctx, pg = page(b)
        for lang in LANGS:
            go(pg, '/', lang)
            intro = pg.locator('[class*=introText]').first
            if not intro.is_visible() or len(intro.inner_text()) < 30: pr.append(f'{lang}: introduction not visible')
            sw = pg.locator('[role=group] button[aria-pressed]:visible')
            if sw.count() != 3 or sw.nth(2).bounding_box()['y'] > 850: pr.append(f'{lang}: language selector not fully visible on first screen')
        pg.screenshot(path=f'{EVID}/T-04-home.png')
        # entrance screen offers the selector too
        c2 = b.new_context(viewport={'width': 1366, 'height': 850}); p2 = c2.new_page()
        p2.goto(BASE + '/entry?webgl=off'); p2.wait_for_timeout(900)
        if p2.locator('[role=group] button[aria-pressed]:visible').count() < 3: pr.append('entrance screen has no language selector')
        p2.screenshot(path=f'{EVID}/T-04-entrance.png'); c2.close(); ctx.close()
        return pr, 'intro and EN/RU/KZ selector visible without scrolling, also on the entrance screen'
    record('T-04', 'Home page shows a short introduction and a clear language selector', ['AC-01', 'AC-02'], t04)

    # ---------- T-05 about ----------
    def t05():
        pr = []
        ctx, pg = page(b)
        need = {'en': ['KBTU', 'Information Systems', '2028'], 'ru': ['КБТУ', 'Информационные системы', '2028'], 'kz': ['ҚБТУ', 'Ақпараттық жүйелер', '2028']}
        for lang in LANGS:
            go(pg, '/about', lang); reveal(pg); pg.wait_for_timeout(200)
            txt = main_text(pg)
            for w in need[lang]:
                if w not in txt: pr.append(f'{lang}: missing {w!r}')
            if pg.locator('main li').count() < 27: pr.append(f'{lang}: subject lists incomplete ({pg.locator("main li").count()} items)')
        pg.screenshot(path=f'{EVID}/T-05-about.png', full_page=True)
        ctx.close()
        return pr, 'education, 21 completed and 6 current subjects present in all languages'
    record('T-05', 'About page shows KBTU, major, years, completed and current subjects', ['AC-05'], t05)

    # ---------- T-06 beyond ----------
    def t06():
        pr = []
        ctx, pg = page(b)
        for lang in LANGS:
            go(pg, '/beyond', lang)
            bs = pg.locator('h2 button[aria-controls^="topic-"]')
            if bs.count() != 4: pr.append(f'{lang}: expected 4 topics, found {bs.count()}')
            for i in range(bs.count()):
                if bs.nth(i).get_attribute('aria-expanded') != 'true': bs.nth(i).click()
                pg.wait_for_timeout(120)
                panel = pg.locator('#' + bs.nth(i).get_attribute('aria-controls'))
                if bs.nth(i).get_attribute('aria-expanded') != 'true' or not panel.is_visible() or len(panel.inner_text().strip()) < 15: pr.append(f'{lang}: topic {i} did not open with text')
        ctx.close()
        return pr, '4 topics open and show text in 3 languages'
    record('T-06', 'Interests: every topic opens and shows its text', ['AC-06'], t06)

    # ---------- T-07 projects ----------
    def t07():
        pr = []
        ctx, pg = page(b)
        for lang in LANGS:
            go(pg, '/projects', lang)
            card = pg.locator('main ul a[href*="/projects/"]')
            if card.count() != 1: pr.append(f'{lang}: expected 1 project card, found {card.count()}')
            card.first.click(); pg.wait_for_selector('h1', state='attached'); pg.wait_for_timeout(500)
            if urlpath(pg) != '/projects/filmspace': pr.append(f'{lang}: wrong page {pg.url}')
            ext = pg.locator('main a[target=_blank]')
            if ext.count() < 1: pr.append(f'{lang}: no repository link')
            for i in range(ext.count()):
                href = ext.nth(i).get_attribute('href')
                if not href.startswith('https://'): pr.append(f'{lang}: non-https link {href}')
            txt = main_text(pg)
            for w in ('Angular', 'Django'):
                if w not in txt: pr.append(f'{lang}: technology {w} missing')
            pg.go_back(); pg.wait_for_timeout(500)
            if urlpath(pg) != '/projects': pr.append(f'{lang}: back button did not return to the list')
        ctx.close()
        return pr, 'card -> detail -> repository link (https) -> browser Back'
    record('T-07', 'Projects: detail page, technologies, safe https repository link, Back works', ['AC-07'], t07)

    # ---------- T-08 contact & privacy ----------
    def t08():
        pr = []
        ctx, pg = page(b)
        for lang in LANGS:
            go(pg, '/connect', lang)
            txt = main_text(pg)
            for host in ('linkedin.com', 'github.com'):
                a = pg.locator(f'main a[href*="{host}"]')
                if a.count() != 1: pr.append(f'{lang}: {host} link count {a.count()}')
                else:
                    rel = a.first.get_attribute('rel') or ''
                    if a.first.get_attribute('target') != '_blank' or 'noopener' not in rel or 'noreferrer' not in rel: pr.append(f'{lang}: {host} link lacks target/noopener/noreferrer')
            if pg.locator('main section[aria-labelledby=privacy-title]').count() != 1: pr.append(f'{lang}: privacy statement missing')
            if re.search(r'\+?\d[\d\s\-()]{9,}', txt) or '@' in txt: pr.append(f'{lang}: page shows a phone-like number or e-mail')
        pg.screenshot(path=f'{EVID}/T-08-connect.png', full_page=True)
        ctx.close()
        return pr, 'LinkedIn/GitHub open in a new tab with noopener noreferrer; privacy statement shown; no phone or e-mail'
    record('T-08', 'Contact: professional links are safe, privacy statement shown, no private data', ['AC-08'], t08)

    # ---------- T-09 keyboard ----------
    def t09():
        pr = []
        ctx, pg = page(b)
        go(pg, '/about', 'en')
        pg.keyboard.press('Tab')
        first = pg.evaluate("document.activeElement.className + '|' + document.activeElement.getAttribute('href')")
        if 'skip' not in first: pr.append(f'first Tab stop is not the skip link ({first})')
        pg.keyboard.press('Enter'); pg.wait_for_timeout(200)
        if pg.evaluate("document.activeElement.id") != 'main': pr.append('skip link did not move focus to main content')
        reached = set()
        go(pg, '/about', 'en')
        for _ in range(40):
            pg.keyboard.press('Tab')
            reached.add(pg.evaluate("(document.activeElement.textContent||'').trim().slice(0,30)"))
            vis = pg.evaluate("""(() => { const e = document.activeElement; if (!e || e === document.body) return true; const s = getComputedStyle(e);
                                 return (s.outlineStyle !== 'none' && parseFloat(s.outlineWidth) > 0) || s.boxShadow !== 'none' || e.matches(':focus-visible'); })()""")
            if not vis: pr.append(f'no visible focus on {reached}')
        for label in ('About', 'Exploration', 'Projects', 'Journey', 'Beyond', 'Connect'):
            if not any(label in r for r in reached): pr.append(f'menu item {label} not reachable by keyboard in 40 Tab presses')
        # menu dialog opens with the keyboard and closes with Escape
        go(pg, '/about', 'en')
        pg.get_by_role('button', name='Menu').focus(); pg.keyboard.press('Enter'); pg.wait_for_timeout(500)
        if not pg.locator('dialog[open]').count(): pr.append('menu did not open with Enter')
        pg.keyboard.press('Escape'); pg.wait_for_timeout(400)
        if pg.locator('dialog[open]').count(): pr.append('menu did not close with Escape')
        ctx.close()
        return pr, 'skip link first, all six rooms reachable, focus visible, menu works from the keyboard'
    record('T-09', 'Keyboard-only use: skip link, reachable navigation, visible focus, Escape closes menu', ['AC-11'], t09)

    # ---------- T-10 accessibility (axe-core) ----------
    def t10():
        pr = []
        total = 0
        for theme in ('light', 'dark'):
            ctx, pg = page(b, 1440, 900, color_scheme=theme, reduced_motion='reduce', bypass_csp=True)  # axe is injected as an inline script
            for lang in LANGS:
                for path in ROUTES[:-1] + ['/entry', '/nope']:
                    go(pg, path, lang, wait=900); reveal(pg); pg.wait_for_timeout(100)
                    pg.add_script_tag(content=AXE)
                    v = pg.evaluate("axe.run(document,{resultTypes:['violations']}).then(r=>r.violations.map(v=>v.id+' ('+v.impact+'): '+v.nodes[0].target.join(' ')))")
                    total += 1
                    for x in v: pr.append(f'{theme} {lang} {path}: {x}')
            ctx.close()
        return pr, f'axe-core 4.x, {total} page states (2 themes x 3 languages x pages), 0 violations required'
    record('T-10', 'Accessibility: axe-core finds no violations (colour contrast, names, landmarks, language)', ['AC-12'], t10)

    # ---------- T-11 no WebGL ----------
    def t11():
        pr = []
        ctx, pg = page(b)
        go(pg, '/explore', 'en')   # webgl=off
        if pg.locator('canvas').count() != 0: pr.append('canvas present although WebGL is off')
        links = pg.locator('main a[href^="/"]')
        if links.count() < 6: pr.append(f'fallback map lists {links.count()} rooms')
        pg.locator('main a[href="/journey"]').first.click(); pg.wait_for_timeout(500)
        if urlpath(pg) != '/journey': pr.append('fallback link did not open the room')
        ctx.close()
        # context loss on a real WebGL page
        ctx, pg = page(b, 390, 844)
        pg.goto(BASE + '/explore?lang=en'); pg.wait_for_timeout(5000)
        if pg.locator('canvas').count() == 1:
            pg.evaluate("(()=>{const c=document.querySelector('canvas');(c.getContext('webgl2')).getExtension('WEBGL_lose_context').loseContext()})()"); pg.wait_for_timeout(1500)
            if pg.locator('canvas').count() != 0 or pg.locator('main a[href="/journey"]').count() < 1: pr.append('lost WebGL context did not switch to the fallback map')
        ctx.close()
        return pr, 'WebGL off -> map of rooms; WebGL context lost at run time -> map of rooms'
    record('T-11', 'Graceful failure: without WebGL (or after context loss) every room is still reachable', ['AC-13'], t11)

    # ---------- T-12 reduced motion & theme ----------
    def t12():
        pr = []
        ctx, pg = page(b, reduced_motion='reduce')
        go(pg, '/projects', 'en')
        longest = pg.evaluate("""(() => { let m = 0; for (const e of document.querySelectorAll('*')) { const s = getComputedStyle(e);
            for (const d of [s.transitionDuration, s.animationDuration]) for (const x of d.split(',')) m = Math.max(m, parseFloat(x) * (x.includes('ms') ? 0.001 : 1)); } return m; })()""")
        if longest > 0.05: pr.append(f'animations/transitions still run with reduced motion ({longest}s)')
        ctx.close()
        ctx, pg = page(b, color_scheme='light')
        go(pg, '/about', 'en')
        before = pg.evaluate("document.documentElement.dataset.theme")
        pg.locator('button[class*=theme]').first.click(); pg.wait_for_timeout(900)
        after = pg.evaluate("document.documentElement.dataset.theme")
        pg.reload(); pg.wait_for_selector('h1', state='attached'); pg.wait_for_timeout(500)
        kept = pg.evaluate("document.documentElement.dataset.theme")
        if before == after or kept != after: pr.append(f'theme not toggled/kept ({before}->{after}->{kept})')
        ctx.close()
        return pr, 'reduced-motion removes animations; theme toggle is remembered after reload'
    record('T-12', 'Comfort: reduced-motion preference respected; theme choice persists', ['AC-14', 'AC-15'], t12)

    # ---------- T-13 responsive ----------
    def t13():
        pr = []
        for w, h in ((320, 640), (375, 667), (414, 896), (768, 1024), (1024, 768), (1920, 1080)):
            ctx, pg = page(b, w, h)
            for lang in LANGS:
                for path in ROUTES[:-1]:
                    go(pg, path, lang, wait=250)
                    if pg.evaluate('document.documentElement.scrollWidth > innerWidth + 1'): pr.append(f'{w}px {lang} {path}: horizontal scroll')
            # menu is usable on this size
            go(pg, '/about', 'en'); pg.get_by_role('button', name='Menu').click(); pg.wait_for_timeout(500)
            if not pg.locator('dialog[open] a').count(): pr.append(f'{w}px: menu shows no links')
            if w in (320, 1920): pg.screenshot(path=f'{EVID}/T-13-menu-{w}.png')
            ctx.close()
        return pr, '320, 375, 414, 768, 1024, 1920 px x 3 languages x 8 pages: no sideways scrolling; menu opens'
    record('T-13', 'Responsive layout from 320 to 1920 px without horizontal scrolling; menu usable', ['AC-16'], t13)

    # ---------- T-14 privacy of visitors ----------
    def t14():
        pr = []
        ctx, pg = page(b)
        reqs = []
        pg.on('request', lambda r: reqs.append(r.url))
        for path in ROUTES:
            pg.goto(BASE + path + '?lang=ru'); pg.wait_for_timeout(1500)
        origin = BASE
        foreign = sorted({u for u in reqs if not (u.startswith(origin) or u.startswith('data:') or u.startswith('blob:'))})
        if foreign: pr.append(f'requests to other hosts: {foreign[:5]}')
        if ctx.cookies(): pr.append(f'cookies set: {[c["name"] for c in ctx.cookies()]}')
        keys = pg.evaluate("[...Object.keys(localStorage), ...Object.keys(sessionStorage)]")
        if any(not k.startswith('assem.') for k in keys): pr.append(f'unexpected storage keys {keys}')
        ctx.close()
        return pr, f'{len(reqs)} requests, all to the site itself; no cookies; storage keys: assem.lang, assem.theme, assem.entered'
    record('T-14', 'Visitor privacy: no third-party requests, no cookies, only three preference keys stored', ['NFR-04'], t14)

    # ---------- T-15 security headers / CSP ----------
    def t15():
        pr = []
        ctx = b.new_context(viewport={'width': 1366, 'height': 850}); ctx.add_init_script(SEEN); pg = ctx.new_page()
        viol = []
        pg.on('console', lambda m: viol.append(m.text[:160]) if ('Content Security Policy' in m.text or 'Refused to' in m.text) else None)
        pg.on('pageerror', lambda e: viol.append(str(e)))
        for path in ROUTES:
            for lang in ('en', 'kz'):
                pg.goto(BASE + path + f'?lang={lang}'); pg.wait_for_timeout(1200)   # WebGL enabled: the 3D scene runs under the policy
        if viol: pr.append(f'policy violations/errors: {viol[:3]}')
        r = pg.request.get(BASE + '/about')
        h = {k.lower(): v for k, v in r.headers.items()}
        for need in ('content-security-policy', 'x-content-type-options', 'referrer-policy', 'permissions-policy', 'x-frame-options'):
            if need not in h: pr.append(f'header {need} missing' + (' (hosting may add it only after upload of .htaccess)' if REMOTE else ''))
        csp = h.get('content-security-policy', '')
        if "script-src 'self'" not in csp or 'unsafe-eval' in csp: pr.append('CSP does not restrict scripts to the site itself')
        ctx.close()
        return pr, 'whole site incl. 3D scene runs with script-src self; no inline/eval scripts; headers from public/.htaccess'
    record('T-15', 'Security: strict Content-Security-Policy and headers; site works without violations', ['NFR-05'], t15)

    # ---------- T-16 sensitive data scan ----------
    def t16():
        pr = []
        pats = {'phone': r'(?:\+7|8)[\s\-(]*\d{3}[\s\-)]*\d{3}[\s\-]*\d{2}[\s\-]*\d{2}', 'e-mail': r'[\w.+-]+@[\w-]+\.[\w.]+', 'IIN/ID (12 digits)': r'\b\d{12}\b',
                'grades': r'\bGPA\b|\bGrade point|\b(?:A-|B\+|B-|C\+)\b|средний балл|орташа балл', 'placeholder': r'lorem ipsum|TODO|FIXME|placeholder|Заполнитель|\[\[|undefined|\bNaN\b'}
        targets = []
        for dp, _, fs in os.walk(os.path.join(ROOT, 'src', 'content')):
            targets += [os.path.join(dp, f) for f in fs if f.endswith('.ts')]
        targets += [os.path.join(ROOT, 'src', 'config', 'site.ts'), os.path.join(ROOT, 'index.html')]
        for t in targets:
            txt = open(t, encoding='utf-8').read()
            for name, rx in pats.items():
                for m in re.finditer(rx, txt, flags=re.I):
                    if name == 'e-mail' and ('noreply' in m.group(0)): continue
                    pr.append(f'{os.path.relpath(t, ROOT)}: {name}: {m.group(0)[:40]}')
        # rendered text of every page in every language
        ctx, pg = page(b)
        for lang in LANGS:
            for path in ROUTES:
                go(pg, path, lang, wait=250)
                txt = main_text(pg)
                for name, rx in pats.items():
                    m = re.search(rx, txt, flags=re.I)
                    if m: pr.append(f'rendered {lang} {path}: {name}: {m.group(0)[:40]}')
        ctx.close()
        return pr, 'source content + 27 rendered pages scanned for phone, e-mail, ID numbers, grades, placeholders'
    record('T-16', 'No private identifiers, grades, phone/e-mail or placeholder text anywhere in content', ['NFR-04'], t16)

    # ---------- T-17 input validation ----------
    def t17():
        pr = []
        ctx, pg = page(b)
        go(pg, '/about', 'en')
        if pg.locator('form, input, textarea, select').count(): pr.append('the site has form controls; validation messages would be required')
        for q in ('?lang=xx', '?lang=<script>alert(1)</script>', '?lang=ru%00', '?field=<img src=x onerror=alert(1)>'):
            dialogs = []
            pg.on('dialog', lambda d: (dialogs.append(d.message), d.dismiss()))
            pg.goto(BASE + '/exploration' + q + '&webgl=off' if q.startswith('?field') else BASE + '/exploration' + q + '&webgl=off'); pg.wait_for_selector('h1', state='attached'); pg.wait_for_timeout(500)
            if dialogs: pr.append(f'script executed for {q}')
            if pg.evaluate('document.documentElement.lang') not in ('en', 'ru', 'kk'): pr.append(f'invalid <html lang> for {q}')
            if '<script' in pg.evaluate('document.body.innerHTML').lower().replace('<script src', ''): pr.append(f'raw markup injected for {q}')
        ctx.close()
        return pr, 'no form fields exist; hostile ?lang= and ?field= values are ignored and never executed'
    record('T-17', 'Input validation: no forms (nothing to submit); hostile URL parameters are harmless', ['NFR-05'], t17)

    # ---------- T-18 content completeness across languages ----------
    def t18():
        pr = []
        ctx, pg = page(b)
        shape = {}
        for lang in LANGS:
            for path in ROUTES[:-1]:
                go(pg, path, lang, wait=250); reveal(pg)
                if path == '/beyond':
                    for bt in pg.locator('h2 button[aria-controls^="topic-"]').all():
                        if bt.get_attribute('aria-expanded') != 'true': bt.click()
                shape[(lang, path)] = (pg.locator('main li').count(), pg.locator('main h2').count(), pg.locator('main a').count())
        for path in ROUTES[:-1]:
            s = {shape[(l, path)] for l in LANGS}
            if len(s) != 1: pr.append(f'{path}: structure differs between languages {[shape[(l, path)] for l in LANGS]}')
        # identical text in all three languages would mean an untranslated string
        texts = {}
        for lang in LANGS:
            go(pg, '/about', lang); reveal(pg)
            texts[lang] = set(pg.evaluate("[...document.querySelectorAll('main p, main h2, main h3')].map(e=>e.innerText.trim()).filter(t=>t.length>25)"))
        same = texts['en'] & texts['ru'] & texts['kz']
        if same: pr.append(f'text identical in all three languages (untranslated?): {list(same)[:3]}')
        ctx.close()
        return pr, 'same lists/headings/links on every page in EN, RU, KZ; no untranslated sentences on About'
    record('T-18', 'Three-language completeness: same structure everywhere, nothing left untranslated', ['AC-03', 'NFR-07'], t18)

    # ---------- T-19 build quality ----------
    def t19():
        pr = []
        if REMOTE: return [], 'skipped for a deployed site (build checks run locally)'
        r = subprocess.run(['npx', 'tsc', '--noEmit'], cwd=ROOT, capture_output=True, text=True)
        if r.returncode: pr.append('TypeScript errors: ' + r.stdout[:200])
        a = subprocess.run(['npm', 'audit', '--json'], cwd=ROOT, capture_output=True, text=True)
        try:
            meta = json.loads(a.stdout)['metadata']['vulnerabilities']
            if meta.get('total', 0): pr.append(f'npm audit: {meta}')
        except Exception as e:
            pr.append(f'npm audit not readable: {e!r}')
        html = open(os.path.join(ROOT, 'dist', 'index.html'), encoding='utf-8').read()
        assets = re.findall(r'(?:src|href)="[^"]*?(assets/[^"]+\.(?:js|css))"', html)
        size = sum(len(gzip.compress(open(os.path.join(ROOT, 'dist', a), 'rb').read())) for a in assets)
        note = f'initial download {size // 1024} kB gzip in {len(assets)} files (budget 150 kB); the 3D scene loads afterwards'
        if size > 150 * 1024: pr.append(note)
        big = [f for f in os.listdir(os.path.join(ROOT, 'dist', 'assets')) if f.endswith('.js') and os.path.getsize(os.path.join(ROOT, 'dist', 'assets', f)) > 600_000]
        return pr, note + f'; lazy 3D chunk: {big}'
    record('T-19', 'Maintainability and performance: type-check clean, 0 known vulnerabilities, initial download within budget', ['NFR-06', 'NFR-07'], t19)

    # ---------- T-20 site works on a second browser engine, if installed ----------
    def t20():
        pr = []
        engines = []
        for name in ('firefox', 'webkit'):
            try:
                eb = getattr(PW, name).launch()
            except Exception:
                continue
            engines.append(name)
            ctx = eb.new_context(viewport={'width': 1366, 'height': 850}); ctx.add_init_script(SEEN); pg = ctx.new_page()
            errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
            for path in ('/', '/about', '/beyond', '/connect'):
                pg.goto(BASE + path + '?lang=kz&webgl=off'); pg.wait_for_selector('h1', state='attached'); pg.wait_for_timeout(400)
                if not pg.locator('h1').first.inner_text().strip(): pr.append(f'{name} {path}: empty heading')
            if errs: pr.append(f'{name}: {errs[:2]}')
            eb.close()
        return pr, ('engines tested: ' + ', '.join(engines)) if engines else 'NOT RUN: Firefox/WebKit are not installed in this environment (see docs/05_TEST_PLAN.md, manual test M-02)'
    record('T-20', 'Browser compatibility: Firefox/WebKit engines (when installed)', ['NFR-08'], t20)

    # ---------- T-21 journey filter ----------
    def t21():
        pr = []
        ctx, pg = page(b)
        for lang in LANGS:
            go(pg, '/journey', lang)
            fl = pg.locator('main [role=group] button[aria-pressed]')
            counts = []
            for i in range(fl.count()):
                fl.nth(i).click(); pg.wait_for_timeout(120)
                counts.append(pg.locator('main ol > li').count())
            if counts != [3, 1, 1, 1]: pr.append(f'{lang}: entries per filter {counts}, expected [3, 1, 1, 1] (all, study, internship, project)')
        ctx.close()
        return pr, 'filters All / Study / Internship / Project show 3, 1, 1, 1 entries in 3 languages'
    record('T-21', 'Journey timeline filter shows the right entries', ['FR-07'], t21)


def urlpath(pg):
    return re.sub(r'^https?://[^/]+', '', pg.url).split('?')[0].split('#')[0]


if __name__ == '__main__':
    srv = None
    if not REMOTE:
        import serve_dist
        srv = serve_dist.start(PORT)
    with sync_playwright() as PW:
        browser = PW.chromium.launch(args=GL)
        run(browser)
        browser.close()
    if srv: srv.shutdown()
    passed = sum(r['status'] == 'PASS' for r in results)
    stamp = datetime.datetime.now().strftime('%Y-%m-%d %H:%M')
    meta = dict(date=stamp, target=BASE, engine='Chromium (Playwright)', passed=passed, total=len(results))
    json.dump(dict(meta=meta, results=results), open(os.path.join(OUT, 'results_remote.json' if REMOTE else 'results.json'), 'w'), indent=1, ensure_ascii=False)
    lines = [f'# Test results\n', f'Run: {stamp}  |  Target: {BASE}  |  Browser engine: Chromium (Playwright)  |  **{passed}/{len(results)} passed** ({sum(r['status']=='SKIP' for r in results)} not run, see notes)\n', '| ID | Test | Covers | Result | Notes |', '|---|---|---|---|---|']
    for r in results:
        lines.append(f"| {r['id']} | {r['title']} | {', '.join(r['covers'])} | {r['status']} | {(r['note'] + ' ' + '; '.join(map(str, r['problems']))).strip()[:300]} |")
    open(os.path.join(OUT, 'results_remote.md' if REMOTE else 'results.md'), 'w', encoding='utf-8').write('\n'.join(lines) + '\n')
    skipped = sum(r['status'] == 'SKIP' for r in results)
    print(f'\n{passed}/{len(results)} passed, {skipped} not run')
    sys.exit(0 if passed + skipped == len(results) else 1)
