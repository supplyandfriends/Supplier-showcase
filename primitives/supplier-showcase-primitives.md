# Supplier Showcase — Design primitives (first draft)

Taken from the Istanbul Tekstil prototype as it stands (supplier-showcase.vercel.app), in the
same shape as the CUT&SOLD Brand Intelligence spec. Each primitive below is something the
prototype already does. The visual version, with every variant screenshotted, is
`docs/primitives.html`.

**Rule of use: build a supplier page only from what is in this file. If something is needed
that is not here, ask. Do not invent it.**

> v0.1 · first draft · 11 Dec 2026. Lists only the variants kept after the reviews so far
> (main home 4, product home 22, hubs 13, listing 5, product detail 2, production & office 34,
> people 6, explore 5).

---

## 0. Non-negotiables

| | |
|---|---|
| Content | **Only the supplier's own notes, photos, films and data.** Never invent a fact, a number, a name or a claim. If a style has no recorded close-ups, show crops of its catalogue photo and label them as crops. |
| Theme | **Light.** White page. Black grounds only behind films (Explore, Mosaic centre, full-screen film). |
| Family | **Helvetica Neue** only: `"Helvetica Neue",Helvetica,Arial,sans-serif`. Weights 300 · 400 · 500. |
| Corners | **Square.** Pictures, cards, tiles, sheets and frames have no radius. Only **buttons (pill), round icon buttons and faces (circle)** are rounded. |
| Lines | **No borders.** Separate with a shade step (`--sh1`, `--sh2`) or with space. A hairline gap between pictures is allowed. |
| Shadow | **Flat by default.** A shadow only says "this floats": the floating filter tab, the layout sheet, the detail window, the owner chip over a picture. |
| Space | Eight numbers: **4 · 8 · 12 · 16 · 24 · 32 · 48 · 80** (`--s1` … `--s8`). |
| Motion | Subtle. One easing, `--ease: cubic-bezier(.22,.8,.24,1)`. Reveal on scroll, slow crossfades, hover zoom no more than 1.05. Films play only while in view, muted. |
| Viewport | Desktop first (1440 × 900 is the reference screen). |

---

## 1. Colour

### Palette — the showcase is neutral. The garments and the films carry the colour.

| Token | Hex | Use |
|---|---|---|
| `--ink` | `#111111` | Titles, names, primary text, the black of film grounds |
| `--body` | `#3d3d3d` | Running text, notes |
| `--label` | `#6e6e6e` | Meta: counts, places, dates, captions |
| `--deco` | `#9a9a9a` | Numbers in a sequence (01 / 05), quiet marks |
| `--page` | `#ffffff` | Page |
| `--sh1` | `#f7f7f7` | First shade: behind a garment cutout, behind a card |
| `--sh2` | `#f2f2f2` | Second shade: hover, pressed, a tile inside a shaded block |
| `--wash` | `#ffe8d7` | Quiet highlight. Never text |
| `--rust` | `#99483f` | Down / negative status only, with a word |
| `--hair` | `#ececec` | The one allowed hairline: between rows in an index |
| `--glass` | `rgba(255,255,255,.72)` + `--blur` | Floating controls over pictures |

### Colour is allowed in exactly three cases

| Showing… | Then |
|---|---|
| A garment | Its own photo. A tile behind a garment may be **tinted with the garment's colour at 14–26 %** (Tinted categories, Three on a tint) |
| A film or a place | The film or photo, edge to edge, on black or white |
| A status | `--rust` with a word |
| **Anything else** | **Neutral** |

### Rules
1. Text on a picture is white with a soft text shadow, never on a coloured band.
2. One ground per section: white, `--sh1` or black. Don't stack two shades in one block.
3. Dark grounds are for films. Pages of garments stay light.

---

## 2. Typography

### Ramp (as used)

| Role | Size | Weight | Where |
|---|---|---|---|
| Display | `clamp(56px, 7vw, 124px)` | 300 | Full-screen openings: main home Film, Scenes, Landing |
| Section title | `clamp(40px, 4.4vw, 72px)` / `clamp(36px, 4vw, 64px)` | 300–400 | A section's opening line, Index names |
| Page title | 32–40px | 400 | Hub and listing headers, people page |
| Card title | 15–18px | 500 | Category, collection, person, film title |
| Body | 14–16px | 400 | Notes, the owner's words, descriptions |
| Meta | 11–13px | 400–500 | Counts ("24 styles"), place, role, caption |
| Eyebrow | 10–11px, `.12–.2em`, UPPERCASE | 500 | Above a title: section name, "01 / 05" |

