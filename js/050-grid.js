  /* =================== Product: home, listings, layouts and filters in side sheets =================== */
  /* One catalogue, many ways to look at it. Every layout reads the same filtered list and opens the same
     product page. The category, the filters and the display options survive a change of layout. */
  const orig = (p) => p.rep || p.id;
  const TONES = [["dark", "Dark"], ["mid", "Mid"], ["light", "Light"]];
  const toneOf = (p) => { const h = (p.color || "#888").replace("#", ""), [r, g, b] = [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16) / 255), L = .2126 * r + .7152 * g + .0722 * b; return L < .28 ? "dark" : L > .62 ? "light" : "mid"; };
  const LOOKS = EDITS.map((e) => [e.id, e.label, new Set(e.ids)]);
  const CROPL = { neck: "Neckline", sleeve: "Shoulder & sleeve", fabric: "Fabric & print", hem: "Hem" };
  /* close-ups: recorded ones first, otherwise crops of the catalogue photo */
  const closeUps = (p) => p.shots ? p.shots.filter((d) => d.type !== "video").map((d) => ({ src: d.src, label: d.label })) : p.spec ? p.spec.shots.map((d) => ({ src: d.src, label: d.label })) : Object.entries(p.crops || {}).map(([k, src]) => ({ src, label: CROPL[k] || k, crop: true }));


  LAYOUTS.prodList = [
    ["ucap", "Uniform grid", "Every garment the same size, with its name and category"],
    ["mas", "Masonry grid", "Garments of different heights, packed into columns"],
    ["funi", "Framed grid", "Each garment on a frame tinted from its photo, all one size"],
    ["uni", "Non-framed grid", "Garments straight on the page: no frames, no text"],
    ["mosaic", "Mosaic", "One column: each garment large, three close-ups beside it"],
    ["c/v04", "Rail", "Big images, two to a screen, scroll sideways"],
    ["c/v10", "Atelier", "One per screen on grey, with a fabric magnifier"],
    ["c/v01", "Stage", "A lit stage that slides sideways as you scroll"],
    ["c/a1", "Runway", "Walks past by itself; scroll to move along"],
    ["fmas", "Masonry framed", "Frames of different heights; tops in one line, columns end unevenly"],
    ["shelves", "Shelves", "A shelf for each category, scroll sideways"]];
  /* layouts that take a column count (2–8, set from the header) */
  const COLV = ["ucap", "uni", "mas", "funi", "fmas"];
  const GC = () => Math.min(8, Math.max(2, +S.L.gcols || 5));
  const mzN = (n) => Math.max(1, Math.round(n / 2));
  const gcVars = (n, m = 4, k = 2) => `--gc:${n};--gcm:${Math.min(n, m)};--gcs:${Math.min(n, k)}`;
  /* earlier choices carry over: the old fixed-count layouts become a layout plus a column count */
  { const OLDL = { u4: ["uni", 4], u3: ["uni", 3], n4: ["mas", 4], n3: ["mas", 3], fpin: ["fmas", 4], feven: ["funi", 4], f3: ["funi", 3], f5: ["funi", 5], f2: ["funi", 2], mz2: ["mosaic", 4], mz1: ["mosaic", 2] }, m = OLDL[S.L.prodList];
    if (m) { S.L.prodList = m[0]; S.L.gcols = String(m[1]); save(); } }
  /* small drawings of each layout for the sheet */
  const rc = (x, y, w, h, o = 1) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="1.6" opacity="${o}"/>`;
  const tee = (x, y, s = 1, o = .9) => `<path transform="translate(${x} ${y}) scale(${s})" d="M3 0h6l3 3-2 2v9H2V5L0 3z" opacity="${o}"/>`;
  const SCH = {
    u4: [0, 1, 2, 3].flatMap((c) => [0, 1].map((rw) => tee(6 + c * 14.5, 6 + rw * 18))).join(""),
    u3: [0, 1, 2].flatMap((c) => [0, 1].map((rw) => tee(8 + c * 18.5, 4 + rw * 20, 1.25))).join(""),
    n4: tee(5, 4, 2.2) + tee(36, 4, .9) + tee(50, 4, .9) + tee(36, 20, .9) + tee(50, 20, .9) + [0, 1, 2, 3].map((c) => tee(6 + c * 14.5, 36, .5, .5)).join(""),
    n3: tee(6, 4, 2.6) + tee(46, 4, 1.05) + tee(46, 22, 1.05),
    fpin: [[4, 6, 18], [4, 26, 12], [22, 6, 11], [22, 19, 19], [40, 6, 21], [40, 29, 9]].map(([x, y, h]) => rc(x, y, 16, h, .45) + tee(x + 2.5, y + h / 2 - 7, .92)).join(""),
    feven: [0, 1, 2, 3].flatMap((c) => [0, 1].map((rw) => rc(4 + c * 14.5, 5 + rw * 18, 12.5, 16, .45) + tee(5.2 + c * 14.5, 6 + rw * 18, .85))).join(""),
    f3: [0, 1, 2].flatMap((c) => [0, 1].map((rw) => rc(4 + c * 19, 3 + rw * 20, 17, 18.5, .45) + tee(6.5 + c * 19, 4.5 + rw * 20, 1))).join(""),
    f5: [0, 1, 2, 3, 4].flatMap((c) => [0, 1, 2].map((rw) => rc(4 + c * 11.5, 4 + rw * 12.5, 10, 11.5, .45) + tee(5.3 + c * 11.5, 4.8 + rw * 12.5, .62))).join(""),
    f2: [0, 1].flatMap((c) => [0, 1].map((rw) => rc(c * 32.25, rw * 22.25, 31.75, 21.75, .45) + tee(10 + c * 32.25, 3 + rw * 22.25, 1.1))).join(""),
    mz2: [0, 1].map((c) => rc(3 + c * 31, 6, 20, 30) + rc(24.5 + c * 31, 6, 7, 9.3, .55) + rc(24.5 + c * 31, 16.4, 7, 9.3, .55) + rc(24.5 + c * 31, 26.7, 7, 9.3, .55)).join(""),
    mz1: rc(4, 4, 44, 36) + rc(50, 4, 10, 11.3, .55) + rc(50, 16.4, 10, 11.3, .55) + rc(50, 28.7, 10, 11.3, .55),
    shelves: [0, 1].map((rw) => [0, 1, 2, 3, 4].map((c) => rc(4 + c * 12.5, 6 + rw * 18, 10, 13, c > 3 ? .4 : .9)).join("")).join(""),
    "c/v10": rc(4, 5, 30, 34) + rc(38, 10, 20, 3, .7) + rc(38, 16, 14, 2, .5) + rc(38, 27, 6, 6, .6) + rc(46, 27, 6, 6, .6) + rc(54, 27, 6, 6, .6),
    "c/v01": [0, 1, 2, 3, 4].map((c) => rc(4 + c * 12, 6 + (c === 4 ? 3 : 0), 10, 14, c === 4 ? .35 : .9) + rc(4 + c * 12, 24 + (c === 4 ? 3 : 0), 10, 14, c === 4 ? .35 : .6)).join(""),
    "c/v04": rc(3, 6, 27, 32) + rc(33, 6, 27, 32) + rc(61, 6, 3, 32, .4),
    "c/a1": rc(2, 12, 14, 19, .4) + rc(22, 8, 20, 27) + rc(48, 12, 14, 19, .4) };
  SCH.uni = SCH.u4; SCH.ucap = [0, 1, 2, 3].flatMap((c) => [0, 1].map((rw) => tee(6 + c * 14.5, 4 + rw * 20, .85) + rc(5 + c * 14.5, 16 + rw * 20, 11, 1.6, .5))).join(""); SCH.funi = SCH.feven; SCH.fmas = [[4, 4, 18], [4, 24, 16], [22, 4, 13], [22, 19, 21], [40, 4, 21], [40, 27, 13]].map(([x, y, h]) => rc(x, y, 16, h, .45) + tee(x + 2.5, y + h / 2 - 7, .92)).join(""); SCH.mosaic = SCH.mz2;
  SCH.mas = [[6, 3, 1.25], [6, 25, .95], [22, 3, .8], [22, 17, 1.35], [38, 3, 1.4], [38, 27, .8], [54, 3, .7], [54, 15, 1.1]].map(([x, y, k]) => tee(x, y, k * .78)).join("");
  const sch = (k) => `<svg viewBox="0 0 64 44" aria-hidden="true"><g fill="currentColor">${SCH[k] || ""}</g></svg>`;

  /* filters live per list, for this visit. Colour and pattern come from the words in each style's name
     (navy, ecru, stripe, floral...); a style whose name names no colour takes the nearest one from its photo. */
  const CLR = [["black", "Black", "#161616", ["black", "charcoal", "monochrome"]], ["grey", "Grey", "#8d8d8d", ["grey", "gray", "marl", "stone", "silver"]], ["white", "White & ecru", "#efebe2", ["white", "ecru", "cream", "off-white", "beige"]],
    ["navy", "Navy & blue", "#2c3d64", ["navy", "blue", "sky", "teal", "denim", "indigo"]], ["green", "Green", "#5f7d4a", ["green", "olive", "khaki", "mint", "sage"]], ["red", "Red & pink", "#b8363a", ["red", "pink", "rose", "burgundy", "rust", "coral"]],
    ["yellow", "Yellow & orange", "#e0a33a", ["yellow", "orange", "mustard", "neon"]], ["brown", "Brown", "#7a5539", ["brown", "tan", "camel", "chocolate"]], ["purple", "Purple", "#6b4f8a", ["purple", "lilac", "lavender"]]];
  const PAT = [["print", "Prints & graphics", ["print", "graphic", "logo", "photo", "number", "script", "badge", "slogan", "skull", "star"]], ["stripe", "Stripes", ["stripe", "striped", "stripes", "multi-stripe", "tipping", "tipped"]],
    ["floral", "Florals & leaves", ["floral", "rose", "leaf", "tropical", "flamingo", "flower"]], ["wash", "Tie-dye & wash", ["tie-dye", "acid-wash", "washed", "dip-dye"]], ["lace", "Lace, mesh & crochet", ["lace", "mesh", "sheer", "crochet", "pointelle"]],
    ["block", "Colour block & panels", ["block", "panel", "contrast", "colourblock", "colour-block"]], ["check", "Check, camo & animal", ["check", "camo", "leopard", "geometric", "zebra"]], ["texture", "Texture & knit", ["marl", "textured", "jacquard", "pique", "towelling", "ribbed", "knit"]],
    ["embel", "Sequins & studs", ["sequin", "stud", "embroidery", "applique", "appliqué", "beaded"]]];
  const words = (p) => p._w || (p._w = new Set(p.name.toLowerCase().split(/[^a-zé-]+/).flatMap((w) => [w, ...w.split("-")])));
  const hexClr = (p) => { const h = (p.color || "#888").replace("#", ""), [r, g, b] = [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16));
    let best = "grey", bd = 1e9; CLR.forEach(([k, , hx]) => { const q = hx.replace("#", ""), d = [0, 2, 4].reduce((a, i, j) => a + (parseInt(q.slice(i, i + 2), 16) - [r, g, b][j]) ** 2, 0); if (d < bd) { bd = d; best = k; } }); return best; };
  const clrOf = (p) => { if (p._c) return p._c; const w = words(p), hit = CLR.find(([, , , L]) => L.some((x) => w.has(x))); return (p._c = hit ? hit[0] : hexClr(p)); };
  const patOf = (p) => p._p || (p._p = PAT.filter(([, , L]) => L.some((x) => words(p).has(x))).map((x) => x[0]));
  const FL = {};
  const fOf = (id) => (FL[id] = FL[id] || { cat: null, col: null, pat: null, clr: null });
  const pass = (p, f) => (!f.cat || p.cat === f.cat) && (!f.col || LOOKS.find((l) => l[0] === f.col)[2].has(orig(p))) && (!f.pat || patOf(p).includes(f.pat)) && (!f.clr || clrOf(p) === f.clr);
  const applyF = (s) => { const f = fOf(s.id); return s.list.filter((p) => pass(p, f)); };
  const countF = (s, k, v) => { const f = { ...fOf(s.id), [k]: v }; return s.list.filter((p) => pass(p, f)).length; };
  const nActive = (f) => ["cat", "col", "pat", "clr"].filter((k) => f[k]).length;
  /* collection lists lead with collections; everything else with colour */
  const isColList = (s) => s.id === "all" || (s.id || "").startsWith("edit-");

  /* ---------- side sheet (primitives: min(440px, 94%), inset 8, radius 16; a bottom sheet on phones) ---------- */
  let SH = null;
  function sheet({ title, body, foot = "", onClick }) {
    closeSheet(true);
    const w = document.createElement("div"); w.className = "gsh-w";
    w.innerHTML = `<div class="gsh-veil" data-x></div><aside class="gsh" role="dialog" aria-modal="true" aria-label="${esc(title)}"><header><b>${esc(title)}</b><button class="ib" type="button" data-x aria-label="Close">${ico("x")}</button></header><div class="gsh-b">${body}</div>${foot ? `<footer>${foot}</footer>` : ""}</aside>`;
    document.body.append(w); requestAnimationFrame(() => w.classList.add("on"));
    w.addEventListener("click", (e) => { if (e.target.closest("[data-x]")) return closeSheet(); onClick && onClick(e, w); });
    const key = (e) => { if (e.key === "Escape") { e.stopImmediatePropagation(); closeSheet(); } };
    addEventListener("keydown", key, true);
    SH = { w, key }; setTimeout(() => $("button:not([data-x])", w)?.focus({ preventScroll: true }), 60);
    return w;
  }
  function closeSheet(now) { if (!SH) return; const { w, key } = SH; SH = null; removeEventListener("keydown", key, true);
    if (now) { w.parentNode && w.parentNode.removeChild(w); return; } w.classList.remove("on"); setTimeout(() => w.parentNode && w.parentNode.removeChild(w), 300); }
  addEventListener("hashchange", () => closeSheet(true));

  /* ---------- pieces ---------- */
  const who = (p) => `${gname(p)} · ${p.cat}`;
  const gcard = (p, sid, cls = "", big = false) => { const sv = S.saved.includes(p.id);
    return `<div class="gc ${cls}"><button class="gc-o" type="button" data-go="#/product/${p.id}/${sid}" aria-label="${esc(p.name)}"><span class="gc-p"><img src="${big ? p.src : p.thumb}" alt="" loading="lazy" decoding="async"></span><span class="gc-t"><b>${esc(p.name)}</b><small>${esc(who(p))}</small></span></button><button type="button" class="heart${sv ? " on" : ""}" data-save="${p.id}" aria-label="${sv ? "Remove from saved" : "Save"}">${ico("heart")}</button></div>`; };
  const PERSON = `<svg viewBox="0 0 24 24" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"><circle cx="12" cy="5.5" r="2.6"/><path d="M8 21v-6.5L6.5 10.8C6 9.4 7 8.6 8.6 8.6h6.8c1.6 0 2.6.8 2.1 2.2L16 14.5V21M10.5 21v-5M13.5 21v-5"/></g></svg>`;
  const modelSlot = (p, cls = "") => `<span class="mslot ${cls}" style="--c:${p.color}">${PERSON}<small>On model</small><em>Photo not supplied yet</em></span>`;
  /* ---------- the layouts: garments straight on the page, no pads, no text ---------- */
  const hrt = (p) => { const sv = S.saved.includes(p.id); return `<button type="button" class="heart${sv ? " on" : ""}" data-save="${p.id}" aria-label="${sv ? "Remove from saved" : "Save"}">${ico("heart")}</button>`; };
  const bcard = (p, sid, cls, d) => `<div class="gc gb rv ${cls}" style="--d:${d}"><button class="gc-o" type="button" data-go="#/product/${p.id}/${sid}" aria-label="${esc(p.name)}"><span class="gb-p"><img src="${p.src}" alt="" loading="lazy" decoding="async"></span></button>${hrt(p)}</div>`;
  /* three close-ups per style: recorded ones, else crops of the catalogue photo (sleeve, neck, print) */
  const CORD = ["sleeve", "neck", "fabric", "hem"];
  const shots3 = (p) => { const L = p.shots ? p.shots.filter((d) => d.type !== "video").map((d) => d.src) : p.spec ? p.spec.shots.map((d) => d.src) : CORD.filter((k) => p.crops && p.crops[k]).map((k) => p.crops[k]); return L.slice(0, 3); };
  const RL = {};
  RL.u4 = (L, sid) => `<div class="gx gx-u gx-u4">${L.map((p, i) => bcard(p, sid, "", i % 4)).join("")}</div>`;
  RL.u3 = (L, sid) => `<div class="gx gx-u gx-u3">${L.map((p, i) => bcard(p, sid, "", i % 3)).join("")}</div>`;
  /* Non-uniform: a Pinterest grid. Every column the same width, tiles of different heights,
     each one dropped into the shortest column so nothing lines up across */
  const PINR = [1.32, 1, 1.18, 1.46, 1.08, 1.26, .96, 1.4, 1.12, 1.22, 1.04, 1.34];
  const nu = (k) => (L, sid) => `<div class="gx gx-pin gx-${k}" data-pin="${k}">${L.map((p, i) => bcard(p, sid, "pinc", 0).replace('style="--d:0"', `style="--d:0;--r:${PINR[(i * 7) % PINR.length]}"`)).join("")}</div>`;
  RL.n4 = nu("n4"); RL.n3 = nu("n3");
  RL.uni = (L, sid) => { const n = GC(); return `<div class="gx gx-u gx-c" style="${gcVars(n)}">${L.map((p, i) => bcard(p, sid, "", i % n)).join("")}</div>`; };
  /* Uniform grid: one size for all, the name and category under each */
  RL.ucap = (L, sid) => { const n = GC(); return `<div class="gx gx-u gx-c gx-cap" style="${gcVars(n)}">${L.map((p, i) => `<div class="gc gb gu rv" style="--d:${i % n}"><button class="gc-o" type="button" data-go="#/product/${p.id}/${sid}" aria-label="${esc(p.name)}"><span class="gb-p"><img src="${p.src}" alt="" loading="lazy" decoding="async"></span><span class="gu-t"><b>${esc(p.name)}</b><small>${esc(who(p))}</small></span></button>${hrt(p)}</div>`).join("")}</div>`; };
  RL.mas = (L, sid) => nu("n4")(L, sid).replace('data-pin="n4"', `data-pin="mas" data-gc="${GC()}"`);
  /* Framed: each garment on a frame tinted from its own photograph */
  const fcard = (p, sid, d, r) => `<div class="gc gb gf rv" style="--d:${d};--c:${p.color}${r ? `;--r:${r}` : ""}"><button class="gc-o" type="button" data-go="#/product/${p.id}/${sid}" aria-label="${esc(p.name)}"><span class="gb-p gf-p"><img src="${p.src}" alt="" loading="lazy" decoding="async"></span></button>${hrt(p)}</div>`;
  const FR = (k, n) => (L, sid) => `<div class="gx gx-f gx-${k}">${L.map((p, i) => fcard(p, sid, n ? i % n : 0)).join("")}</div>`;
  RL.feven = FR("feven", 4); RL.f3 = FR("f3", 3); RL.f5 = FR("f5", 5); RL.f2 = FR("f2", 2);
  RL.funi = (L, sid) => { const n = GC(); return `<div class="gx gx-f gx-c gx-fc${n >= 5 ? " gx-fs" : ""}" style="${gcVars(n)}">${L.map((p, i) => fcard(p, sid, i % n)).join("")}</div>`; };
  RL.fmas = (L, sid) => `<div class="gx gx-pin gx-f gx-fpin" data-pin="fmas" data-gc="${GC()}">${L.map((p, i) => fcard(p, sid, 0, FRR[(i * 5) % FRR.length])).join("")}</div>`;
  RL.fpin = (L, sid) => `<div class="gx gx-pin gx-f gx-fpin" data-pin="fpin">${L.map((p) => fcard(p, sid, 0)).join("")}</div>`;
  /* shelves: the page keeps vertical scrolling; a shelf moves sideways with a trackpad swipe, shift + wheel, or a mouse drag */
  function shelfDrag(el) { let d = null, moved = false;
    el.addEventListener("pointerdown", (e) => { if (e.pointerType !== "mouse" || e.button) return; d = { x: e.clientX, l: el.scrollLeft }; moved = false; });
    addEventListener("pointermove", (e) => { if (!d) return; const dx = e.clientX - d.x; if (!moved && Math.abs(dx) > 6) { moved = true; el.classList.add("drag"); } if (moved) el.scrollLeft = d.l - dx; });
    addEventListener("pointerup", () => { if (!d) return; d = null; el.classList.remove("drag"); });
    el.addEventListener("click", (e) => { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; } }, true);
    el.addEventListener("dragstart", (e) => e.preventDefault()); }
  /* masonry framed: tops in one line, frames of a few heights so the columns end unevenly */
  const FRR = [1, .82, 1.12, .9, 1.2, .86, 1.06, .94];
  function pinLay(box) { const g = $(".gx-pin", box); if (!g) return;
    const W = g.clientWidth || box.clientWidth, k = g.dataset.pin, gc = +g.dataset.gc || 4, n = gc ? (W > 1000 ? gc : W > 700 ? Math.min(gc, 4) : Math.min(gc, 2)) : 2;
    if (+g.dataset.n === n) return; g.dataset.n = n;
    const items = $$(".gc", g).sort((a, b) => (+a.dataset.i || 0) - (+b.dataset.i || 0)); items.forEach((x, i) => { if (!x.dataset.i) x.dataset.i = i; });
    const cols = Array.from({ length: n }, () => { const c = document.createElement("div"); c.className = "pin-c"; return c; }), h = Array.from({ length: n }, () => 0);
    items.forEach((x, i) => { let j = 0; for (let q = 1; q < n; q++) if (h[q] < h[j] - .01) j = q; cols[j].append(x); h[j] += parseFloat(x.style.getPropertyValue("--r")) || 1; x.style.setProperty("--d", j); });
    g.textContent = ""; cols.forEach((c) => g.append(c)); }
  addEventListener("resize", () => { const b = cur && $(".gx-pin", cur); if (b) pinLay(b.parentNode); });
  const mz = (k) => (L, sid) => `<div class="gx gx-mz gx-${k}">${L.map((p, i) => { const sh = shots3(p);
    const dets = [0, 1, 2].map((j) => sh[j] ? `<span><img src="${sh[j]}" alt="" loading="lazy" decoding="async"></span>` : `<span class="mz-x mz-x${j}" style="background-image:url('${p.src}')"></span>`).join("");
    return `<div class="gc mz rv" style="--d:${k === "mz2" ? i % 2 : 0}"><button class="gc-o mz-u" type="button" data-go="#/product/${p.id}/${sid}" aria-label="${esc(p.name)}"><span class="mz-m"><img src="${p.src}" alt="" loading="lazy" decoding="async"></span><span class="mz-d">${dets}</span></button>${hrt(p)}</div>`; }).join("")}</div>`;
  RL.mz2 = mz("mz2"); RL.mz1 = mz("mz1");
  RL.mosaic = (L, sid) => mz("mz1")(L, sid).replace('class="gx gx-mz ', `style="${gcVars(1, 1, 1)}" class="gx gx-mz gx-c `); /* always one column */
  RL.shelves = (L, sid) => CATS.map((c) => ({ c, l: L.filter((p) => p.cat === c) })).filter((g) => g.l.length).map((g) =>
    `<section class="gshelf rv"><header><h3>${esc(g.c)}</h3><small>${g.l.length} styles</small></header><div class="gx gx-shelf">${g.l.map((p) => gcard(p, sid)).join("")}</div></section>`).join("");

  /* category navigation: plain words beside the title, All first */
  const repOf = (l, c) => l.find((p) => p.cat === c && !p.rep) || l.find((p) => p.cat === c);
  const ctabs = (s, f) => { const cats = CATS.filter((c) => s.list.some((p) => p.cat === c)); if (cats.length < 2) return "";
    const b = (c, label) => `<button type="button" class="ctb${(f.cat || "") === c ? " on" : ""}" data-cat="${esc(c)}" aria-pressed="${(f.cat || "") === c}">${esc(label)}</button>`;
    return `<nav class="ctabs" aria-label="Categories">${b("", "All")}${cats.map((c) => b(c, c)).join("")}</nav>`; };
  /* the filters in use, each one removable, under the header */
  const LBL = { cat: (v) => v, col: (v) => LOOKS.find((l) => l[0] === v)[1], pat: (v) => PAT.find((x) => x[0] === v)[1], clr: (v) => CLR.find((x) => x[0] === v)[1] };
  const actives = (s, f, n) => { const L = ["col", "cat", "pat", "clr"].filter((k) => f[k]).map((k) => [k, LBL[k](f[k])]);
    return L.length ? `<div class="fact"><span class="fcount">${n} of ${s.list.length} styles</span>${L.map(([k, l]) => `<button type="button" class="fc on" data-fx="${k}">${esc(l)}${ico("x")}</button>`).join("")}<button type="button" class="fclr" data-fx="all">Clear all</button></div>` : ""; };

  const layoutSheet = (s, v) => LSV(s, v);
  /* the filter sheet as a visual menu: every choice is a card with the garments it would show */
  const filterSheet = (s) => { const f = fOf(s.id), cats = CATS.filter((c) => s.list.some((p) => p.cat === c));
    const used = new Set(), pics = (L) => { for (const p of L) if (!used.has(orig(p))) { used.add(orig(p)); return [p]; } return L[0] ? [L[0]] : []; };
    const card = (k, v, label, L, cls = "", extra = "") => { const on = f[k] === v, n = countF(s, k, v), ps = extra ? [] : pics(L);
      return `<button type="button" class="fcd ${cls}${on ? " on" : ""}" data-fk="${k}" data-fv="${v}" aria-pressed="${on}" ${!on && !n ? "disabled" : ""}><span class="fcd-p">${extra}${ps.map((p) => `<img src="${p.thumb}" alt="" loading="lazy" decoding="async">`).join("")}</span><span class="fcd-t"><b>${esc(label)}</b><small>${n} style${n === 1 ? "" : "s"}</small></span></button>`; };
    const grp = (h, k, body, cls = "") => `<section class="fgp"><span class="eyebrow">${h}<em>${esc(f[k] ? LBL[k](f[k]) : "All")}</em></span><div class="fcds ${cls}">${body}</div></section>`;
    const by = (fn) => s.list.filter(fn);
    const G = {
      col: () => grp("Collections", "col", LOOKS.map(([id, l, ids]) => card("col", id, l, by((p) => ids.has(orig(p))))).join(""), "fc3"),
      cat: () => cats.length > 1 ? grp("Categories", "cat", cats.map((c) => card("cat", c, c, by((p) => p.cat === c), "fcd-1")).join(""), "fc3") : "",
      pat: () => grp("Patterns", "pat", PAT.filter(([id]) => s.list.some((p) => patOf(p).includes(id))).map(([id, l]) => card("pat", id, l, by((p) => patOf(p).includes(id)))).join(""), "fc3"),
      clr: () => grp("Colours", "clr", CLR.filter(([id]) => s.list.some((p) => clrOf(p) === id)).map(([id, l, hx]) => card("clr", id, l, [], "fcd-clr", `<i class="fcd-sw2" style="background:${hx}"></i>`)).join(""), "fc3") };
    return (isColList(s) ? ["col", "cat", "pat", "clr"] : ["clr", "pat", "col", "cat"]).map((k) => G[k]()).join("")
      + `<p class="fnote">Colours and patterns are read from each style's name; where a name gives no colour, the nearest colour of its photo is used.</p>`; };

  /* ---------- Product home: Women and Men, then categories, then collections ---------- */
  P.collection = () => { const W = WAYS().filter((w) => w.k === "g");
    const cats = CATS.map((c) => { const l = PRODUCTS.filter((p) => p.cat === c), g = l[0].group === "Mens" ? "men" : "women"; return { c, l, g, p: repOf(l, c) }; });
    const pg = page(head({ title: "Product", meta: `${PRODUCTS.length} styles` }) +
      `<div class="c-hero gdoors">${W.map((w, i) => tile(w, fan(setOf(w.h.split("/").pop()).list), "t-g t-g" + i)).join("")}</div>
      <section class="hsec"><header><h2>Categories</h2><small>${CATS.length}</small></header><div class="hcats">${cats.map((x) => `<button type="button" class="hcat" data-catgo="${x.g}|${esc(x.c)}"><span class="cn-i"><img src="${x.p.thumb}" alt="" loading="lazy"></span><b>${esc(x.c)}</b><small>${x.g === "men" ? "Men" : "Women"} · ${x.l.length} styles</small></button>`).join("")}</div></section>
      <section class="hsec"><header><h2>Collections</h2><small>${EDITS.length}</small></header><div class="hcols">${EDITS.map((e) => { const s = setOf("edit-" + e.id);
        return `<button type="button" class="hcol" data-go="#/set/edit-${e.id}"><span class="hcol-p">${e.show.map((i) => `<span><img src="${PR[i].thumb}" alt="" loading="lazy"></span>`).join("")}</span><span class="hcol-t"><b>${esc(e.label)}</b><small>${esc(e.note)}</small><em>${s.list.length} styles ${ico("arrow")}</em></span></button>`; }).join("")}</div></section>`, "phome");
    pg.addEventListener("click", (e) => { const t = e.target.closest("[data-catgo]"); if (!t) return; const [g, c] = t.dataset.catgo.split("|"); fOf(g).cat = c; go("#/set/" + g); });
    return pg; };

  /* ---------- smooth wheel scrolling and reveal-on-scroll for the listing ---------- */
  const RMQ = matchMedia("(prefers-reduced-motion: reduce)"), FINE = matchMedia("(hover: hover) and (pointer: fine)");
  function gGlide(pg) { let y = 0, raf = 0, on = false;
    const loop = () => { const d = y - pg.scrollTop; if (Math.abs(d) < .5) { pg.scrollTop = y; on = false; raf = 0; return; } pg.scrollTop += d * .12; raf = requestAnimationFrame(loop); };
    pg.addEventListener("wheel", (e) => { if (e.defaultPrevented || e.ctrlKey || RMQ.matches || !FINE.matches || pg.classList.contains("fp") || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
      e.preventDefault(); if (!on) y = pg.scrollTop; on = true;
      y = Math.max(0, Math.min(pg.scrollHeight - pg.clientHeight, y + e.deltaY * (e.deltaMode === 1 ? 40 : 1)));
      if (!raf) raf = requestAnimationFrame(loop); }, { passive: false });
    pg._stopGlide = () => { cancelAnimationFrame(raf); raf = 0; on = false; }; }
  function reveal(pg, root) { if (RMQ.matches) { $$(".rv", root).forEach((x) => x.classList.add("in")); return; }
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { root: pg, rootMargin: "0px 0px -6% 0px" });
    $$(".rv", root).forEach((x) => io.observe(x)); }

  /* ---------- Listing: a sticky header (title, categories, layout and filter), then the chosen layout ---------- */
  const SCR = {};
  addEventListener("hashchange", () => { if (cur && cur._setId) SCR[cur._setId] = cur.scrollTop; });
  P.set = (rt) => {
    const s = setOf(rt.a), f = fOf(s.id); ctxOf.prodList = s;
    if (f.cat && !s.list.some((p) => p.cat === f.cat)) f.cat = null;
    let v = curLayout("prodList", s);
    const isF = (k) => k.startsWith("c/");
    const right = `<div class="gcol"><button class="ib ib-col" type="button" data-gcol aria-haspopup="true" aria-expanded="false" aria-label="Columns" title="Columns">${ico("cols")}</button><div class="gcol-pop" hidden><span class="gcol-h">Columns<em>${GC()}</em></span><small class="gcol-x" hidden></small><input type="range" min="2" max="8" step="1" value="${GC()}" aria-label="Columns"><span class="gcol-t">${[2, 3, 4, 5, 6, 7, 8].map((x) => `<i>${x}</i>`).join("")}</span></div></div><button class="ib ib-lay" type="button" data-sheet="layout" aria-label="Layout" title="Layout">${ico("layout")}</button><button class="ib ib-flt" type="button" data-sheet="filter" aria-label="Filter" title="Filter">${ico("sliders")}<i class="ib-n" hidden></i></button>`;
    const pg = page(`<header class="ph gph"><div class="gph-l"><button type="button" class="gnav gnav-back" data-gback aria-label="Back" title="Back">${ico("back")}</button></div><h1>${ttlBtn(s.title, hubOfSet(s), "#/set/" + s.id)}</h1><div class="ph-r">${right}</div></header><div class="gtop"><div class="gact"></div></div><div class="gbody"></div><button type="button" class="gnav gnav-menu gnav-fab" data-gmenu aria-label="Menu" title="Menu"><i></i><i></i></button>`, "gpage" + (isF(v) ? " fp" : "") + (S.L.ghd === "invert" ? " gh-inv" : "") + (S.L.gsp ? " gsp gsp-" + S.L.gsp : ""));
    pg._setId = s.id;
    const body = $(".gbody", pg), hd = $(".gph", pg);
    /* the header steps out of the way while the list moves, and comes back once scrolling stops */
    let hT = 0;
    pg.addEventListener("scroll", () => { const y = pg.scrollTop; hd.classList.toggle("stuck", y > 6);
      if (y > 80) { hd.classList.add("hide"); clearTimeout(hT); hT = setTimeout(() => hd.classList.remove("hide"), 260); } else { clearTimeout(hT); hd.classList.remove("hide"); } }, { passive: true });
    gGlide(pg);
    let lastKey = "";
    const draw = (anim) => { const L = applyF(s), key = v + "|" + GC() + "|" + L.length + "|" + JSON.stringify(f);
      const n = nActive(f), bd = $(".ib-n", pg); bd.hidden = !n; bd.textContent = n; $(".ib-flt", pg).classList.toggle("on", !!n);
      $(".gact", pg).innerHTML = actives(s, f, L.length);
      pg.classList.toggle("fp", isF(v)); pg.dataset.gview = v; pg.classList.toggle("nocol", !COLV.includes(v)); { const no = !COLV.includes(v), cp0 = $(".gcol-pop", pg), x = cp0 && $(".gcol-x", cp0); if (x) { x.hidden = !no; x.textContent = no ? `${lname("prodList", v)} sets its own layout. Pick a grid to use columns.` : ""; $("input", cp0).disabled = no; } }
      if (key === lastKey) return; lastKey = key; pg._stopGlide && pg._stopGlide();
      if (!L.length) body.innerHTML = `<div class="empty"><b>No styles match</b><p>Try another category or remove a filter.</p><button class="btn" type="button" data-fx="all">Clear filters</button></div>`;
      else if (isF(v)) { body.textContent = ""; body.append(frameEl(v, L.length === PRODUCTS.length ? null : L)); }
      else { body.innerHTML = RL[v](L, s.id); if (v === "shelves") $$(".gx-shelf", body).forEach(shelfDrag); if (v === "mas" || v === "fmas") requestAnimationFrame(() => { pinLay(body); reveal(pg, body); }); else reveal(pg, body); }
      if (anim && !RMQ.matches) body.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 260, easing: "ease-out" }); };
    draw(false);
    requestAnimationFrame(() => { pg.scrollTop = SCR[s.id] || 0; });
    const refreshFilterSheet = () => { if (SH && SH.w._kind === "filter") { $(".gsh-b", SH.w).innerHTML = filterSheet(s); $(".gsh-go", SH.w).textContent = `Show ${applyF(s).length} styles`; $(".gsh-clr", SH.w).disabled = !nActive(f) && !f.cat; } };
    const syncNav = () => $$(".ctb", pg).forEach((b) => { const on = (f.cat || "") === b.dataset.cat; b.classList.toggle("on", on); b.setAttribute("aria-pressed", on); });
    const openLayout = () => { const w = sheet({ title: "Layout", body: layoutSheet(s, v), onClick: (e) => {
        const bd = $(".gsh-b", w), fb = e.target.closest("[data-f]"), fk = fb && fb.dataset.f;
        const rr = () => { const y = bd.scrollTop; bd.innerHTML = layoutSheet(s, v); bd.scrollTop = y; const nf = fk && $(`[data-f="${fk}"]`, bd); if (nf) nf.focus({ preventScroll: true }); };
        const pv = e.target.closest("[data-pdpv]"); if (pv) { S.L.pdp = pv.dataset.pdpv; save(); rr(); return; }
        const h = e.target.closest("[data-ghd]"); if (h) { S.L.ghd = h.dataset.ghd; save(); pg.classList.toggle("gh-inv", S.L.ghd === "invert"); $$("[data-ghd]", w).forEach((x) => { const on = x === h; x.classList.toggle("on", on); x.setAttribute("aria-pressed", on); }); rr(); return; }
        const q = e.target.closest("[data-gsp]"); if (q) { S.L.gsp = q.dataset.gsp; save(); pg.classList.remove("gsp", "gsp-0", "gsp-4", "gsp-8", "gsp-16", "gsp-24", "gsp-32"); if (S.L.gsp) pg.classList.add("gsp", "gsp-" + S.L.gsp); $$("[data-gsp]", w).forEach((x) => { const on = x === q; x.classList.toggle("on", on); x.setAttribute("aria-pressed", on); }); const b = $(".gx-pin", pg); if (b) { delete b.dataset.n; pinLay(b.parentNode); } rr(); return; }
        const o = e.target.closest("[data-gl]"); if (!o || o.dataset.gl === v) return; v = o.dataset.gl; S.L.prodList = v; save(); $$(".lo", w).forEach((x) => { const on = x === o; x.classList.toggle("on", on); x.setAttribute("aria-pressed", on); }); pg.scrollTop = 0; draw(true); rr(); } }); w._kind = "layout"; };
    const openFilter = () => { const w = sheet({ title: "Filter", body: filterSheet(s), foot: `<button type="button" class="btn ghost gsh-clr" data-fx="all" ${!nActive(f) && !f.cat ? "disabled" : ""}>Clear all</button><button type="button" class="btn pri gsh-go" data-x>Show ${applyF(s).length} styles</button>`, onClick: (e) => {
        const c = e.target.closest("[data-fk]"); if (c && !c.disabled) { const k = c.dataset.fk; f[k] = f[k] === c.dataset.fv ? null : c.dataset.fv; syncNav(); draw(true); refreshFilterSheet(); return; }
        if (e.target.closest("[data-fx]")) { Object.assign(f, { cat: null, col: null, pat: null, clr: null }); syncNav(); draw(true); refreshFilterSheet(); } } }); w._kind = "filter"; };
    /* columns: a small drop-down with a slider; the list follows while you drag */
    const cw = $(".gcol", pg), cb = $(".ib-col", pg), cp = $(".gcol-pop", pg), cr = $("input", cp);
    pg.append(cp);
    const colOpen = (on) => { if (on) { const r = cb.getBoundingClientRect(); cp.style.top = (r.bottom + 10) + "px"; cp.style.right = Math.max(8, innerWidth - r.right) + "px"; } cp.hidden = !on; cb.setAttribute("aria-expanded", on); cw.classList.toggle("on", on); if (on) cr.focus({ preventScroll: true }); };
    const setCols = (n) => { S.L.gcols = String(n); cb.title = `Columns: ${n}`; $(".gcol-h em", cp).textContent = n; cr.style.setProperty("--p", ((n - 2) / 6 * 100) + "%");
      $$(".gcol-t i", cp).forEach((x) => x.classList.toggle("on", +x.textContent === n));
      const g = $(".gx", body); if (!g) return;
      if (v === "mas" || v === "fmas") { g.dataset.gc = n; delete g.dataset.n; pinLay(body); }
      else if (v === "uni" || v === "funi" || v === "ucap") { g.setAttribute("style", gcVars(n)); g.classList.toggle("gx-fs", n >= 5); }
      $$(".rv", g).forEach((x) => x.classList.add("in")); lastKey = lastKey.replace(/^([^|]*)\|\d+\|/, `$1|${n}|`); };
    setCols(GC());
    cr.addEventListener("input", () => setCols(+cr.value));
    cr.addEventListener("change", () => save());
    cp.addEventListener("click", (e) => { const t = e.target.closest(".gcol-t i"); if (t) { cr.value = t.textContent; setCols(+cr.value); save(); } });
    document.addEventListener("pointerdown", (e) => { if (!cp.hidden && !cw.contains(e.target) && !cp.contains(e.target)) colOpen(false); });
    pg.addEventListener("scroll", () => { if (!cp.hidden) colOpen(false); }, { passive: true });
    cp.addEventListener("keydown", (e) => { if (e.key === "Escape" && !cp.hidden) { e.stopPropagation(); colOpen(false); cb.focus(); } });
    pg.addEventListener("click", (e) => {
      if (e.target.closest("[data-gcol]")) return colOpen(cp.hidden);
      const sh = e.target.closest("[data-sheet]"); if (sh) return sh.dataset.sheet === "layout" ? openLayout() : openFilter();
      const c = e.target.closest(".ctb"); if (c) { const k = c.dataset.cat || null; if (f.cat === k) return; f.cat = k; syncNav(); c.scrollIntoView({ block: "nearest", inline: "nearest", behavior: "smooth" }); pg.scrollTo({ top: 0, behavior: RMQ.matches ? "auto" : "smooth" }); draw(true); return; }
      const x = e.target.closest("[data-fx]"); if (x) { const k = x.dataset.fx; if (k === "all") Object.assign(f, { cat: null, col: null, pat: null, clr: null }); else f[k] = null; syncNav(); draw(true); } });
    return pg; };
  /* product views inside a frame open the same product page */
  window.__openProduct = (id) => go(`#/product/${id}/${(ctxOf.prodList && ctxOf.prodList.id) || "all"}`);
