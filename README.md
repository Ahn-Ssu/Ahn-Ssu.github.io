# Personal homepage (GitHub Pages)

Plain HTML/CSS/JS. No build step. All content lives in `data.js`.

## Files

| File | Role |
|---|---|
| `data.js` | Everything you edit: bio, links, news, awards, papers |
| `index.html`, `style.css`, `app.js` | Layout and rendering. Rarely touched |
| `assets/` | `photo.jpg`, `figs/` (paper pictures), `thumbs/` (older single pictures, Coming Soon), `posters/`, `certs/`, `og.png` (link preview) |

## Deploy

1. Create a repository named `<github-username>.github.io` (public).
2. Upload all files in this folder to the repository root.
3. Settings → Pages → Source: "Deploy from a branch", branch `main`, folder `/ (root)`.
4. After a minute the site is live at `https://<github-username>.github.io/`.

(A repository with any other name also works. The URL becomes `https://<github-username>.github.io/<repo>/`.)

## Preview locally

```
python3 -m http.server 8000
```

Open `http://localhost:8000`.

## Updating

- New paper: copy one block in `pubs`, put it at the top (newest first), and give it a new `id`. `CLAUDE.md` has the full steps.
- Pictures: save up to three 1056x704 (3:2) images as `assets/figs/<id>-1.jpg` and so on, and list them in `figs: [{ src, cap, alt }]`. Visitors swipe through them and click to enlarge. A single `img: '...'` also works. Without any, a venue tile is shown.
- Research topic: add the paper's `id` to `papers` of a theme in `research`. The colored label above the title appears by itself.
- Selected: `selected: true` shows the paper before "All" is clicked.
- News: add `{ date: 'Dec 2026', html: '...' }` at the top of `news`. Link a paper with `<a href="#pub-<id>">`. The first `newsFirst` items show before "Show All News".
- Links: fill `links: { paper: '...', arxiv: '...', code: '...', project: '...', video: '...', poster: '...' }`. Empty ones are hidden. `bib` fills the Copy BibTeX button.
- `*` after a name = equal contribution. Set `equal: true` on that paper to show the note.
- Any empty string or empty list hides that part of the page.

## Before you publish

- Only accepted, publicly visible work belongs here. Keep under-review submissions, reviewing duties and prize money off the page.
- If you add `email`, spam scrapers will find it. A KAIST address is normal for academic pages.

## Third-party

- Icons: [Academicons](https://jpswalsh.github.io/academicons/) (SIL OFL 1.1) and [Font Awesome Free 5.15.4](https://fontawesome.com/license/free) (CC BY 4.0). Paths are inlined in `app.js`.