### Rules
1. One display line per screen.
2. Numbers in a sequence are `--deco`, never bold.
3. A count sits under its name in meta, not in brackets after it.
4. Uppercase only for eyebrows.
5. Long text from the supplier is set as body at `--body`, no more than about 60 characters a line.

---

## 3. Shapes & ratios

| Subject | Ratio | Notes |
|---|---|---|
| Film (vertical, as recorded) | **9 : 16** | Explore, Feed, Film strip, Reels |
| Person, portrait | **4 : 5** | Faces, Wall, Teams |
| Garment card / product tile | **3 : 4** or **4 : 5** | Cutout on `--sh1` |
| Category / collection tile | **4 : 5**, or 1 : 1 in grids | |
| Place, room, office | **4 : 3** or 16 : 10 | Landscape pictures stay landscape |
| Close-up / swatch | **1 : 1** | |
| Face (avatar) | circle | 32 / 42 / 64px |
| Owner chip | circle face 42px with a white ring and shadow | |

### Rules
1. Never crop a film to a landscape box. Never crop a garment's sides.
2. Square corners on every picture.
3. Circles are for people only. Pills are for actions only.
4. In a mixed wall, keep each item's own ratio; fill with columns, not with crops.

---

## 4. Layout & spacing

- Scale: `4 · 8 · 12 · 16 · 24 · 32 · 48 · 80`.
- Side rail `--side` 72px (248 when open). Header `--hd` 76px. Page padding `--pad` 24px.
- The page is the scroll container. Full-screen sections are `100svh` and can snap (`scroll-snap-type: y mandatory`, Scenes).
- Grids: edge to edge with a 4px gap (default listing spacing), or framed with 32px margins. Spacing options in the layout sheet: Original / Edge / 4 / 8 / 16 / 24 / 32.

### Rules
1. One screen, one job: an opening, a set to browse, or one thing in detail.
2. Edge-to-edge pictures or an even margin all round. Never a margin on one side only.
3. Header over pictures is inverted (white on the picture); over white it is solid.
4. Columns are counted to the screen: 5 at ≥1500px, 4 at ≥1100, 3 at ≥700.

---

## 5. Depth & motion

| Thing | Treatment |
|---|---|
| Everything on the page | Flat |
| Floating filter tab, layout sheet, detail window | `--float` shadow + `--glass` |
| Garment cutout | `--gsh`, a soft drop shadow under the garment only |
| Owner chip on a picture | face shadow + white ring, white text with text shadow |

Motion: reveal on scroll (`.mh-rv`, rise 16–24px + fade), crossfade between full-screen layers,
hover zoom 1.04–1.05, sideways shelves that can be dragged, films that play while in view.
Respect `prefers-reduced-motion`.

---

## 6. Units

| Unit | Carries | Shape |
|---|---|---|
| **Garment tile** | Cutout on `--sh1`, name, category · weight on hover | 3 : 4 / 4 : 5 |
| **Category card** | Picture of 1–3 garments, name, "N styles" | 4 : 5 |
| **Collection card** | Close-up or bento of pictures, name, note | bento / 4 : 5 |
| **Film tile** | Poster → plays in view, title, part (Production, Office, Product) | 9 : 16 |
| **Topic / place tile** | Photo, topic name, count | 4 : 3 or bento |
| **Person** | Portrait, name, role, team | 4 : 5 or circle |
| **Owner chip** | Face, name, role, opens the person | circle + text |
| **Entry card** | Picture, part name, one line, arrow | 4 : 5 |
| **Fact tile** | One recorded number with its label (`FACTS`) | text on `--sh1` |

### Rules
1. Every unit opens something: a list, a person, a film, a product.
2. A unit shows at most three things in text: name, one meta line, one action.
3. Same unit, same look, on every page.

---

## 7. Controls & navigation

