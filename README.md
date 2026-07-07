[README.md](https://github.com/user-attachments/files/29744662/README.md)
# Shari Mae Maravilla — Graphic Design Portfolio

An editorial, magazine-style portfolio site. Plain HTML/CSS/JS — no build
step, so it works as-is on GitHub Pages.

## File structure
```
portfolio/
├── index.html      → all content lives here
├── styles.css       → colors, type, layout (see :root tokens at the top)
├── script.js        → scroll progress bar + reveal animation
└── assets/          → put your project images here
```

## 1. Swap in your own content
Open `index.html` and search for the comments marked `<!-- REPLACE:` — these
mark every spot to edit:

- **Nameplate & title** — top of `<head>` and `.nameplate` in the masthead
- **Hero headline / dek** — your name, one-line positioning statement
- **About** — bio paragraph and the fact list (location, focus, tools, status)
- **Selected Work** — each project is one `<article class="spread">` block.
  Duplicate a block to add more projects. For each one, update:
  - `src="assets/project-01.jpg"` → your image file
  - the title, tags, and description text
  - Until you add a real image, that slot shows a "ADD IMAGE" placeholder
    automatically — nothing breaks if a file is missing.
- **Index** — your services/specialties list
- **Colophon (footer)** — email address and social links

## 2. Add your images
Drop project images into `assets/` and reference them like
`assets/project-01.jpg` in the `<img src="...">` tags. For an editorial
feel, images close to a 4:3 ratio work best (the layout crops to fit).
Keep files under ~500KB each (compress at tinypng.com) so the site loads fast.

## 3. Preview locally
Just open `index.html` in a browser — no server or build tools needed.

## 4. Publish on GitHub Pages
1. Create a new repository on GitHub (e.g. `portfolio`).
2. Push these files to the repository root:
   ```bash
   git init
   git add .
   git commit -m "Portfolio site"
   git branch -M main
   git remote add origin https://github.com/YOUR-USERNAME/portfolio.git
   git push -u origin main
   ```
3. On GitHub: go to **Settings → Pages**.
4. Under "Build and deployment", set **Source** to `Deploy from a branch`,
   branch `main`, folder `/ (root)`. Save.
5. Your site will be live at `https://YOUR-USERNAME.github.io/portfolio/`
   within a minute or two.

If you'd rather the site live at `https://YOUR-USERNAME.github.io`
directly (no `/portfolio/` path), name the repository
`YOUR-USERNAME.github.io` instead.

## Notes
- Fonts (Fraunces, Archivo, Space Mono) load from Google Fonts via the
  `<link>` tags in `index.html` — no local font files needed.
- The accent color (crimson) and all other colors are defined as CSS
  variables at the top of `styles.css` under `:root` — change them there
  to retheme the whole site at once.
