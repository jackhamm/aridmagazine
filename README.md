# Arid Magazine

A literary and visual magazine of the desert Southwest. Astro + GitHub Pages.

## Develop

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # → ./dist
npm run preview
```

## Deploy

Pushes to `main` deploy via `.github/workflows/deploy.yml`. The custom domain `aridmagazine.com` is wired through `public/CNAME`. In the GitHub repo, set Settings → Pages → Source = "GitHub Actions".

## Adding content

All content lives under `src/content/`:

- `issues/` — one Markdown file per issue. Frontmatter sets number, season, cover, tagline. Body is the editor's note.
- `poems/` — one file per poem. The Markdown **body is rendered with whitespace preserved exactly** (no Markdown processing). Indent and blank-line your poem the way you want it on the page.
- `prose/` — essays, fiction, dispatches, reviews. Body is rendered as Markdown.
- `photos/` — one Markdown file per photograph. The image itself goes in `public/photos/` and is referenced by `src:` in frontmatter.

## Logo

`src/assets/logo.svg` is the candidate wordmark. SVG is the most portable format: scales without loss, edits in any text editor, drops into print or web. Replace the file to swap the logo without touching code.

## Colors

Defined as CSS custom properties in `src/styles/global.css` under `:root`. Override there to adjust the palette site-wide. Dark-mode palette is set under `@media (prefers-color-scheme: dark)`.
