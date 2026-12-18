# GS Mock Test

Free mock tests for Indian government exams (SSC, UPSC, Banking, Railway, Police, State PSC, Teaching).
The test screen follows the computer-based tests used in real exams: instructions page, countdown timer,
section tabs, question palette with five statuses, Mark for Review, negative marking, optional section-wise
timers, submit summary, result analysis and solutions. Hindi and English on every page and every question.

It is a plain static site: HTML, CSS and JavaScript. No build step, no server, no database.
Attempts are saved in the visitor's browser (localStorage).

## Publish on GitHub Pages (no domain needed yet)

1. Create a new **public** repository on GitHub, for example `gs-mock-test`.
2. Upload everything from this folder to the repository root (`index.html` must be at the top level).
   On github.com: *Add file > Upload files*, drag the folder contents in, *Commit changes*.
3. Open *Settings > Pages*. Under *Build and deployment* choose *Deploy from a branch*, branch `main`, folder `/ (root)`, then *Save*.
4. After a minute the site is live at `https://YOUR-USERNAME.github.io/gs-mock-test/`.

All links in the site are relative, so it works on that address and later on your own domain without changes.

## Connect your domain later

1. In the repository root add a file named `CNAME` containing only your domain, for example `gsmocktest.com`
   (or set it in *Settings > Pages > Custom domain*).
2. At your domain registrar add DNS records:
   - `A` records for the root domain: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - `CNAME` record for `www` pointing to `YOUR-USERNAME.github.io`
3. When GitHub finishes checking DNS, tick *Enforce HTTPS* in *Settings > Pages*.

## Add a new test

1. Copy `data/tests/_template.json` to `data/tests/<test-id>.json`. Keep the file name the same as the `id` inside.
2. Fill in the sections and questions. `a` is the index of the correct option (0 = first, 3 = fourth).
   `hi` text is optional; if it is missing the English text is shown.
3. Rebuild the list: `python tools/build_index.py` (needs Python 3 only). This rewrites `data/index.json`.
   Without Python, add the test by hand to `data/index.json` using the existing entries as a pattern.
4. Commit and push. The test appears on the home page and in All tests.

Useful fields in a test file:

| Field | Meaning |
|---|---|
| `meta.cat` | Category id from `data/categories.json` (ssc, upsc, banking, railway, police, state, teaching, other) |
| `meta.type` | `full`, `sectional` or `practice` |
| `duration` | Total minutes |
| `sectionwise` | `true` gives each section its own `minutes` timer and locks a section after it ends (banking, police style) |
| `marking` | `correct` marks and `wrong` negative marks. A section can have its own `marking` too |

Edit `data/categories.json` to change exam groups. Sample tests in this repo are original practice questions.

## Run locally

Browsers block `fetch` on `file://`, so serve the folder:

```
python -m http.server 8000
```

then open http://localhost:8000.

## Folder map

```
index.html        home
tests.html        all tests with search and filters
exam.html         instructions and the timed test
result.html       score, section analysis, solutions
attempts.html     saved attempts
assets/           css and js
data/             categories.json, index.json, tests/*.json
tools/            build_index.py
```

## Good to know

- Results are stored per browser. A leaderboard or login needs a backend (Firebase or Supabase can be added later).
- Test files are public JSON, so answers can be read by anyone who opens the file. This suits practice tests.
- Not affiliated with any government body or exam conducting authority.
