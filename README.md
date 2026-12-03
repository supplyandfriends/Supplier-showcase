# Supplier Showcase — Istanbul Tekstil

A single-file supplier showcase app for Istanbul Tekstil on the cutandsold platform, built with the CUT&SOLD Design Primitives.

**Live:** https://supplyandfriends.github.io/supplier-showcase/ (GitHub Pages, served from `docs/` on `main`).

**Open it locally:** `docs/index.html`. It is one self-contained HTML file (about 13 MB, with every photo, film and product image embedded), so it works offline and can be shared as a single file.

## What's inside

- **Home**: seven layouts. Stream (the default), Bento, Story, Tabs, Keynote, Feed and Discover.
- **Production**: sampling, cutting, sewing, finishing and packing.
- **Office & pre-production**: office, showroom, materials, prints and trims.
  - Both sections have three layouts: Rooms, Library and Carousel.
  - Each place inside them can be shown as a grid, a film strip, a wall or full bleed.
- **People**: Mosaic and Faces layouts, a profile page for each person, and a team filter.
- **Product**: collection tiles, then product lists as Grid, Shelves, Atelier, Ring, Stage, Rail and Runway. Product pages and a Saved list.
- **Explore**: a full-screen grid of all photos and films that opens in its own tab.
  - Even or uneven layout.
  - 3–6 columns.
  - An adjustable gap between images.
- **Experiences**: Stream, Inset, Atelier, Gallery and App, each in a light and a dark theme (dark is the default).

## Build

```bash
python3 build.py
```

The build reads:

- `index.html`
- the CSS files
- `supplier.js` and `logo.js`
- `js/*.js`, joined in name order
- `stage/`: the photos, films, product images and product views

It writes `docs/index.html`, which GitHub Pages serves. Commit it after building. It uses only the Python standard library.

## Layout

| Path | What it is |
| --- | --- |
| `index.html` | App shell and icon sprite |
| `app.css`, `skins.css`, `home*.css`, `stream.css`, `polish.css`, `mix.css`, `explore.css` | Styles, inlined in this order |
| `js/01-core.js` | Data, layouts, state, navigation, media helpers |
| `js/02-sections.js` – `js/059-explore.js` | Sections, places, people, product, home layouts, Library, Carousel, Explore |
| `js/06-shell.js` | Routing, popovers, settings, lightbox, welcome screens |
| `supplier.js` | Supplier content (people, areas, facts), drawn from the supplied material |
| `stage/f` | Photos and films with their captions |
| `stage/c` | Product images and the product-list views |
