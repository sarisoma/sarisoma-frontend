# sarisoma-frontend

Landing page for **Sarisoma d.o.o.** — [sarisoma.com](https://sarisoma.com).

A single full-height hero plus a "protocols we power" section, built as a lean
static site (Vite + TypeScript, no framework) and deployed to GitHub Pages.

## Develop

```sh
corepack enable          # once, to get the pinned pnpm
pnpm install
pnpm dev                 # http://localhost:5173
```

## Checks & build

```sh
pnpm lint                # Biome
pnpm typecheck           # tsc --noEmit
pnpm build               # -> dist/
pnpm preview             # serve the built dist/
```

## Deploy

Pushing to `main` triggers `.github/workflows/deploy-site.yml`, which lints,
typechecks, builds, and publishes `dist/` to GitHub Pages. The custom domain is
set by `public/CNAME` (`sarisoma.com`), which Vite copies into `dist/` on every
build.

## Layout

- `index.html` — the page. The brand cube is an inline `<symbol>` referenced via
  `<use>`; copy lives directly in the markup.
- `src/style.css` — all styling (dark, sharp-edged, Geist). Imported from
  `src/main.ts` so Vite hashes it and injects the `<link>` at build time.
- `public/` — favicons / app icons (the Sarisoma cube), `stakecore-mark.png`
  (the Stakecore glyph, used as a CSS mask in the protocols card), and `CNAME`.

## Notes

- **Fonts** are currently loaded from Google Fonts. For privacy and performance
  they should be self-hosted, the way `stakecore-frontend` does it
  (`public/fonts/` + a `fonts.css`). Geist, Geist Mono, and Major Mono Display
  (the last is Stakecore's wordmark face).
- The Stakecore mark is extracted from their 64px favicon. If it ever needs to
  render larger, replace `public/stakecore-mark.png` with a vector.