| Control | Look | Where |
|---|---|---|
| Primary CTA | Black pill, white text, arrow in a circle | End of a section, entry cards |
| Ghost pill | Glass pill | Over pictures ("Watch larger") |
| Round icon button | 40px circle on glass | Back, layout (`#hset`), filter, menu |
| Floating filter tab | Glass pill bar, bottom centre; hides on scroll, fixed on Theatre | Explore, listing |
| Side text nav | Plain words, active in `--ink`, others `--label` | Feed, Scenes dots, Office/Production |
| Dots | 6px circles, active longer | Scenes, slides |
| Grid / Reels toggle | Two-word pill | Production & Office topic pages |
| Layout sheet | Right side sheet, grouped option lists with small drawings | Every page's corner button |

### Rules
1. Back is always top left; the layout button is always top right.
2. Nav never covers a face or a garment.
3. Filters show only options that have content (no empty "Showroom").

---

## 8. Expansion & detail

| Opens as | Use for |
|---|---|
| **Centre takeover** (default product detail) | A product: close-ups left, garment centre, facts right, on one screen |
| **Full takeover** | A product when the pictures need a row |
| **Side sheet** | Layout options, filters, a person |
| **Full-screen film** | Any film tile (`vwOpen`) |

Esc closes, the page underneath keeps its scroll.

---

## 9. Where to use what — variants by page type

Only kept variants are listed. **Default** is the one a visit opens with.

### Main home (4)
| Variant | Use when | Don't |
|---|---|---|
| **Film** (default) | The supplier has one strong opening film | When films are weak or dark |
| **Scenes** | You want to walk a buyer through Production → Office → People → Product → Explore | With fewer than 4 parts |
| **Mosaic** | Many good pictures, no single hero; black centre holds the name | With fewer than 7 pictures |
| **Landing** | A browsing page: full-screen opening, bento, film wall, process, owner, product | As a first visit for a supplier with little material |

### Product home (sections; one variant per section)
| Section | Variants | Guidance |
|---|---|---|
| Opening | Film split · Centred · Four doors · Cover · Close-up · Quiet | Film split when there's a product film; Quiet when the photos are plain |
| Menswear & Womenswear | Pinned, side by side · Line-up | Pinned for two equal departments; Line-up when one is much bigger |
| Categories | Grid · Tinted · Fan · Close-up · Turn · Index · Columns · Shelf | Grid for ≤ 8; Index or Shelf for more; Tinted when garments are colourful |
| Collections | Sideways · Bento · Mosaic · Moving rows · Strip · Moodboard | Bento for 3–6 collections with close-ups; Sideways for many |

### Hubs (Menswear, Womenswear, Categories, Collections)
| Page | Variants |
|---|---|
| Menswear / Womenswear / Categories | Grid, full screen (default) · Plates · Shelves · Index |
| Collections | Bento, full screen (default) · Bento, framed · Index · Mosaic · Sample cards |

### Product listing (5)
Framed grid (default, 3 columns max, 4px) · Mosaic · Atelier · Stage · Runway.
Framed grid for browsing and comparing; Mosaic to show close-ups; Atelier, Stage and Runway for a
short, chosen set only.

### Product detail (2)
Centre takeover (default) · Full takeover.

### Production & Office
| Page | Variants |
|---|---|
| Home — Opening | Film, split · Film, split, peeks |
| Home — Topics | Bento · Index |
| Home — Films | Wall · Feature |
| Explore all | Grid · Squares · Full bleed · Uneven with margins · Even with margins · Uneven edge to edge |
| By topic | Tilting cards · Rooms · Carousel · Morph |
| One topic | Grid · Reels · Full bleed · Uneven with margins · Even with margins · Uneven edge to edge |

### People (6)
Faces (default) · Mosaic · Mosaic centred · Wall · Teams · Contact sheet.
Needs good portraits for Mosaic and Wall; Faces and Contact sheet work with any photos.
Casting, Editorial and the maps are out of v1.

### Explore (5)
Film strip (default) · Wall (3 × 2) · Gliding columns · Feed · Theatre.

---

## 10. Checklist

- [ ] Every word, number and name comes from the supplier's material.
- [ ] No border, no radius on pictures or cards.
- [ ] Only the eight spacing numbers.
- [ ] One display line per screen.
- [ ] Films 9 : 16, portraits 4 : 5, places landscape.
- [ ] Shadow only on things that float.
- [ ] The variant is in §9's kept list.
- [ ] Product grids: 3 columns max (2 or 3).
