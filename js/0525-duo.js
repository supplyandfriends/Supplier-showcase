  /* =================== Duo home, below the two doors: By Categories and By Collections ===================
     Categories: one panel pinned while the page scrolls. Each step of scroll moves to the next category: its name grows,
     the garments ride up like a reel (the next one peeks in at the bottom) and the panel's colour blends to the next.
     Collections: ten ways to look at the same few collections, picked from a sheet. Every click opens the product list,
     with the category or collection already chosen. */
  const DKPAL = {
    light: [["#ececf8", "#f8f6c6"], ["#f9e8ee", "#efe4fb"], ["#f5eadb", "#e6f0dc"], ["#e3eefa", "#e0f5ec"], ["#eee8e2", "#f8ecd9"]],
    dark: [["#1f1e33", "#2c2a12"], ["#331d27", "#271d36"], ["#2e2519", "#1c2a1b"], ["#18243a", "#132e26"], ["#28231f", "#33281a"]] };
  const hexMix = (a, b, t) => { const p = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)); const A = p(a), B = p(b); return `rgb(${A.map((v, i) => Math.round(v + (B[i] - v) * t)).join(",")})`; };
  const dkCats = () => CATS.map((c) => { const l = PRODUCTS.filter((p) => p.cat === c); return { c, g: l[0].group === "Mens" ? "men" : "women", n: l.length, p: repOf(l, c) || l[0] }; });
  const dTabs = (on, extra = "") => `<div class="dtabs"><button type="button" class="dtab${on === "cat" ? " on" : ""}" data-dto="cat">By Categories</button><button type="button" class="dtab${on === "col" ? " on" : ""}" data-dto="col">By Collections</button>${extra}</div>`;
  const STAR = `<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 0c.6 5.2 4.8 9.4 10 10-5.2.6-9.4 4.8-10 10-.6-5.2-4.8-9.4-10-10C5.2 9.4 9.4 5.2 10 0z"/></svg>`;
  const duoCats = () => { const K = dkCats();
    return `<section class="dk" data-dk style="--n:${K.length}"><div class="dk-pin">${dTabs("cat")}
      <div class="dk-p"><span class="dk-glow" aria-hidden="true"></span><i class="dk-s dk-s1" aria-hidden="true">${STAR}</i><i class="dk-s dk-s2" aria-hidden="true">${STAR}</i>
        <nav class="dk-l" aria-label="Categories">${K.map((k, i) => `<button type="button" class="dk-n${i ? "" : " on"}" data-pcat="${k.g}|${esc(k.c)}" style="--i:${i}"><span>${esc(k.c)}</span><small>${k.g === "men" ? "Men" : "Women"} · ${k.n} styles</small></button>`).join("")}</nav>
        <div class="dk-r">${K.map((k, i) => `<button type="button" class="dk-it" data-pcat="${k.g}|${esc(k.c)}" aria-label="${esc(k.c)}" tabindex="-1"><img src="${k.p.src}" alt="" loading="lazy"></button>`).join("")}</div>
      </div></div></section>`; };

  /* ---- collections ---- */
  const DCOL = [
    ["rail", "Rail", "Garments in a row; hover shows the next one"],
    ["fan", "Fan", "Each collection fanned like a hand of cards"],
    ["stack", "Stack", "A deck per collection that spreads on hover"],
    ["panels", "Panels", "Tall quiet panels, like the doors above"],
    ["spot", "Spotlight", "Names on the left, the garment swaps on hover"],
    ["index", "Index", "Big type rows; the garments slide in on hover"],
    ["cover", "Coverflow", "A turning carousel in perspective"],
    ["bento", "Bento", "One big tile and smaller ones, each in colour"],
    ["hang", "Hangers", "Garments hanging from a rail, swaying gently"],
    ["ticker", "Ticker", "An endless moving line of every garment"]];
  const colItems = () => [...EDITS.map((e) => ({ h: `#/set/edit-${e.id}`, label: e.label, note: e.note, n: setOf("edit-" + e.id).list.length, ids: e.show })),
    { h: "#/set/all", label: "All styles", note: "Every style in the catalogue.", n: PRODUCTS.length, ids: ["p12", "p06", "p16"] }];
  const cim = (id, cls = "") => PR[id] ? `<img${cls ? ` class="${cls}"` : ""} src="${PR[id].src}" alt="" loading="lazy">` : "";
  const ccap = (c) => `<span class="cw-c"><b>${esc(c.label)}</b><small>${c.n} styles</small></span>`;
  const cbtn = (c, inner, cls, i, extra = "") => `<button type="button" class="${cls}" data-go="${c.h}" style="--i:${i}" aria-label="${esc(c.label)}, ${c.n} styles"${extra}>${inner}</button>`;
  const CV = {
    rail: (C) => `<div class="cw-rail">${C.map((c, i) => cbtn(c, `<span class="cw-st">${c.ids.map((id) => cim(id)).join("")}</span>${ccap(c)}`, "cw-ri", i)).join("")}</div>`,
    fan: (C) => `<div class="cw-g4">${C.map((c, i) => cbtn(c, `<span class="cw-pan cw-fan">${c.ids.map((id) => cim(id)).join("")}</span>${ccap(c)}`, "cw-it", i)).join("")}</div>`,
    stack: (C) => `<div class="cw-g4">${C.map((c, i) => cbtn(c, `<span class="cw-stk">${c.ids.map((id, j) => `<span class="cw-card" style="--j:${j}">${cim(id)}</span>`).join("")}</span>${ccap(c)}`, "cw-it", i)).join("")}</div>`,
    panels: (C) => `<div class="cw-g4">${C.map((c, i) => cbtn(c, `<span class="du-bg" aria-hidden="true"><i class="du-t"></i></span>${cim(c.ids[0], "du-im")}<b>${esc(c.label)}</b>`, "du-p cw-pp", i)).join("")}</div>`,
    spot: (C) => `<div class="cw-spot" data-on="0"><nav class="cw-sl">${C.map((c, i) => cbtn(c, `<span>${esc(c.label)}</span><small>${c.n} styles · ${esc(c.note)}</small>`, "cw-sn" + (i ? "" : " on"), i, ` data-si="${i}"`)).join("")}</nav>
      <div class="cw-sr cw-pan">${C.map((c, i) => cbtn(c, c.ids.slice(0, 2).map((id) => cim(id)).join(""), "cw-sp" + (i ? "" : " on"), i, ` tabindex="-1" data-sp="${i}"`)).join("")}</div></div>`,
    index: (C) => `<div class="cw-idx">${C.map((c, i) => cbtn(c, `<b>${esc(c.label)}</b><span class="cw-ix">${c.ids.map((id) => cim(id)).join("")}</span><small>${esc(c.note)}</small><em>${c.n} styles ${ico("arrow")}</em>`, "cw-row", i)).join("")}</div>`,
    cover: (C) => `<div class="cw-cov" data-cov="0"><div class="cw-cs">${C.map((c, i) => cbtn(c, `<span class="cw-pan">${cim(c.ids[0])}</span>${ccap(c)}`, "cw-ci", i, ` data-ci="${i}"`)).join("")}</div>
      <button type="button" class="ib cw-ar cw-pv" data-cstep="-1" aria-label="Previous">${ico("l")}</button><button type="button" class="ib cw-ar cw-nx" data-cstep="1" aria-label="Next">${ico("r")}</button></div>`,
    bento: (C) => `<div class="cw-bento">${C.map((c, i) => cbtn(c, `${ccap(c)}<span class="cw-bi">${c.ids.slice(0, i ? 2 : 3).map((id) => cim(id)).join("")}</span>`, "cw-bt", i, ` data-pal="${i % 5}"`)).join("")}</div>`,
    hang: (C) => `<div class="cw-hang"><i class="cw-bar" aria-hidden="true"></i>${C.map((c, i) => cbtn(c, `<span class="cw-hg"><svg class="cw-hook" viewBox="0 0 120 60" aria-hidden="true"><path d="M60 4a8 8 0 1 1 8 8v8L112 50H8L52 20" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>${cim(c.ids[0])}</span>${ccap(c)}`, "cw-hi", i)).join("")}</div>`,
    ticker: (C) => { const all = C.slice(0, -1).flatMap((c) => c.ids.map((id) => ({ c, id }))); const one = all.map(({ c, id }) => cbtn(c, `${cim(id)}<small>${esc(c.label)}</small>`, "cw-ti", 0)).join("");
      return `<div class="cw-tick"><div class="cw-tt">${one}${one.replace(/<button /g, '<button tabindex="-1" aria-hidden="true" ')}</div></div>`; } };
  const CSCH = {
    rail: [0, 1, 2, 3].map((c) => tee(4 + c * 16, 12, 1.05) + rc(5 + c * 16, 32, 10, 2, .5)).join(""),
    fan: [0, 1, 2].map((c) => rc(4 + c * 20, 8, 17, 24, .3) + tee(8.5 + c * 20, 14, .75)).join("") + [0, 1, 2].map((c) => rc(6 + c * 20, 36, 12, 2, .5)).join(""),
    stack: [0, 1, 2].map((c) => rc(8 + c * 20, 6, 13, 22, .25) + rc(6 + c * 20, 8, 13, 22, .45) + rc(4 + c * 20, 10, 13, 22, .9)).join(""),
    panels: [0, 1, 2, 3].map((c) => rc(4 + c * 14.5, 6, 13, 32, .3) + tee(6.5 + c * 14.5, 16, .65)).join(""),
    spot: [0, 1, 2, 3].map((r) => rc(4, 8 + r * 8, r ? 16 : 22, r ? 3 : 4, r ? .45 : .9)).join("") + rc(32, 6, 28, 32, .3) + tee(38, 14, 1.3),
    index: [0, 1, 2, 3].map((r) => rc(4, 6 + r * 9.5, 30, 3.4, .85) + rc(46, 6 + r * 9.5, 14, 2, .4) + "<rect x=\"4\" y=\"" + (11.5 + r * 9.5) + "\" width=\"56\" height=\".6\" opacity=\".3\"/>").join(""),
    cover: rc(22, 6, 20, 28, .9) + rc(8, 10, 12, 20, .45) + rc(44, 10, 12, 20, .45) + rc(1, 13, 6, 14, .2) + rc(57, 13, 6, 14, .2),
    bento: rc(4, 4, 28, 36, .5) + rc(34, 4, 26, 17, .35) + rc(34, 23, 12, 17, .3) + rc(48, 23, 12, 17, .25) + tee(12, 16, 1.1),
    hang: "<rect x=\"2\" y=\"6\" width=\"60\" height=\"1\" opacity=\".7\"/>" + [0, 1, 2, 3].map((c) => `<path d="M${10 + c * 15} 7v4" stroke="currentColor" stroke-width=".8"/>` + tee(4 + c * 15, 12, 1)).join(""),
    ticker: [0, 1, 2, 3, 4].map((c) => tee(-4 + c * 15, 15, .95, c === 0 || c === 4 ? .3 : .9)).join("") + "<path d=\"M50 36h8l-2-2m2 2-2 2\" stroke=\"currentColor\" stroke-width=\".8\" fill=\"none\"/>" };
  const duoCols = () => { const v = DCOL.some((x) => x[0] === S.L.duCol) ? S.L.duCol : "rail";
    return `<section class="dcw" data-dcw>${dTabs("col", `<button type="button" class="ib dtab-l" data-dcl aria-label="Collection layout" title="Layout">${ico("layout")}</button>`)}<div class="cw cwv-${v}" data-cwv="${v}">${CV[v](colItems())}</div></section>`; };

  function duoWire(pg) {
    const dk = $("[data-dk]", pg), its = $$(".dk-it", pg), names = $$(".dk-n", pg), panel = $(".dk-p", pg), n = its.length;
    const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let tgt = 0, cur = 0, raf = 0, last = -1;
    const paint = () => {
      const pal = DKPAL[document.documentElement.dataset.theme === "dark" ? "dark" : "light"], a = Math.floor(cur), f = cur - a, A = pal[a % pal.length], B = pal[Math.min(a + 1, n - 1) % pal.length];
      panel.style.setProperty("--c1", hexMix(A[0], B[0], f)); panel.style.setProperty("--c2", hexMix(A[1], B[1], f)); panel.style.setProperty("--t", cur.toFixed(3));
      its.forEach((el, i) => { const d = i - cur, ad = Math.abs(d);
        el.style.transform = `translate3d(0, ${(d * 92).toFixed(2)}%, 0) rotate(${(d * -7).toFixed(2)}deg) scale(${(1 - Math.min(ad, 1.4) * .2).toFixed(3)})`;
        el.style.opacity = d < 0 ? Math.max(0, 1 + d * 1.6).toFixed(3) : ad > 1.25 ? Math.max(0, 1 - (ad - 1.25) * 3).toFixed(3) : 1;
        el.style.filter = ad > .05 ? `blur(${Math.min(ad * 2.5, 4).toFixed(1)}px)` : "none"; el.style.zIndex = String(10 - Math.round(ad * 2)); });
      const r = Math.round(cur); if (r !== last) { last = r; names.forEach((b, i) => b.classList.toggle("on", i === r)); its.forEach((b, i) => b.tabIndex = i === r ? 0 : -1); panel.dataset.k = String(r % 5); } };
    const loop = () => { cur += (tgt - cur) * (RM ? 1 : .12); if (Math.abs(tgt - cur) < .0008) cur = tgt; paint(); raf = cur === tgt ? 0 : requestAnimationFrame(loop); };
    const measure = () => { if (!dk) return; const pin = $(".dk-pin", dk), r = dk.getBoundingClientRect(), top = parseFloat(getComputedStyle(pin).top) || 0, total = dk.offsetHeight - pin.offsetHeight;
      const t = Math.min(1, Math.max(0, (top - r.top + pg.getBoundingClientRect().top) / Math.max(1, total))); const x = t * (n - 1), i = Math.min(Math.floor(x), n - 2), u = Math.min(1, Math.max(0, (x - i - .3) / .4)); tgt = i + u * u * (3 - 2 * u); if (!raf) raf = requestAnimationFrame(loop); };
    if (dk) { pg.addEventListener("scroll", measure, { passive: true }); addEventListener("resize", measure); paint(); measure();
      new MutationObserver(() => { if (pg.isConnected) paint(); }).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] }); }
    /* tabs jump between the two sections */
    pg.addEventListener("click", (e) => { const t = e.target.closest("[data-dto]"); if (!t || t.classList.contains("on")) return;
      const s = t.dataset.dto === "cat" ? dk : $("[data-dcw]", pg); if (s) pg.scrollTo({ top: pg.scrollTop + s.getBoundingClientRect().top - pg.getBoundingClientRect().top - (t.dataset.dto === "cat" ? 0 : 24), behavior: RM ? "auto" : "smooth" }); });
    wireCols(pg);
    pg.addEventListener("click", (e) => { if (!e.target.closest("[data-dcl]")) return; e.stopPropagation(); colSheet(pg); }, true); }

  let covT = 0;
  function wireCols(pg) {
    const w = $(".cw", pg); if (!w) return;
    /* spotlight: hovering or focusing a name swaps the picture */
    const sp = $(".cw-spot", w); if (sp) { const set = (i) => { $$(".cw-sn", sp).forEach((b) => b.classList.toggle("on", b.dataset.si === i)); $$(".cw-sp", sp).forEach((b) => b.classList.toggle("on", b.dataset.sp === i)); };
      sp.addEventListener("pointerover", (e) => { const b = e.target.closest("[data-si]"); if (b) set(b.dataset.si); }); sp.addEventListener("focusin", (e) => { const b = e.target.closest("[data-si]"); if (b) set(b.dataset.si); }); }
    /* coverflow: arrows turn it, it turns by itself until the pointer is over it */
    clearInterval(covT); const cv = $(".cw-cov", w);
    if (cv) { const items = $$(".cw-ci", cv), n = items.length; let k = 0, hold = false;
      const lay = () => items.forEach((el, i) => { let d = ((i - k) % n + n) % n; if (d > n / 2) d -= n; el.style.setProperty("--d", d); el.style.setProperty("--ad", Math.abs(d)); el.style.zIndex = String(10 - Math.abs(d)); el.tabIndex = d === 0 ? 0 : -1; el.classList.toggle("on", d === 0); });
      cv.addEventListener("click", (e) => { const s = e.target.closest("[data-cstep]"); if (s) { e.stopPropagation(); k = (k + +s.dataset.cstep + n) % n; lay(); } }, true);
      cv.addEventListener("pointerenter", () => { hold = true; }); cv.addEventListener("pointerleave", () => { hold = false; });
      lay(); if (!matchMedia("(prefers-reduced-motion: reduce)").matches) covT = setInterval(() => { if (!cv.isConnected) return clearInterval(covT); if (!hold && !document.hidden) { k = (k + 1) % n; lay(); } }, 3400); } }

  function colSheet(pg) {
    const v = () => $(".cw", pg)?.dataset.cwv || "rail";
    sheet({ title: "Collections layout", body: `<div class="los">${DCOL.map(([k, nm, d]) => `<button type="button" class="lo${k === v() ? " on" : ""}" data-dcv="${k}" aria-pressed="${k === v()}"><svg viewBox="0 0 64 44" aria-hidden="true"><g fill="currentColor">${CSCH[k]}</g></svg><b>${esc(nm)}</b><small>${esc(d)}</small></button>`).join("")}</div>`,
      onClick: (ev, sw) => { const o = ev.target.closest("[data-dcv]"); if (!o) return; S.L.duCol = o.dataset.dcv; save();
        $$("[data-dcv]", sw).forEach((b) => { b.classList.toggle("on", b === o); b.setAttribute("aria-pressed", String(b === o)); });
        const sec = $("[data-dcw]", pg), old = $(".cw", sec); const t = document.createElement("div"); t.innerHTML = `<div class="cw cwv-${o.dataset.dcv}" data-cwv="${o.dataset.dcv}">${CV[o.dataset.dcv](colItems())}</div>`;
        old.replaceWith(t.firstElementChild); wireCols(pg);
        pg.scrollTo({ top: pg.scrollTop + sec.getBoundingClientRect().top - pg.getBoundingClientRect().top - 24, behavior: "smooth" }); } }); }
