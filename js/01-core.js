/* Istanbul Tekstil on cutandsold — app shell built on the CUT&SOLD Design Primitives.
   Every page owns its layout switcher (top right of the page header). Settings only hold the welcome screen,
   navigation and theme. Production, office and people layouts are native; a few product views run in a frame. */
(() => {
  "use strict";
  /* Catalogue fill: each category's styles repeat until it holds FILL items, so layouts can be judged and browsed
     at catalogue scale. Repeats copy the original's record (rep = original id). Settings → Catalogue switches back to the real 20. */
  const FILL = 50;
  { const on = false; /* the real catalogue is large enough now: no repeats */
    const base = window.__PRODUCTS; window.__REAL = base.length;
    if (on) { const by = {}; base.forEach((p) => (by[p.cat] = by[p.cat] || []).push(p));
      const lists = Object.values(by).map((o) => Array.from({ length: Math.max(FILL, o.length) }, (_, i) => i < o.length ? o[i] : { ...o[i % o.length], id: `${o[i % o.length].id}r${Math.floor(i / o.length) + 1}`, rep: o[i % o.length].id }));
      const out = []; for (let i = 0; i < Math.max(...lists.map((l) => l.length)); i++) lists.forEach((l) => l[i] && out.push(l[i]));
      window.__PRODUCTS = out; } }
  const MEDIA = window.__MEDIA, PRODUCTS = window.__PRODUCTS, M = Object.fromEntries(MEDIA.map((m) => [m.id, m])), PR = Object.fromEntries(PRODUCTS.map((p) => [p.id, p]));
  const PEOPLE = window.PEOPLE, PP = Object.fromEntries(PEOPLE.map((p) => [p.id, p])), AREAS = Object.fromEntries(window.AREAS.map((a) => [a.id, a]));
  const $ = (s, el = document) => el.querySelector(s), $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  const ico = (id) => `<svg viewBox="0 0 24 24" aria-hidden="true"><use href="#i-${id}"/></svg>`;
  const RM = matchMedia("(prefers-reduced-motion: reduce)").matches, HOVER = matchMedia("(hover: hover)").matches;
  const pad2 = (n) => String(n).padStart(2, "0");
  const root = document.documentElement;

  /* ---------- content: Production · Office & pre-production · People · Product ---------- */
  /* The wording of the office / pre-production section is still to be decided — change it here only. */
  const OFFICE = { title: "Office & pre-production", short: "Office" };
  const SEC = { production: { title: "Production", short: "Production", icon: "factory", sub: "Sampling to packing" }, office: { ...OFFICE, icon: "office", sub: "Office, showroom, materials, prints and trims" } };
  const fab = AREAS.fabrics.notes;
  const PLACES = [
    { id: "sampling", sec: "production", label: "Sampling", area: "design" },
    { id: "fabricstore", sec: "production", label: "Fabric store", area: "fabricstore", video: "fabrics-53", people: ["halil", "bilal"] },
    { id: "cutting", sec: "production", label: "Cutting", area: "cutting", video: "cutting-17" },
    { id: "sewing", sec: "production", label: "Sewing", area: "sewing", video: "sewing-14" },
    { id: "finishing", sec: "production", label: "Finishing", area: "finishing", video: "finishing-10", people: ["nuran", "selda"] },
    { id: "packing", sec: "production", label: "Packing", area: "packing", people: ["ferhat"] },
    { id: "office", sec: "office", label: "Office", area: "offices", video: "offices-10", people: ["mike"] },
    { id: "showroom", sec: "office", label: "Showroom", area: "showroom" },
    { id: "materials", sec: "office", label: "Materials", area: "fabrics", video: "fabrics-57", notes: [fab[0], fab[1], fab[2]], people: ["oguzhan"] },
    { id: "prints", sec: "office", label: "Prints", items: AREAS.prints.order, cover: "showroom-04", video: "prints-01", notes: AREAS.prints.notes },
    { id: "trims", sec: "office", label: "Trims", area: "trims", video: "fabrics-01" },
  ];
  const D = Object.fromEntries(PLACES.map((d) => [d.id, d]));
  const inSec = (sec) => PLACES.filter((d) => d.sec === sec);
  const media = (d) => { if (d.items) return d.items.map((id) => M[id]).filter(Boolean); const o = AREAS[d.area].order || [];
    return [...o.map((id) => M[id]).filter(Boolean), ...MEDIA.filter((m) => m.cat === d.area && !o.includes(m.id))]; };
  const cover = (d) => M[d.cover || AREAS[d.area].cover];
  const notes = (d) => d.notes || AREAS[d.area].notes;
  const crew = (d) => (d.people || PEOPLE.filter((p) => p.areas.includes(d.area)).map((p) => p.id)).map((id) => PP[id]);
  const placesOf = (p) => PLACES.filter((d) => crew(d).includes(p));
  const hasFilm = (d) => media(d).some((m) => m.type === "video");
  const secMedia = (sec) => inSec(sec).flatMap((d) => media(d).map((m) => ({ m, d })));
  const TEAMS = PLACES.filter((d) => crew(d).length).map((d) => ({ id: d.id, label: d.label, people: crew(d) }));

  /* hand-picked faces for home and section covers (product ids from the gallery build) */
  const PICK = window.__PICK;
  /* collections come from the gallery's hashtag folders; "show" = the three faces used on the home page */
  const tagged = (t) => PRODUCTS.filter((p) => (p.tags || []).includes(t)).map((p) => p.id);
  const EDITS = [
    { id: "prints", label: "Prints & patterns", note: "Placement prints, graphics and all-over patterns.", ids: tagged("prints"), show: PICK.prints },
    { id: "texture", label: "Textured", note: "Knitted, ribbed and textured surfaces.", ids: tagged("textured"), show: PICK.textured },
    { id: "embellished", label: "Embellished", note: "Sequins, studs, embroidery and other embellishment.", ids: tagged("embellished"), show: PICK.embellished },
  ].filter((e) => e.ids.length);
  /* more collections, drawn from the words in the style names (stripes, florals, lace...) */
  { const W = (p) => p.name.toLowerCase().split(/[^a-z-]+/).flatMap((w) => [w, ...w.split("-")]), has = (L) => [...new Set(PRODUCTS.filter((p) => W(p).some((w) => L.includes(w))).map((p) => p.rep || p.id))];
    [["stripes", "Stripes", "Styles with stripes and tipping.", ["stripe", "striped", "stripes", "tipping", "tipped"]],
     ["florals", "Florals & tropicals", "Flowers, leaves and palm prints.", ["floral", "flower", "rose", "leaf", "tropical", "flamingo", "palm"]],
     ["graphics", "Graphics & slogans", "Logos, slogans, scripts and photo prints.", ["graphic", "logo", "slogan", "script", "photo", "badge"]],
     ["lace", "Lace, mesh & crochet", "Open, sheer and crocheted fabrics.", ["lace", "mesh", "sheer", "crochet", "pointelle"]],
     ["wash", "Tie-dye & washes", "Tie-dye, dip-dye and washed finishes.", ["tie", "dye", "acid", "washed", "wash"]],
     ["sparkle", "Sequins & studs", "Sequins, studs and beading.", ["sequin", "sequins", "stud", "studs", "studded", "beaded", "rhinestone"]],
     ["block", "Colour block", "Panels and contrast colours.", ["block", "panel", "panelled", "contrast", "colourblock"]],
     ["camo", "Camo & animal", "Camouflage, leopard and zebra.", ["camo", "camouflage", "leopard", "zebra", "animal"]],
     ["ribbed", "Ribbed & waffle", "Ribbed, waffle and jacquard knits.", ["rib", "ribbed", "waffle", "jacquard", "pique", "cable"]],
     ["mono", "Black & monochrome", "Styles named black or monochrome.", ["black", "monochrome"]]].forEach(([id, label, note, L]) => { const ids = has(L);
      if (ids.length >= 4 && !EDITS.some((e) => e.id === id)) EDITS.push({ id, label, note, ids, show: ids.slice(0, 3) }); }); }
  const CATS = [...new Set(PRODUCTS.map((p) => p.cat))];
  const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-");
  const gname = (p) => p.group === "Mens" ? "Men" : "Women";
  function setOf(id) {
    /* a category inside one department: "men~cat-tees" */
    if (id && id.includes("~")) { const [g, rest] = id.split("~"), b = setOf(rest), G = g === "men" ? "Mens" : "Womens";
      if (b && b.id === rest) return { id, title: b.title, sub: g === "men" ? "Menswear" : "Womenswear", list: b.list.filter((p) => p.group === G), cat: b.cat, g }; }
    if (id === "women") return { id, title: "Women's", sub: "Tops and dresses", list: PRODUCTS.filter((p) => p.group === "Womens") };
    if (id === "men") return { id, title: "Men's", sub: "Hoodies, polos and knit jackets", list: PRODUCTS.filter((p) => p.group === "Mens") };
    if (id && id.startsWith("cat-")) { const c = CATS.find((c) => "cat-" + slug(c) === id); if (c) { const l = PRODUCTS.filter((p) => p.cat === c); return { id, title: c, sub: [...new Set(l.map(gname))].join(" & "), list: l, cat: true }; } }
    if (id && id.startsWith("edit-")) { const e = EDITS.find((e) => "edit-" + e.id === id); if (e) return { id, title: e.label, sub: e.note, list: PRODUCTS.filter((p) => e.ids.includes(p.rep || p.id)) }; }
    return { id: "all", title: "All styles", sub: "The full collection", list: PRODUCTS };
  }

  /* ---------- layouts: one registry, switched from the page they belong to ---------- */
  const LAYOUTS = {
    sec: [["rooms", "Rooms", "Every place fills the screen"], ["library", "Library", "Every photo in one tight grid"]],
    place: [["grid", "Grid", "Large photo and film grid"], ["strip", "Film strip", "One at a time, with a strip below"], ["wall", "Wall", "Explainer on the left, photos on the right"], ["scroll", "Full bleed", "One photo per screen, scroll down"]],
    people: [["mosaic", "Mosaic", "Big and small portrait tiles"], ["faces", "Faces", "Round portraits, centred"]],
    prodHome: [["stories", "Stories", "Garment films as stories"], ["duo", "Duo", "Menswear and womenswear side by side"]],
    prodList: [["grid", "Card", "The reference grid: each style on its pad"], ["even", "Even", "A uniform square grid, more at a glance"], ["bare", "Image only", "No pads, no text: just the garments"], ["large", "Large", "Three big images across, scroll for more"], ["shelves", "Shelves", "A shelf for each category", (s) => !s.cat], ["c/v10", "Atelier", "One per screen with a fabric magnifier"],
      ["c/v02", "Ring", "A 3D ring — for smaller collections", (s) => s.list.length <= 12], ["c/v01", "Stage", "Line-ups of 1, 5 or 10 — for smaller collections", (s) => s.list.length <= 12],
      ["c/v04", "Rail", "One sideways rail — for smaller collections", (s) => s.list.length <= 12], ["c/a1", "Runway", "Plays by itself, 3× to 6×"]],
  };
  const lname = (kind, k) => (LAYOUTS[kind].find((v) => v[0] === k) || LAYOUTS[kind][0])[1];

  /* ---------- the whole experience: seven variants (navigation, margins, titles, corners, density) ---------- */
  const SKINS = [
    ["stream", "Stream", "Icon rail that expands · spotlight and rows · dark or light", "side"],
    ["gallery", "Gallery", "Floating pill · edge-to-edge imagery", "pill"],
    ["app", "App", "Bottom dock · large titles", "dock"] ];
  const skinNav = (k) => (SKINS.find((x) => x[0] === k) || SKINS[0])[3];

  /* ---------- state ---------- */
  const KEY = "cs-it-8", DEF = { entry: "none", skin: "stream", theme: "light", L: { home: "stream", sec: "rooms", place: "grid", people: "faces", prodHome: "l1split", prodList: "funi", gcols: "5", gsp: "4", ghd: "invert", pdp: "studio3", vw: "wall" }, saved: [], team: "all", fill: "fill", names: "show" };
  /* every visit opens fresh: light theme (dark is one click away), Layout 01 home, nothing remembered from before. Choices made on the page last until reload. */
  let S = structuredClone(DEF); try { localStorage.removeItem(KEY); } catch (e) {} S.L.dkv = "zoom"; S.L.duHero = "floor";
  const save = () => {}; /* nothing is kept between visits */
  function applyLook() { S.skin = "stream"; /* locked to Stream for now */ root.dataset.theme = S.theme; root.dataset.skin = S.skin; root.dataset.nav = skinNav(S.skin);
    if (S.skin === "inset") root.classList.add("side-open"); else root.classList.remove("side-open"); window.__THEME = root.dataset.theme; try { localStorage.setItem("it-products-theme", root.dataset.theme); } catch (e) {}
    $('meta[name="theme-color"]').content = root.dataset.theme === "dark" ? "#0f0f0f" : "#ffffff"; }
  applyLook();

  /* ---------- media helpers ---------- */
  const still = (m) => m.type === "video" ? m.poster : m.src;
  const thumb = (m) => m.thumb || still(m);
  const img = (m, { lazy = true, small = false, cls = "" } = {}) => `<img class="${cls}" src="${small ? thumb(m) : still(m)}" alt="${esc(m.caption)}" ${lazy ? 'loading="lazy" decoding="async"' : ""}>`;
  const vid = (m, auto = false) => `<video muted loop playsinline ${auto ? "autoplay" : ""} preload="${auto ? "auto" : "none"}" poster="${m.poster}" src="${m.src}"></video>`;
  const filmTag = `<span class="tag-film">${ico("play")}Film</span>`;
  const initials = (n) => n.split(" ").map((w) => w[0]).slice(0, 2).join("");
  const face = (p, cls = "av") => `<span class="${cls}">${p.photo ? `<img src="${M[p.photo].src}" alt="" loading="lazy">` : `<i>${initials(p.name)}</i>`}</span>`;
  /* films play only while they are on screen */
  const vio = new IntersectionObserver((es) => es.forEach((e) => { const v = e.target; if (e.isIntersecting) { v.preload = "auto"; v.play().catch(() => {}); } else v.pause(); }), { threshold: .35 });
  const watchFilms = (el) => $$("video[data-auto]", el).forEach((v) => vio.observe(v));

  /* ---------- frame (a few product views) ---------- */
  function frameDoc(page) {
    return window.__PAGES[page].replace(/@@(CSS|JS):([^@]+)@@/g, (_, kind, key) => {
      if (key.endsWith("/products.js")) return "<script>window.PRODUCTS = parent.__PRODUCTS;<\/script>";
      return kind === "CSS" ? "<style>" + window.__LIB[key] + "</style>" : "<script>" + window.__LIB[key] + "<\/script>"; });
  }
  function frameEl(page, subset) {
    window.__SUBSET = subset || null;
    const wrap = document.createElement("div"); wrap.className = "frame"; wrap.innerHTML = `<div class="spin"><i></i></div>`;
    const f = document.createElement("iframe"); f.title = page; f.allow = "autoplay; fullscreen";
    f.addEventListener("load", () => { f.classList.add("in"); setTimeout(() => wrap.querySelector(".spin")?.remove(), 400);
      try { f.contentWindow.addEventListener("keydown", (e) => { if (e.key === "Escape") closePop(); }); f.contentWindow.addEventListener("pointerdown", closePop); } catch (e) {} });
    f.srcdoc = frameDoc(page).replace(/<html([^>]*)>/, (m, at) => `<html${at} class="${window.__GOPT ? window.__GOPT() : ""}">`); wrap.append(f); return wrap;
  }

  /* ---------- routing ---------- */
  const parse = () => { const [name, a, b] = (location.hash.replace(/^#\/?/, "") || "home").split("/"); return { name: name || "home", a: a && decodeURIComponent(a), b }; };
  const go = (h) => { closePop(); if (location.hash === h) return route(); const c = parse(), n = h.split("/");
    if (c.name === "product" && n[1] === "product" && (n[3] || "") === (c.b || "")) { navRepl = true; location.replace(h); return; }
    /* a product is an overlay, not a page: leaving it for a page steps back if that page is right behind it, else takes its place, so Back never reopens the product */
    if (c.name === "product" && n[1] !== "product") { if (navIdx > 0 && navH[navIdx - 1] === h) { history.back(); return; } navRepl = true; location.replace(h); return; }
    location.hash = h; };
  /* each in-app history entry carries its position (history.state.i); position 0 is where the visit entered the app */
  let navIdx = 0, navRepl = false; const navH = [];
  const secOf = (r) => r.name === "place" ? (D[r.a] || PLACES[0]).sec : ({ set: "collection", product: "collection", person: "people" })[r.name] || r.name;

  /* ---------- navigation: sidebar (default) or dock ---------- */
  /* Product-only: the other sections are switched off for now (set to false to bring them back) */
  const PRODUCT_ONLY = true, OPEN = ["collection", "hub", "set", "product", "saved", "people", "person"];
  if (PRODUCT_ONLY) document.documentElement.classList.add("prod-only");
  /* the menu: the two departments, then categories and collections */
  const NAV = [["home", "Home", "home"], ["production", SEC.production.short, "factory"], ["office", OFFICE.short, "office"], ["people", "People", "team"], ["collection", "Product", "coll"], ["explore", "Explore", "compass"]];
  /* which menu entry a page belongs to: a list or a product belongs to the page above it */
  const navKey = (r) => r.name === "hub" ? "collection" : secOf(r);
  const PROD_SUB = [["women", "Women's"], ["men", "Men's"]];
  const thmL = () => S.theme === "dark" ? "Light mode" : "Dark mode";
  /* hiding the menu lasts until the page is reloaded */
  const NAV_OFF = { on: false };
  function renderNav(r) {
    const cur = navKey(r), ac = (b) => b ? 'aria-current="page"' : "", badge = (k) => k === "saved" && S.saved.length ? `<span class="badge">${S.saved.length}</span>` : "";
    const sub = (k) => {
      if (SEC[k]) return inSec(k).map((d) => `<button type="button" data-go="#/place/${d.id}" ${ac(r.name === "place" && r.a === d.id)}>${esc(d.label)}</button>`).join("");
      if (k === "people") return ""; if (k === "people-teams") return TEAMS.map((t) => `<button type="button" data-team="${t.id}" ${ac(r.name === "people" && S.team === t.id)}>${esc(t.label)}</button>`).join("");
      if (k === "collection") return PROD_SUB.map(([s, l]) => `<button type="button" data-go="#/set/${s}" ${ac((r.name === "set" && r.a === s) || (r.name === "product" && r.b === s))}>${l}</button>`).join("");
      return ""; };
    $("#side").innerHTML = `<div class="s-top"><button class="s-brand" type="button" data-act="entry" title="Hide menu">${window.CS_MARK}<span class="s-lab">${window.CS_WORD}<small>Istanbul Tekstil</small></span></button>
        <button class="s-tog" type="button" data-act="side" aria-label="${root.classList.contains("side-open") ? "Collapse" : "Expand"} sidebar" title="${root.classList.contains("side-open") ? "Collapse" : "Expand"}">${ico("side")}</button></div>
      <nav class="s-nav">${NAV.map(([k, l, i], n) => `<div class="s-g${cur === k ? " on" : ""}"><button class="s-i" type="button" data-go="#/${k}" data-tip="${esc(l)}" ${ac(cur === k)}><span class="s-num">${pad2(n)}</span>${ico(i)}<span class="s-lab">${esc(l)}</span>${badge(k)}</button>${cur === k && sub(k) ? `<div class="s-sub">${sub(k)}</div>` : ""}</div>`).join("")}</nav>
      <div class="s-foot"><button class="s-i s-thm" type="button" data-act="theme" data-tip="${thmL()}" aria-label="${thmL()}">${ico(S.theme === "dark" ? "sun" : "moon")}<span class="s-lab">${thmL()}</span></button></div>`;
    $("#topnav").innerHTML = `<button class="t-brand" type="button" data-act="entry" title="Hide menu">${window.CS_MARK}<span>${window.CS_WORD}<small>Istanbul Tekstil</small></span></button>
      <nav class="t-nav">${NAV.filter(([k]) => k !== "saved").map(([k, l]) => `<button class="t-i" type="button" data-go="#/${k}" ${ac(cur === k)}>${esc(l)}</button>`).join("")}</nav>
      <div class="t-r">
        <button class="t-ic" type="button" data-act="theme" aria-label="${thmL()}" title="${thmL()}">${ico(S.theme === "dark" ? "sun" : "moon")}</button></div>`;
    $("#dock").innerHTML = `<button class="d-i d-mark" type="button" data-act="entry" aria-label="Welcome screen" data-tip="Welcome">${window.CS_MARK}</button>` +
      NAV.map(([k, l, i]) => `<button class="d-i" type="button" data-go="#/${k}" aria-label="${esc(l)}" data-tip="${esc(l)}" ${ac(cur === k)}>${ico(i)}${badge(k)}</button>`).join("") +
      `<button class="d-i d-set" type="button" data-act="theme" aria-label="${thmL()}" data-tip="${thmL()}">${ico(S.theme === "dark" ? "sun" : "moon")}</button>`;
    /* product-only: every section stays in view, only Product and Saved can be opened */
    if (PRODUCT_ONLY) $$('#side [data-go], #topnav [data-go], #dock [data-go], [data-act="explore"]').forEach((b) => { const k = (b.dataset.go || "").replace("#/", "").split("/")[0];
      if ((b.dataset.act === "explore" && !OPEN.includes("explore")) || (k && !OPEN.includes(k))) { b.classList.add("lock"); b.setAttribute("aria-disabled", "true"); b.title = "Coming soon"; } });
  }

  /* ---------- page header: breadcrumb + title on the left, the page's own controls on the right ---------- */
  const crumbs = (list) => `<nav class="crumbs" aria-label="Breadcrumb">${list.map(([l, h], i) => h && i < list.length - 1 ? `<button type="button" data-go="${h}">${esc(l)}</button><span>/</span>` : `<b>${esc(l)}</b>`).join("")}</nav>`;
  const head = ({ crumb = [], title, meta = "", right = "" }) => `<header class="ph"><div class="ph-t">${crumb.length ? crumbs(crumb) : ""}<h1>${esc(title)}${meta ? `<small>${esc(meta)}</small>` : ""}</h1></div><div class="ph-r">${right}</div></header>`;
  const layoutBtn = (kind, ctx) => LAYOUTS[kind].length < 2 ? "" : `<button class="lay" type="button" data-lay="${kind}" aria-haspopup="menu" aria-expanded="false">${ico("layout")}<span>Layout</span><b>${esc(lname(kind, curLayout(kind, ctx)))}</b>${ico("d")}</button>`;
  const curLayout = (kind, ctx) => { const v = S.L[kind], o = LAYOUTS[kind].find((x) => x[0] === v); return o && (!o[3] || !ctx || o[3](ctx)) ? v : LAYOUTS[kind][0][0]; };
  const navBtns = (pv, nx) => `<span class="pn"><button class="ib" type="button" data-go="${pv[1]}" aria-label="Previous: ${esc(pv[0])}" title="${esc(pv[0])}">${ico("l")}</button><button class="ib" type="button" data-go="${nx[1]}" aria-label="Next: ${esc(nx[0])}" title="${esc(nx[0])}">${ico("r")}</button></span>`;

  function page(html, cls = "") { const el = document.createElement("div"); el.className = "page " + cls; el.innerHTML = html;
    /* once the page has animated in, drop the animation so fixed buttons inside it stay put while it scrolls */
    el.addEventListener("animationend", (e) => { if (e.target === el) el.style.animation = "none"; }); return el; }
  const P = {}, ctxOf = {};
