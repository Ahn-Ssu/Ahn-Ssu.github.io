# Homepage repo (Ahn-Ssu.github.io)

Static site. Content is in `data.js`; `index.html`, `style.css`, `app.js` only render it. No build step.

## Adding a newly accepted paper

Do these in order. Ask the user for anything missing; never invent authors, links or abstracts.

1. Need: title, full author list (order, `*` = equal contribution), venue + year, abstract, and any of arXiv / paper / code / video URLs. Short slug: lowercase, `-` only (e.g. `vcm`).
2. Only accepted, publicly visible work. Never add under-review or rejected submissions, review duties or prize money.
3. Add the paper to the top of `pubs` in `data.js` (newest first). `preprints` is a separate list for public arXiv papers; add to it only if the user asks. Copy an existing block and fill in:
   - `id`: short unique key, lowercase (e.g. `vcm`). Research, News and `#pub-<id>` links use it.
   - `name`: short label for the Research section. `selected: true` also shows it under "Selected" (keep this to a few papers).
   - `title, authors, venue, short, links`. Use DBLP or the camera-ready PDF for the author list. `paper` links go to the official source (DOI, CVF, proceedings).
   - `tldr`: one plain sentence taken from the abstract. Leave it out if unsure.
   - `bib`: fields for the Copy BibTeX button (`booktitle`, or `type: 'article'` with `journal`; `year`, `pages`, `doi`).
   - `tags`: badges next to the venue: `oral`, `award`, `candidate`. Research topics do not go here (step 7).
4. Create the project page repo (needs `git` and a logged-in `gh`; check `gh auth status` first):
   ```
   python tools/new_paper.py --slug <slug> --title "..." --authors "A,B*,C" \
     --venue "WACV 2025" --arxiv <url> --abstract @abstract.txt
   ```
   It builds `../<slug>`, creates `Ahn-Ssu/<slug>` on GitHub, pushes, and enables Pages.
   Use `--dry-run` to only build the folder.
5. Put the teaser figure in the new repo at `assets/teaser.png` (hidden automatically if missing), commit and push there.
6. Pictures: up to three per paper, the most striking first (result or teaser, then comparison, then pipeline). Crop them from the camera-ready PDF or the poster without the caption, at high resolution (`pdftoppm -r 400` or more), and fit each onto a white 1056x704 canvas (3:2) saved as `assets/figs/<id>-1.jpg`, `-2.jpg`, `-3.jpg`. Do not crop so far that the meaning is lost; labels must stay readable. Look at every result before using it. Then list them in the paper's `figs`:
   ```
   figs: [
     { src: 'assets/figs/<id>-1.jpg', cap: 'Short caption', alt: 'One sentence describing the picture' },
     { src: 'assets/figs/<id>-2.jpg', cap: 'Pipeline', alt: '...' }
   ],
   ```
   `cap` is shown under the picture (about 30 characters). `alt` is for screen readers and the enlarged view. For an animation add `still: '<png>'` and give another picture `print: true`, which is the one used in the PDF. A single `img: '...'` still works.
7. In `data.js` set `slug: '<slug>'` on the paper (the Project button is added automatically). Add the paper's `id` to `papers` of every matching theme in `research`: this both lists it in the Research section and shows the colored topic label above its title. Leave it out of all themes if none fits.
8. Update `updated` and add a News line at the top of `news` if worth it: `date: 'Dec 2026'`, one short sentence, no emoji, linking the paper with `<a href="#pub-<id>">`. Commit; push only if the user asks.
9. Verify: run `python -m http.server 8000`, check the paper under "All", its pictures, topic label and links, and a narrow window. After the push, open `https://ahn-ssu.github.io/<slug>/` (Pages can take about a minute) and the homepage; check the Project link works.

## Rules

- Keep the single-column, no-framework style. Do not add dependencies.
- Own name (`Suhyun Ahn`) is rendered bold automatically.
- Topic colors are set once, in `research` (`tag`, `color`). Do not set colors per paper.
- Always light theme. Column width is `--col` in `style.css`.
- Empty strings and empty lists hide their parts of the page. Leave them empty rather than inventing content.
