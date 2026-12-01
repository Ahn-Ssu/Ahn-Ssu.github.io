# Ahn-Ssu.github.io

Personal homepage. Plain HTML/CSS/JS, no build step. Content lives in `data.js`.

- Live: https://ahn-ssu.github.io/
- Edit `data.js` (bio, links, news, awards, papers). `index.html`, `style.css`, `app.js` only render it.
- New paper + project page: see `CLAUDE.md` and `tools/new_paper.py`.
- Preview locally: `python -m http.server 8000`, then open http://localhost:8000
- Images: put `assets/photo.jpg` and `assets/thumbs/*.png` here, then reference them in `data.js`.
- GitHub Pages: Settings → Pages → Deploy from a branch → `master` / root. `.nojekyll` keeps Jekyll off.
