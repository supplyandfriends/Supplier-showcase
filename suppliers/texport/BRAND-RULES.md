# Texport — what we keep, what we change

Redesign test for Texport Industries (texport.com), first supplier for the supplier-website offer.
Page: `suppliers/texport/index.html` (open it locally; every section has a variant switch).
All photos, text and numbers come from texport.com, downloaded 17 Dec 2026, in `media/`.

## Keep, no changes

- **Logo.** The lowercase "texport" wordmark with the lime dot as the full stop. Navy letters, lime dot.
  Use the files as they are: horizontal, vertical, and the "t." mark. Don't redraw, recolour, stretch or put it on a photo.
  On a dark or photo ground, put it on a white chip.
- **Colours.** Navy `#244288` (the letters) and lime `#96C940` (the dot). Sampled from the logo files.
  Everything else is neutral (white, greys, near-black) from the Showcase primitives.
- **Their words.** "Apparel Unparallel", "1978 se", "GROW – Love, Peace & Earth", the customer quote on the home page,
  "We are a people-first company", department lines, facility facts, lab tests, addresses. Light trims only, never new claims.
- **The GROW mark.** Used as supplied, small, only in the Humane / CSR section.

## Brand shapes we build from the logo

1. **The dot.** The lime circle is the main brand device. It ends every big headline, marks the active item,
   is the cursor, the bullet, the menu button and the frame for round pictures.
2. **Lowercase.** The wordmark is lowercase, so big headlines are lowercase too. Body text stays in normal case.
3. **The vertical wordmark.** Their old site had it on a left rail. We kept that as the default navigation.
4. **"1978 se".** Heritage stamp, always with a small lime dot before it.
5. **Round product pictures.** Their old home page showed products in circles. We kept circles for product thumbs and fabric swatches.

## Colour rules

- Page is white. Garments and photos bring the colour.
- Navy is for one big moment per page at most two: a hero panel, a quote band, the contact block, a number tile.
- Lime is only ever the dot, a small marker or a button circle. Never body text, never a big background except one small tile.
- No other colours. No gradients except a soft dark fade under text on photos.

## Taken from Showcase primitives (unchanged)

Helvetica Neue, weights 300/400/500 · square corners on pictures and cards · no borders (one hairline in lists) ·
space scale 4/8/12/16/24/32/48/80 · one easing · shadows only on floating things · pills for buttons.

**Where Texport overrides the primitives:** circles are allowed for the dot and round product/fabric frames (not just faces);
navy grounds are allowed for brand moments (Showcase uses black only behind films).

## Dropped from the old site

Nunito font, the brown text colour `#483936`, the pale blue `#6882a7` / `#dde9ea` UI colours, Bootstrap buttons,
the page loader, "shine" hover effect. These were template choices, not brand.

## Sections and variants in the page

| Section | Variants (first is default) |
|---|---|
| Navigation | Vertical rail · Top bar · Floating dot |
| Opening | The dot · Film · Cover · Navy split |
| Who we are | Statement · Numbers · Places |
| Products | Four doors · Spreads · Index · Dots |
| The work (lookbook) | Grid · Shelf · Magazine |
| Knitted fabric | Swatches · Rings |
| Facilities | Bento · Numbers (sticky) · Strip + films |
| Lab | Index · Certificates |
| People | 10000+ · People first |
| Humane (CSR) | Mosaic · Focus areas |
| Customer creed | Reveal · Ticker |
| Contact | Offices · Navy |

Chips on each section switch it. "Variants" opens all of them; "Hide" (or the H key) hides the controls for presenting.
The choice is saved in the link, so a picked combination can be shared.

## Open questions for Texport

- We need the logo as a vector (SVG/AI). Current PNGs are 200px wide and look soft on big screens.
- Photos are small (most 500–800px) and the home film is 800×450. A new shoot or the originals would lift the site a lot.
- Several product photos show customer brands (Nautica, Tommy Hilfiger, Vans). Check they are fine to show.
- The customer quote is widely credited to Gandhi. Ask if they want it credited.
- Robert Graham and art & eden: OK to name them on the site?

## Checklist for the next supplier

1. Pull the logo files and sample the exact colours from them, not from the CSS.
2. Find the one shape in the logo that can carry the brand (here, the dot).
3. List their own phrases and numbers. Use only those.
4. Separate brand from template: fonts and UI colours from a theme are not brand.
5. Build on Showcase primitives, write down every override.
