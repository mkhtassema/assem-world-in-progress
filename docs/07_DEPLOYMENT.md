# 07. Deployment and release (InfinityFree)

Everything here must be done by Assem herself: the account, the passwords and the upload. **Never send passwords or verification codes to anyone, including the AI assistant, and never put them in the repository, the report or the e-mail.**

## A. Create the hosting
1. Open https://www.infinityfree.com and register (e-mail and password you choose).
2. Create a hosting account. Choose a free subdomain, e.g. `yourstudentid.freedev.app` (the brief suggests StudentID plus the free domain; use what the brief says).
3. Wait until the account is "Active" (a few minutes).
4. In the control panel, open **SSL certificates** and install the free certificate for the domain; the redirect from `http` to `https` is already enabled by three lines in `.htaccess` (put `#` in front of them if the site ever loops).

## B. Build
    npm ci
    npm run build           # creates dist/
    python3 tests/run_all.py   # all tests should pass before upload

## C. Upload
Use the **Online File Manager** or an FTP client (FileZilla) with the FTP details from the InfinityFree panel.
1. Open the folder `htdocs/` of your domain; delete the default `index2.html` placeholder.
2. Upload the **contents** of `dist/` into `htdocs/` (not the folder itself): `index.html`, `404.html`, `theme.js`, `.htaccess`, `assets/`, `images/`.
3. Make sure `.htaccess` is there (it is a hidden file; in the web file manager enable "show hidden files"). It makes direct addresses like `/about` work and sets security headers.
4. If the site is blank after the upload, open the browser console. A message about "Content Security Policy" means the `.htaccess` header is too strict for the host: comment out the `Content-Security-Policy` line, re-upload, and tell your teacher in the limitations list.
5. If direct addresses give a 404 page, the host ignores `.htaccess`. Build the fallback instead: `VITE_ROUTER=hash VITE_BASE=./ npm run build` and upload again; the site then uses addresses like `/#/about`.

## D. Test the public site
1. Open the address on a phone and a computer, in a private window.
2. Run: `python3 tests/run_all.py https://YOUR-DOMAIN` (needs Playwright). Keep `tests/results/results_remote.md`; this is your "public URL tests".
3. Do the checks M-05 in `05_TEST_PLAN.md` (padlock, redirect from `http`, Network tab shows only your domain).
4. Take screenshots: home on desktop, home on phone, About in Kazakh, Connect with privacy statement, the padlock. Save them in `docs/screenshots/`.

## E. Repository and release tag
1. Create a **public** repository on GitHub (for example `assem-world-in-progress`) under your account. Do not put passwords in it.
2. In the project folder (already a Git repository with the project history):

       git remote add origin https://github.com/YOURNAME/assem-world-in-progress.git
       git push -u origin main
       git tag -a v1.0.0 -m "TSIS #01 release"
       git push origin v1.0.0
3. Open the commit page for the tag and copy the **commit id** (7+ characters, `git rev-parse --short v1.0.0`).

## F. Fill in the demo file
Edit `04_Demo.txt` (public HTTPS URL, final commit id and date, known limitations) and `01_Report.pdf` section "Launch evidence" with the same values. If you change the content afterwards, re-run the tests, commit, re-tag (`v1.0.1`) and update both.

## G. Release checklist
- [ ] Russian and Kazakh text reviewed by you (ideally by a native speaker)
- [ ] All facts on the site are true and you agree to publish them
- [ ] FilmSpace repository checked for secrets (database file, `SECRET_KEY`, `DEBUG`)
- [ ] `npm audit` shows 0 vulnerabilities; tests pass
- [ ] Deployed; HTTPS works; public tests saved; screenshots saved
- [ ] Manual test with another person recorded (`05_TEST_PLAN.md`, M-02)
- [ ] Five teacher checkpoints recorded
- [ ] Reflection (400-600 words) edited by you
- [ ] E-mail prepared with the correct address and subject (see `SUBMISSION_EMAIL.txt`)
