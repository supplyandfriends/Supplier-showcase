  /* =================== Sub-home pages: which layouts each page offers ===================
     Menswear and Womenswear share one list, Categories has its own, Collections its own.
     New for Menswear and Womenswear: grids where each category shows three garments standing together.
     New for Collections: grids of close-ups, borrowed from the product home. */
  const TRIO = [["trio", "Three together", "Every category edge to edge; three of its garments standing side by side"],
    ["trios", "Three, stepped", "The middle garment in front and larger, one either side"],
    ["triol", "Lead and two", "One large garment, two small ones stacked beside it"],
    ["triof", "Fanned", "Three garments fanned out from one point"],
    ["triot", "Three on a tint", "Three garments on a ground tinted with their colour"]];
  const HUBKL = [["kmosaic", "Mosaic", "Close-ups edge to edge, the first one large"], ["ksheet", "Contact sheet", "Small squares in rows, names below"],
    ["kcards", "Sample cards", "A close-up with a label: name, styles and the colours"], ["kswatch", "Swatch and garment", "A close-up with one of its garments standing in front"],
    ["kfeature", "Feature", "One large close-up; point at the small ones to change it"], ["kaccordion", "Accordion", "Tall slices side by side; the one you point at opens"]];
  const hubList = (k) => { const all = [...LAYOUTS.hub, ...BENTO, ...TRIO, ...HUBKL], pick = (ks) => ks.map((x) => all.find((y) => y[0] === x)).filter(Boolean);
    if (k === "collections") return pick(["bentof", "bentom", "index", ...HUBKL.map((x) => x[0])]);
    if (k === "categories") return pick(["gridf", "plates", "shelves", "index"]);
    return pick(["gridf", "bentof", "bentom", "plates", "shelves", "index", ...TRIO.map((x) => x[0])]); };
  const hubTrio = (kind) => (I) => `<div class="hx-t3 hx-t3-${kind}">${I.map((x, i) => { const F = facesOf(x, 3).filter((p) => p && p.src);
    return `<button type="button" class="hx-t3c" data-go="${x.h}" style="--c:${(F[0] || {}).color || "#ddd"}" aria-label="${esc(x.t)}, ${x.L.length} styles"><span class="hx-t3m n${F.length}">${F.map((p, k) => `<span style="--k:${k}"><img src="${p.src}" alt="" loading="${i < 8 ? "eager" : "lazy"}" decoding="async"></span>`).join("")}</span>
      <span class="hx-t3l"><b>${esc(x.t)}</b><small>${x.L.length} styles</small></span></button>`; }).join("")}</div>`;
  TRIO.forEach(([k]) => { HL5[k] = hubTrio(k); });
  const hubK = (f, cls) => (I) => `<div class="hv-cols hx-kw ${cls}">${HVKB[f](I.filter((x) => x.h !== "#/set/all"), 99)}</div>`;
  HL5.kmosaic = hubK("mosaic", "hx-kw-m"); HL5.ksheet = hubK("sheet", "hx-kw-s"); HL5.kcards = hubK("cards", "hx-kw-c");
  HL5.kswatch = hubK("swatch", "hx-kw-g"); HL5.kfeature = hubK("feature", "hx-kw-f"); HL5.kaccordion = hubK("accordion", "hx-kw-a");
