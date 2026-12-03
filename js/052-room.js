  /* =================== Product home: the Digital Product Room, six variants =================== */
  /* Six square doors over slowly drifting colour (Menswear, Womenswear, All styles, By collection, By categories,
     By colour). Each door is a full garment photo on its own colour, cycling slowly through the styles behind it.
     The colours in the background are taken from the garments. Classic keeps the earlier two-door home. */
  const classicHome = P.collection;
  LAYOUTS.prodHome = [
    ["room", "Room", "Centred doors over drifting colour"],
    ["glass", "Glass", "Dark, full-bleed doors with frosted labels"],
    ["drift", "Drift", "One row of doors, garments float past"],
    ["mosaic", "Mosaic", "Men and Women large, four doors below"],
    ["orbit", "Orbit", "Doors circle slowly around the title"],
    ["classic", "Classic", "The two large doors, categories and collections"]];
  const firstOf = (l, n = 4) => { const seen = new Set(), out = []; for (const p of l) { if (seen.has(orig(p))) continue; seen.add(orig(p)); out.push(p); if (out.length === n) break; } return out; };
  const DOORS = () => [
    { t: "Menswear", s: `${setOf("men").list.length} styles`, go: "#/set/men", l: firstOf([PR.p14, PR.p10, PR.p19, PR.p18]) },
    { t: "Womenswear", s: `${setOf("women").list.length} styles`, go: "#/set/women", l: firstOf([PR.p07, PR.p05, PR.p09, PR.p02]) },
    { t: "All styles", s: `${PRODUCTS.length} styles`, go: "#/set/all", l: firstOf([PR.p12, PR.p06, PR.p16, PR.p04]) },
    { t: "By collection", s: `${EDITS.length} collections`, pick: "edit", l: firstOf(EDITS.map((e) => PR[e.show[0]]).concat(EDITS.map((e) => PR[e.show[1]]))) },
    { t: "By categories", s: `${CATS.length} categories`, pick: "cat", l: firstOf(CATS.map((c) => repOf(PRODUCTS, c))) },
    { t: "By colour", s: "Dark, mid and light", pick: "tone", l: firstOf([PR.p03, PR.p17, PR.p11, PR.p20]) }];
  const rdoor = (d, i) => `<button type="button" class="rmd" ${d.go ? `data-go="${d.go}"` : `data-pick="${d.pick}"`} style="--i:${i}"><span class="rd-p" style="--c:${d.l[0].color}">${d.l.map((p, j) => `<img src="${p.src}" alt="" style="--j:${j};--n:${d.l.length};--c2:${p.color}" ${j ? 'loading="lazy"' : ""}>`).join("")}</span><span class="rd-t"><b>${esc(d.t)}</b><small>${esc(d.s)}</small></span></button>`;
  const BLOBS = ["p08", "p19", "p16", "p07", "p13", "p11"];
  const blobs = () => `<div class="rm-bg" aria-hidden="true">${BLOBS.map((id, i) => `<i style="--c:${PR[id].color};--i:${i}"></i>`).join("")}</div>`;
  const FLOAT = ["p01", "p14", "p06", "p18", "p10", "p09", "p15"];
  const floaters = (pics) => `<div class="rm-fl" aria-hidden="true">${FLOAT.map((id, i) => `<i style="--i:${i}">${pics ? `<img src="${PR[id].thumb}" alt="">` : ""}</i>`).join("")}</div>`;
  const HSCH = { room: [0, 1, 2].map((c) => rc(17 + c * 11, 15, 9, 9) + rc(17 + c * 11, 28, 9, 9)).join("") + rc(24, 6, 16, 3, .6),
    glass: [0, 1, 2].map((c) => rc(10 + c * 15, 10, 13, 13) + rc(10 + c * 15, 25, 13, 13)).join(""),
    drift: [0, 1, 2, 3, 4, 5].map((c) => rc(5 + c * 9.2, 18 + (c % 2) * 3, 8, 8)).join("") + rc(24, 7, 16, 3, .6),
    mosaic: rc(10, 6, 21, 19) + rc(33, 6, 21, 19) + [0, 1, 2, 3].map((c) => rc(10 + c * 11.2, 28, 9.5, 9.5)).join(""),
    orbit: [0, 1, 2, 3, 4, 5].map((k) => { const a = k * Math.PI / 3; return rc(+(29 + 22 * Math.cos(a)).toFixed(1), +(18 + 13 * Math.sin(a)).toFixed(1), 7, 7); }).join("") + rc(24, 20, 16, 3, .6),
    classic: rc(4, 6, 27, 22) + rc(33, 6, 27, 22) + [0, 1, 2, 3, 4].map((c) => rc(4 + c * 11.5, 31, 10, 8, .6)).join("") };
  const hsch = (k) => `<svg viewBox="0 0 64 44" aria-hidden="true"><g fill="currentColor">${HSCH[k] || ""}</g></svg>`;
  const layBtn = `<button class="ib rm-lay" type="button" data-hsheet aria-label="Home layout" title="Layout">${ico("layout")}</button>`;
  const pickSheet = (kind) => {
    const row = (img, b, s, data) => `<button type="button" class="pk" ${data}><span class="pk-i">${img}</span><span><b>${esc(b)}</b><small>${esc(s)}</small></span>${ico("arrow")}</button>`;
    const body = kind === "edit" ? EDITS.map((e) => row(`<img src="${PR[e.show[0]].thumb}" alt="">`, e.label, `${setOf("edit-" + e.id).list.length} styles · ${e.note}`, `data-go="#/set/edit-${e.id}"`)).join("")
      : kind === "cat" ? CATS.map((c) => { const l = PRODUCTS.filter((p) => p.cat === c), g = l[0].group === "Mens" ? "men" : "women"; return row(`<img src="${repOf(l, c).thumb}" alt="">`, c, `${g === "men" ? "Men" : "Women"} · ${l.length} styles`, `data-pcat="${g}|${esc(c)}"`); }).join("")
      : TONES.map(([id, l]) => { const ps = PRODUCTS.filter((p) => toneOf(p) === id); return row(`<i class="tn tn-${id}"></i>`, l, `${ps.length} styles · from the photo's main colour`, `data-ptone="${id}"`); }).join("");
    sheet({ title: kind === "edit" ? "Collections" : kind === "cat" ? "Categories" : "Colour", body: `<div class="pks">${body}</div>`, onClick: (e) => {
      const c = e.target.closest("[data-pcat]"); if (c) { const [g, k] = c.dataset.pcat.split("|"); fOf(g).cat = k; go("#/set/" + g); }
      const t = e.target.closest("[data-ptone]"); if (t) { Object.assign(fOf("all"), { cat: null, tone: t.dataset.ptone }); go("#/set/all"); } } }); };

  P.collection = (rt) => {
    const v = curLayout("prodHome");
    let pg;
    if (v === "classic") { pg = classicHome(rt); $(".ph .ph-r", pg)?.insertAdjacentHTML("beforeend", layBtn); }
    else {
      const D = DOORS(), title = `<div class="rm-h"><h1>Welcome to Our<br>Digital Product Room</h1><p>Explore the intricate blend of textures, vibrant colours, and skilled craftsmanship.</p></div>`;
      pg = page(`${blobs()}${floaters(v === "drift" || v === "glass")}${layBtn}<div class="rm-in">${title}<div class="rm-d">${D.map(rdoor).join("")}</div></div>`, `prm prm-${v}`);
      if (v === "orbit") { const els = $$(".rmd", pg); let a = 0, last = performance.now(); const RMm = matchMedia("(prefers-reduced-motion: reduce)").matches;
        const tick = (now) => { if (!pg.isConnected) return; const dt = Math.min(64, now - last) / 1000; last = now; if (!RMm && !pg._hold) a += dt * 0.05;
          const box = $(".rm-d", pg), w = box.clientWidth, h = box.clientHeight;
          if (innerWidth > 900) els.forEach((el, k) => { const t = a + k * Math.PI / 3; el.style.transform = `translate(${(w / 2 + Math.cos(t) * w * 0.4 - el.offsetWidth / 2).toFixed(1)}px,${(h / 2 + Math.sin(t) * h * 0.36 - el.offsetHeight / 2).toFixed(1)}px)`; });
          else els.forEach((el) => (el.style.transform = ""));
          requestAnimationFrame(tick); };
        requestAnimationFrame(tick); $(".rm-d", pg).addEventListener("pointerenter", () => (pg._hold = 1)); $(".rm-d", pg).addEventListener("pointerleave", () => (pg._hold = 0)); }
    }
    pg.addEventListener("click", (e) => {
      const pk = e.target.closest("[data-pick]"); if (pk) return pickSheet(pk.dataset.pick);
      if (!e.target.closest("[data-hsheet]")) return;
      const w = sheet({ title: "Home layout", body: `<div class="los">${LAYOUTS.prodHome.map(([k, n, d]) => `<button type="button" class="lo${k === v ? " on" : ""}" data-hl="${k}" aria-pressed="${k === v}">${hsch(k)}<b>${esc(n)}</b><small>${esc(d)}</small></button>`).join("")}</div>`,
        onClick: (ev) => { const o = ev.target.closest("[data-hl]"); if (!o || o.dataset.hl === v) return; S.L.prodHome = o.dataset.hl; save(); closeSheet(true); route(); const nb = $(".rm-lay, [data-hsheet]", cur); if (nb) nb.click(); } }); void w; });
    return pg; };
