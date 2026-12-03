  /* =================== Product page: Gallery view (one of seven, chosen in 0515-pdpv.js) =================== */
  /* The gallery leads: flat-lay, an on-model slot and close-ups, with a column of thumbnails. Beside it, in order of
     what a buyer asks: what it is, what it looks like, which size, what it is made of, the recorded details.
     Only recorded facts are shown. What has not been supplied yet (on-model photos, sizes, most fabric data) is
     marked as such, never filled in. */
  const DESC = {
    p01: "A black short-sleeve tee with a leopard-pattern “LOVE” print across the chest. Crew neck, straight body.",
    p02: "A charcoal long-sleeve top with a V-neck and ruching gathered down the front for a draped, fitted look.",
    p03: "A black short-sleeve top covered in sequins, with a round neck and a relaxed body.",
    p04: "A long-sleeve top with an all-over photographic city print, crew neck and fitted sleeves.",
    p05: "A cream V-neck top with ruffled short sleeves and a ribbed hem.",
    p06: "A navy and white vertical-stripe wrap dress with short sleeves and a tie at the waist.",
    p07: "A long-sleeve maxi dress in a flowing yellow and olive swirl print.",
    p08: "A sleeveless midi dress in a green collage print, ruched at the side.",
    p09: "A strappy racer-back dress in a dark floral and tropical print.",
    p10: "A washed grey hoodie with a “STUDIO NYC EST.91” print on the chest and a kangaroo pocket.",
    p11: "A brown hoodie with a “CHICAGO / College League” arc print across the chest.",
    p12: "A cream hoodie with an “Arizona” print and a kangaroo pocket.",
    p13: "A white hoodie covered in all-over graffiti and New York graphics.",
    p14: "A white polo with vertical navy textured stripes, a flat-knit collar and a button placket.",
    p15: "A white polo with black horizontal stripes, a black collar and blue tipping on the sleeves.",
    p16: "A rust, black and cream colour-block polo with a half-zip neck.",
    p17: "A white polo with a large “3” on the front and a small embroidered logo.",
    p18: "A cream half-zip knit with a funnel neck and two chest pockets.",
    p19: "A navy zip-through track jacket with turquoise trims along the zip.",
    p20: "A cream knitted cardigan with a button front." };
  const GFACTS = [["gender", "Gender"], ["cat", "Category"], ["status", "Status"], ["placket", "Placket"], ["collar", "Collar"], ["collarDye", "Collar colour"], ["bodyDye", "Body colour"]];
  const gfval = (p, k) => { const s = p.spec; if (k === "gender") return s?.gender || gname(p); if (k === "cat") return p.cat; return s ? s[k] || "" : ""; };
  const SIZES = ["XS", "S", "M", "L", "XL"];
  /* the gallery: flat-lay, on model, then close-ups */
  const gshotsOf = (p) => [{ k: "flat", label: "Flat-lay", src: p.src }, { k: "model", label: "On model", model: true }, ...closeUps(p).map((d) => ({ ...d, k: "d" }))];
  const grelated = (p) => { const seen = new Set([orig(p)]), out = [];
    for (const x of [...PRODUCTS.filter((x) => x.cat === p.cat), ...PRODUCTS.filter((x) => x.group === p.group)]) { if (seen.has(orig(x))) continue; seen.add(orig(x)); out.push(x); if (out.length === 8) break; }
    return out; };

  const pdStage = (p, d) => d.model ? modelSlot(p, "pd-ms")
    : `<button class="pd-z" type="button" data-zoom aria-label="View larger"><img src="${d.src}" alt="${esc(p.name)} — ${esc(d.label)}"></button>`;

  const galleryPDP = (rt) => {
    const p = PR[rt.a] || PRODUCTS[0], s = setOf(rt.b), FLst = applyF(s), L = FLst.length ? FLst : s.list; let k = L.indexOf(p); if (k < 0) k = 0;
    const pv = L[(k - 1 + L.length) % L.length], nx = L[(k + 1) % L.length], SH0 = gshotsOf(p), sp = p.spec, sv = S.saved.includes(p.id);
    const facts = GFACTS.filter(([f]) => gfval(p, f));
    S.recent = [p.id, ...(S.recent || []).filter((x) => x !== p.id && orig(PR[x] || p) !== orig(p))].slice(0, 8); save();
    const pg = page(`<header class="ph pd-top"><div class="ph-t">${crumbs([["Product", "#/collection"], [s.title, "#/set/" + s.id], [p.name]])}</div><div class="ph-r">${vsw()}<small class="pd-k">${k + 1} / ${L.length}</small>${navBtns([pv.name, `#/product/${pv.id}/${s.id}`], [nx.name, `#/product/${nx.id}/${s.id}`])}</div></header>
      <div class="pd">
        <div class="pd-g">
          <div class="pd-th" role="tablist" aria-label="Photos">${SH0.map((d, i) => `<button type="button" role="tab" class="pd-t${i ? "" : " on"}" data-shot="${i}" aria-selected="${!i}" aria-label="${esc(d.label)}">${d.model ? `<span class="mslot mini" style="--c:${p.color}">${PERSON}</span>` : `<img src="${d.src}" alt="" loading="lazy">`}</button>`).join("")}</div>
          <div class="pd-s" data-stage data-i="0">${pdStage(p, SH0[0])}<span class="pd-c">${esc(SH0[0].label)}</span></div>
          <div class="pd-sw" aria-label="Photos">${SH0.map((d, i) => `<div class="pd-sl" data-i="${i}">${pdStage(p, d)}<span class="pd-c">${esc(d.label)}${d.crop ? " · crop" : ""}</span></div>`).join("")}</div>
          <div class="pd-dots" aria-hidden="true">${SH0.map((_, i) => `<i${i ? "" : ' class="on"'}></i>`).join("")}</div>
        </div>
        <aside class="pd-i">
          <span class="eyebrow">${esc(who(p))}${sp ? ` · ${esc(sp.status)}` : ""}</span>
          <h1>${esc(p.name)}</h1>
          <p class="pd-d">${esc(DESC[orig(p)] || "")}<small>Described from the catalogue photo.</small></p>
          <section class="pd-b"><header><span class="eyebrow">Size</span><small>Not recorded yet</small></header>
            <div class="pd-sz" role="radiogroup" aria-label="Size">${SIZES.map((z) => `<button type="button" role="radio" aria-checked="false" data-sz="${z}">${z}</button>`).join("")}</div>
            <p class="pd-n">The size range for this style hasn't been supplied. These sizes are placeholders.</p></section>
          <section class="pd-b"><header><span class="eyebrow">Material & composition</span>${sp ? "" : "<small>Not recorded yet</small>"}</header>
            ${sp ? `<div class="pd-m">${sp.swatch ? `<button type="button" class="pd-sw1" data-swatch aria-label="Fabric swatch"><img src="${sp.swatch}" alt=""></button>` : ""}<p><b>${esc(sp.comp)}</b><span>${esc(String(sp.gsm))} GSM${sp.tags?.length ? ` · ${sp.tags.map(esc).join(", ")}` : ""}</span></p></div>`
              : `<p class="pd-n">Fabric and composition haven't been recorded for this style yet.</p>`}</section>
          <section class="pd-b"><header><span class="eyebrow">Details</span></header><dl class="pd-f">${facts.map(([f, l]) => `<div><dt>${l}</dt><dd>${esc(gfval(p, f))}</dd></div>`).join("")}</dl></section>
          <div class="pd-a"><button type="button" class="btn pri pd-save${sv ? " on" : ""}" data-save="${p.id}">${ico("heart")}${sv ? "Saved" : "Save to list"}</button><button type="button" class="btn" data-go="#/set/${s.id}">Back to ${esc(s.title)}</button></div>
        </aside>
      </div>
      <section class="pd-more"><header><h2>More ${esc(p.cat)}</h2></header><div class="gx gx-even pd-rel">${grelated(p).map((x) => gcard(x, s.id)).join("")}</div></section>`, "pdp");
    const items = SH0.filter((d) => !d.model).map((d) => ({ type: "image", src: d.src, thumb: d.src, caption: `${p.name} — ${d.label}${d.crop ? " (crop of the catalogue photo)" : ""}` }));
    const show = (i) => { const d = SH0[i], st = $("[data-stage]", pg); st.innerHTML = pdStage(p, d) + `<span class="pd-c">${esc(d.label)}${d.crop ? " · crop" : ""}</span>`; st.dataset.i = i;
      st.firstElementChild.animate([{ opacity: 0, transform: "scale(.985)" }, { opacity: 1, transform: "none" }], { duration: 280, easing: "cubic-bezier(.2,.8,.2,1)" });
      $$(".pd-t", pg).forEach((t, j) => { t.classList.toggle("on", j === i); t.setAttribute("aria-selected", j === i); }); };
    pg.addEventListener("click", (e) => {
      const t = e.target.closest(".pd-t"); if (t) return show(+t.dataset.shot);
      const z = e.target.closest("[data-zoom]"); if (z) { const d = SH0[+z.closest("[data-i]").dataset.i]; return lightbox(items, Math.max(0, items.findIndex((m) => m.src === d.src))); }
      if (e.target.closest("[data-swatch]")) return lightbox([{ type: "image", src: sp.swatch, thumb: sp.swatch, caption: `${p.name} — fabric swatch` }], 0);
      const z2 = e.target.closest("[data-sz]"); if (z2) $$("[data-sz]", pg).forEach((b) => b.setAttribute("aria-checked", b === z2)); });
    const sw = $(".pd-sw", pg); sw.addEventListener("scroll", () => { const i = Math.round(sw.scrollLeft / sw.clientWidth); $$(".pd-dots i", pg).forEach((d, j) => d.classList.toggle("on", j === i)); }, { passive: true });
    pg._keys = (e) => { if (e.key === "ArrowLeft") go(`#/product/${pv.id}/${s.id}`); if (e.key === "ArrowRight") go(`#/product/${nx.id}/${s.id}`); };
    pg._esc = () => go("#/set/" + s.id);
    return pg; };
