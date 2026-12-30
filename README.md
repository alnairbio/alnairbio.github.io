# alnairbio.com

Source for https://www.alnairbio.com.  Everything in this folder is published as it is.  There is no build step for content changes.

## Layout

| Path | What it is |
| --- | --- |
| `index.html` | Home page |
| `policy/index.html` | Terms of Use, Privacy Policy and Sponsored Research Policy, served at `/policy` |
| `404.html` | Page shown for addresses that do not exist |
| `assets/site.css` | Compiled stylesheet (fonts, page styles, Tailwind utilities) |
| `assets/theme.js` | Dark and light mode: dark by default, the visitor's choice is remembered in their browser |
| `assets/logos/` | Alnair wordmark and partner logos |
| `assets/fonts/`, `assets/vendor/` | Fonts and Three.js r128, served from this site |
| `assets/og-image.png`, `assets/favicon.svg` | Social preview image and browser icon |
| `src/site.input.css`, `tailwind.config.js`, `package.json` | Only needed to rebuild the stylesheet |
| `.nojekyll` | Tells GitHub Pages to publish files unchanged |

## Editing

- Text changes: edit the HTML file and commit.  The live site updates about a minute later.
- Policy changes: edit `policy/index.html` and update the "Last revised" line in the same commit.
- Images: replace the file in `assets/logos/` under the same name.
- Traction logos: each logo is one `<li class="logo-marquee-item">` in `index.html`.  Add, remove or reorder the items there.  The page copies the list once by itself so the strip loops without a seam.  The `--lw` and `--lh` values on each image set its size, chosen so every logo covers about the same area.
- Contact: the headline, the line under it and the "Get in touch" button are at the top of the `<footer>` in `index.html`.  The button writes to `ask@alnairbio.com`.
- Scroll pacing: each statement section carries a `data-story` value, the carrier state shown when that statement is centred on screen.  Section heights are the `min-h-[66vh]` classes.

## Partner logo file names

The home page expects these files in `assets/logos/`: `cri.png`, `polsky.png`, `uchicago.png`, `cell-press.png`, `uspto.webp`, `portal-innovations.webp`, `gaingels.png`, `il-dceo.png`, `nvc.png`.

## Rebuilding the stylesheet

Needed only when a new Tailwind class is added to a page or `src/site.input.css` changes.

```
npm install
npm run build:css
```

## Previewing on a computer

```
npm run preview
```

Then open http://localhost:8080.
