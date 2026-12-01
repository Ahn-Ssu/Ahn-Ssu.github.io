# Personal homepage (GitHub Pages)

Plain HTML/CSS/JS. No build step. All content lives in `data.js`.

## Files

| File | Role |
|---|---|
| `data.js` | Everything you edit: bio, links, news, awards, papers |
| `index.html`, `style.css`, `app.js` | Layout and rendering. Rarely touched |
| `assets/` | Put `photo.jpg` and paper thumbnails here (create the folder) |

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

- New paper: copy one block in `pubs`, put it at the top (newest first).
- Thumbnail: save the teaser figure as `assets/thumbs/<name>.png` (about 300x200) and set `img: 'assets/thumbs/<name>.png'`. Without `img`, a venue tile is shown.
- Link row: fill `links: { arxiv: '...', code: '...', project: '...' }`. Empty ones are hidden.
- `*` after a name = equal contribution. Set `equal: true` on that paper to show the note.
- Any empty string or empty list hides that part of the page.

## Before you publish

- Only accepted, publicly visible work belongs here. Keep under-review submissions, reviewing duties and prize money off the page.
- If you add `email`, spam scrapers will find it. A KAIST address is normal for academic pages.

## Third-party

- Icons: [Academicons](https://jpswalsh.github.io/academicons/) (SIL OFL 1.1) and [Font Awesome Free 5.15.4](https://fontawesome.com/license/free) (CC BY 4.0). Paths are inlined in `app.js`.
