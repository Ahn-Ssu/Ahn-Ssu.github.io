#!/usr/bin/env python3
"""Create a project-page repo for one paper from templates/project-page.

Example:
  python tools/new_paper.py --slug vcm \
    --title "Volumetric Conditioning Module ..." \
    --authors "Suhyun Ahn,Wonjung Park,Jihoon Cho,Jinah Park" \
    --venue "WACV 2025" --arxiv https://arxiv.org/abs/2410.21826 \
    --abstract @abstract.txt

Needs git and an authenticated GitHub CLI (`gh auth login`) unless --dry-run.
Afterwards set  slug: '<slug>'  on the paper in data.js and push the homepage repo.
"""
import argparse, html, re, shutil, subprocess, sys, datetime
from pathlib import Path

ME = 'Suhyun Ahn'
ROOT = Path(__file__).resolve().parent.parent
TEMPLATE = ROOT / 'templates' / 'project-page'


def text_arg(v):
    if v and v.startswith('@'):
        return Path(v[1:]).read_text(encoding='utf-8').strip()
    return (v or '').strip()


def run(cmd, cwd=None):
    print('$', ' '.join(cmd))
    subprocess.run(cmd, cwd=cwd, check=True)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--slug', required=True, help='repo / URL name, e.g. vcm')
    ap.add_argument('--title', required=True)
    ap.add_argument('--authors', required=True, help='comma separated; trailing * = equal contribution')
    ap.add_argument('--venue', required=True)
    ap.add_argument('--abstract', default='', help='text or @file')
    ap.add_argument('--bibtex', default='', help='text or @file (default: a stub built from the fields above)')
    ap.add_argument('--affil', default='KAIST School of Computing')
    ap.add_argument('--arxiv', default='')
    ap.add_argument('--paper', default='')
    ap.add_argument('--code', default='')
    ap.add_argument('--video', default='')
    ap.add_argument('--owner', default='Ahn-Ssu')
    ap.add_argument('--out-dir', default=str(ROOT.parent), help='where the new repo folder is created')
    ap.add_argument('--dry-run', action='store_true', help='build the folder only; no git, no GitHub')
    a = ap.parse_args()

    if not re.fullmatch(r'[a-z0-9][a-z0-9-]*', a.slug):
        sys.exit('slug: lowercase letters, digits and "-" only')
    dest = Path(a.out_dir) / a.slug
    if dest.exists():
        sys.exit(f'{dest} already exists')

    authors = [x.strip() for x in a.authors.split(',') if x.strip()]
    plain = [x.rstrip('*') for x in authors]
    esc = html.escape
    author_html = ', '.join(
        f'<span class="me">{esc(x)}</span>' if x.rstrip('*') == ME else esc(x) for x in authors)
    if any(x.endswith('*') for x in authors):
        author_html += '<br><small>* equal contribution</small>'

    btn = [(a.paper, 'Paper'), (a.arxiv, 'arXiv'), (a.code, 'Code'), (a.video, 'Video')]
    links = ' '.join(f'<a href="{esc(u)}" target="_blank" rel="noopener">{n}</a>' for u, n in btn if u)

    year = (re.search(r'(20\d\d)', a.venue) or [None, str(datetime.date.today().year)])[1]
    bib = text_arg(a.bibtex) or (
        f"@inproceedings{{{plain[0].split()[-1].lower()}{year}{a.slug.replace('-', '')},\n"
        f"  title     = {{{a.title}}},\n"
        f"  author    = {{{' and '.join(plain)}}},\n"
        f"  booktitle = {{{a.venue}}},\n"
        f"  year      = {{{year}}}\n}}")

    shutil.copytree(TEMPLATE, dest)
    idx = dest / 'index.html'
    s = idx.read_text(encoding='utf-8')
    for k, v in {
        'TITLE_TEXT': esc(a.title), 'VENUE_TEXT': esc(a.venue), 'TITLE': esc(a.title),
        'AUTHORS': author_html, 'AFFIL': esc(a.affil), 'VENUE': esc(a.venue), 'LINKS': links,
        'ABSTRACT': esc(text_arg(a.abstract)) or '(abstract to be added)', 'BIBTEX': esc(bib),
        'HOME': f'https://{a.owner.lower()}.github.io/', 'YEAR': str(datetime.date.today().year),
    }.items():
        s = s.replace('{{' + k + '}}', v)
    idx.write_text(s, encoding='utf-8')
    (dest / 'assets').mkdir(exist_ok=True)
    (dest / 'assets' / '.gitkeep').write_text('')
    print(f'created {dest}  (put the teaser figure at assets/teaser.png)')

    if a.dry_run:
        return
    repo = f'{a.owner}/{a.slug}'
    run(['git', 'init', '-b', 'main'], cwd=dest)
    run(['git', 'add', '.'], cwd=dest)
    run(['git', 'commit', '-m', f'Add project page for {a.title}'], cwd=dest)
    run(['gh', 'repo', 'create', repo, '--public', '--source', '.', '--push',
         '--description', f'Project page: {a.title}'], cwd=dest)
    run(['gh', 'api', '-X', 'POST', f'repos/{repo}/pages',
         '-f', 'source[branch]=main', '-f', 'source[path]=/'])
    print(f'\nLive in about a minute: https://{a.owner.lower()}.github.io/{a.slug}/')
    print(f"Next: add  slug: '{a.slug}'  to this paper in data.js, then commit and push the homepage repo.")


if __name__ == '__main__':
    main()
