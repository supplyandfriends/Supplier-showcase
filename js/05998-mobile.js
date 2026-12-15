  /* Phones get a short list: only the variants that hold up on a small screen. Desktop keeps them all. */
  if (window.matchMedia && matchMedia("(max-width: 760px)").matches) {
    const keep = (A, ks, by = 0) => { if (!Array.isArray(A)) return; const n = A.filter((x) => ks.includes(Array.isArray(x) ? x[by] : x)); if (n.length) { A.length = 0; A.push(...n); } };
    const drop = (A, ks) => { if (!Array.isArray(A)) return; const n = A.filter((x) => !ks.includes(x[0])); A.length = 0; A.push(...n); };
    keep(MHL, ["film", "scenes", "landing"]);
    keep(VWL, ["strip", "feed", "theatre"]);
    keep(LAYOUTS.people, ["faces", "fztm"]);
    keep(LAYOUTS.prodList, ["funi", "c/v10"]);
    keep(LAYOUTS.pdp, ["studio3"]);
    drop(LAYOUTS.hub, ["index"]);
    drop(HUBKL, ["kmosaic", "kcards"]);
    const par = (L, ks, ...P) => { const ix = L.map((x, i) => ks.includes(x[0]) ? i : -1).filter((i) => i >= 0); if (!ix.length) return; [L, ...P].forEach((A) => { if (A.length < L.length) return; const n = ix.map((i) => A[i]); A.length = 0; A.push(...n); }); };
    const HB = { hero: HVH, gen: HVG, cats: HVC, cols: HVK };
    const HK = { hero: ["Film, split", "Close-up"], gen: ["Pinned, side by side"], cats: ["Grid", "Shelf"], cols: ["Sideways", "Bento"] };
    Object.keys(HK).forEach((k) => par(HVL[k], HK[k], HB[k], ...(k === "hero" ? [HVO.hero] : [])));
    HVDEF.hero = 1; HVDEF.gen = 1; HVDEF.cats = 1; HVDEF.cols = 1;
    const SK = { hero: ["Film, split"], topics: ["Bento"], films: ["Wall", "Feature"] };
    Object.keys(SK).forEach((k) => par(SXL[k], SK[k], SXO[k]));
    SXDEF.office.hero = 1; SXDEF.office.topics = 1;
    keep(SXV, ["grid", "bleed"]);
    keep(SXC, ["rooms", "cards3d"]);
    keep(SXV_T, ["grid", "bleed"]);
    ["mh", "vw", "people", "prodList", "pdp"].forEach((k) => { const L = { mh: MHL, vw: VWL, people: LAYOUTS.people, prodList: LAYOUTS.prodList, pdp: LAYOUTS.pdp }[k]; if (!L.some((x) => x[0] === S.L[k])) S.L[k] = L[0][0]; });
    document.documentElement.classList.add("is-phone");
  }
