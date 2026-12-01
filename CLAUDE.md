# Homepage repo (Ahn-Ssu.github.io)

Static site. Content is in `data.js`; `index.html`, `style.css`, `app.js` only render it. No build step.

## Adding a newly accepted paper

Do these in order. Ask the user for anything missing; never invent authors, links or abstracts.

1. Need: title, full author list (order, `*` = equal contribution), venue + year, abstract, and any of arXiv / paper / code / video URLs. Short slug: lowercase, `-` only (e.g. `vcm`).
2. Only accepted, publicly visible work. Never add under-review or rejected submissions, review duties or prize money.
3. Add the paper to the top of `pubs` in `data.js` (newest first): `title, authors, venue, short, img, tags, links`. Tags: `oral`, `award`, `candidate`, `plain` (e.g. Workshop). Use DBLP or the camera-ready PDF for the author list.
4. Create the project page repo (needs `git` and a logged-in `gh`; check `gh auth status` first):
   ```
   python tools/new_paper.py --slug <slug> --title "..." --authors "A,B*,C" \
     --venue "WACV 2025" --arxiv <url> --abstract @abstract.txt
   ```
   It builds `../<slug>`, creates `Ahn-Ssu/<slug>` on GitHub, pushes, and enables Pages.
   Use `--dry-run` to only build the folder.
5. Put the teaser figure in the new repo at `assets/teaser.png` (hidden automatically if missing), commit and push there.
6. Thumbnail: take Figure 1 (or the most explanatory figure) from the camera-ready PDF, crop it, and fit it onto a white 600x400 canvas (3:2) saved as `assets/thumbs/<slug>.png`. Render the PDF page at about 200 dpi (`pdftoppm -r 200` or PyMuPDF), crop without the caption. Look at the result before using it.
7. In `data.js` set `slug: '<slug>'` on the paper (the `[ Project ]` link is added automatically) and `img: 'assets/thumbs/<slug>.png'`.
8. Update `updated`, add a News line if worth it, commit and push this repo.
9. Verify: open `https://ahn-ssu.github.io/<slug>/` (Pages can take about a minute) and the homepage; check the Project link works.

## Rules

- Keep the single-column, no-framework style. Do not add dependencies.
- Own name (`Suhyun Ahn`) is rendered bold automatically.
- Empty strings and empty lists hide their parts of the page. Leave them empty rather than inventing content.
