# Enayah website

Static, bilingual (English and Arabic) site for GitHub Pages. No server, framework or build step is needed to host it.

| Address | Page |
| --- | --- |
| `/` | English landing page |
| `/ar/` | Arabic landing page |
| `/catalogue/`, `/ar/catalogue/` | Product catalogue (124 products, 195 codes) |

Every page is an `index.html` inside a folder, so addresses never show `.html`. Old addresses such as `/SurgicalGowns.html` are forwarded to the matching new page by `404.html`.

## Publish

1. Put the contents of this folder in a GitHub repository (this folder is the repository root). It stays under GitHub's limit of 100 files per browser upload: open the repository, choose **Add file → Upload files** and drag everything in at once.
2. Repository **Settings → Pages → Deploy from a branch → main → / (root)**.
3. For the real domain, enter `www.enayah.com` under **Custom domain** and point its DNS `CNAME` record at `<account>.github.io`.

All links are relative, so it works at `<account>.github.io/<repo>/` and on a custom domain alike.

## Edit

Text, products and page structure live in `tools/`. Change them there, not in the generated HTML, then run:

    node tools/build.mjs

- `tools/build.mjs`: page text in both languages, side by side, and the `SITE` domain used for SEO tags
- `tools/catalogue.mjs`: product codes, names and sizes
- `tools/sheets.mjs`: rebuilds the catalogue drawings (`assets/img/sheet-*.webp`). Run it whenever products are added, removed or reordered, because drawings are matched by position
- `assets/css/site.css`, `assets/js/`: design and interactions

Preview locally with `python -m http.server 4173`, then open http://localhost:4173. Add `?still` to see the reduced-motion version.

## Credits

Fonts: Mona Sans, Alexandria, IBM Plex Sans Arabic (SIL Open Font License, self-hosted). Animation: GSAP 3.13. Photo credits are in the site footer; the CC BY and CC BY-SA photos must keep them.
